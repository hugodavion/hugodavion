import Phaser from 'phaser';
import {
  FURNITURE_COLLIDERS,
  PLAYER_SPAWN,
  PLAYER_SPEED,
  ROOM_BOUNDS,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  findNearestZone,
} from '../../data/roomConfig';
import { useAppStore } from '../../store/useAppStore';
import {
  playDialogueSfx,
  playPcBootSfx,
  playPcShutdownSfx,
  playStepSfx,
} from '../audio/retroSfx';
import { virtualInput } from '../virtualInput';

type Facing = 'down' | 'left' | 'right' | 'up';

const IDLE_FRAME: Record<Facing, number> = {
  down: 0,
  left: 4,
  right: 8,
  up: 12,
};

/**
 * Interactive Pokémon-inspired bedroom scene powered by Phaser 3.
 * Handles pixel-perfect rendering, Arcade AABB furniture collisions,
 * keyboard + click-to-move + touch controls, and camera zoom into the PC.
 */
export class BedroomScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private shadow!: Phaser.GameObjects.Ellipse;
  private pcGlow!: Phaser.GameObjects.Arc;
  private promptContainer!: Phaser.GameObjects.Container;
  private promptBg!: Phaser.GameObjects.Rectangle;
  private promptText!: Phaser.GameObjects.Text;
  private clickMarker!: Phaser.GameObjects.Arc;
  private dustMotes: Array<{ dot: Phaser.GameObjects.Arc; vx: number; vy: number }> = [];

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;

  private facing: Facing = 'down';
  private walkTarget: { x: number; y: number; autoInteractPc?: boolean } | null = null;
  private stepTimer = 0;
  private lastPhase = useAppStore.getState().phase;
  private unsubscribeStore: (() => void) | null = null;

  constructor() {
    super({ key: 'BedroomScene' });
  }

  preload(): void {
    this.load.image('bedroom', './sprites/nb2-bedroom.png');
    this.load.spritesheet('nate', './sprites/nate.png', {
      frameWidth: 64,
      frameHeight: 64,
    });
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#0b0e14');
    this.cameras.main.setBounds(0, 0, ROOM_WIDTH, ROOM_HEIGHT);

    // 1. Bedroom background
    this.add.image(0, 0, 'bedroom').setOrigin(0, 0).setDepth(0);

    // 2. Pulsing PC monitor glow to naturally guide the player's eye
    this.pcGlow = this.add.circle(34, 266, 13, 0x38bdf8, 0.28).setDepth(2);
    this.tweens.add({
      targets: this.pcGlow,
      alpha: { from: 0.16, to: 0.42 },
      scale: { from: 0.92, to: 1.18 },
      duration: 1300,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // 3. Ambient dust motes floating in the room
    for (let i = 0; i < 14; i++) {
      const dot = this.add
        .circle(
          Phaser.Math.Between(30, ROOM_WIDTH - 30),
          Phaser.Math.Between(70, ROOM_HEIGHT - 40),
          Phaser.Math.FloatBetween(0.7, 1.4),
          0xfef3c7,
          Phaser.Math.FloatBetween(0.12, 0.3),
        )
        .setDepth(35);
      this.dustMotes.push({
        dot,
        vx: Phaser.Math.FloatBetween(-4, 4),
        vy: Phaser.Math.FloatBetween(-6, -2),
      });
    }

    // 4. Static AABB colliders for room furniture
    const obstacles = this.physics.add.staticGroup();
    for (const rect of FURNITURE_COLLIDERS) {
      const zone = this.add.zone(rect.x + rect.w / 2, rect.y + rect.h / 2, rect.w, rect.h);
      this.physics.add.existing(zone, true);
      obstacles.add(zone);
    }

    // Walkable interior walls
    this.physics.world.setBounds(
      ROOM_BOUNDS.left,
      ROOM_BOUNDS.top,
      ROOM_BOUNDS.right - ROOM_BOUNDS.left,
      ROOM_BOUNDS.bottom - ROOM_BOUNDS.top,
    );

    // 5. Player sprite, animations & shadow
    this.createPlayerAnimations();
    this.shadow = this.add.ellipse(PLAYER_SPAWN.x, PLAYER_SPAWN.y + 1, 18, 6, 0x000000, 0.28).setDepth(9);

    this.player = this.physics.add
      .sprite(PLAYER_SPAWN.x, PLAYER_SPAWN.y, 'nate', 0)
      .setOrigin(0.5, 0.96)
      .setDisplaySize(50, 50)
      .setDepth(10);

    this.player.setCollideWorldBounds(true);
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    // Compact foot hitbox so navigating around furniture feels smooth.
    body.setSize(18, 12);
    body.setOffset(23, 50);

    this.physics.add.collider(this.player, obstacles, () => {
      // Stop click-to-move cleanly if blocked by furniture.
      if (this.walkTarget) {
        const dist = Phaser.Math.Distance.Between(
          this.player.x,
          this.player.y,
          this.walkTarget.x,
          this.walkTarget.y,
        );
        if (dist < 28 && this.walkTarget.autoInteractPc) {
          this.walkTarget = null;
          this.triggerPcEnter();
        }
      }
    });

    // 6. Click-to-walk target ring
    this.clickMarker = this.add.circle(0, 0, 5, 0x38bdf8, 0).setStrokeStyle(1.5, 0x7dd3fc, 0.9).setDepth(8);
    this.clickMarker.setVisible(false);

    // 7. Contextual floating interaction prompt
    this.promptBg = this.add.rectangle(0, 0, 110, 18, 0x0f172a, 0.92).setStrokeStyle(1, 0x38bdf8, 0.8);
    this.promptText = this.add
      .text(0, 0, '', {
        fontFamily: 'Outfit, sans-serif',
        fontSize: '9px',
        fontStyle: 'bold',
        color: '#e0f2fe',
      })
      .setOrigin(0.5);
    this.promptContainer = this.add.container(0, 0, [this.promptBg, this.promptText]).setDepth(40).setVisible(false);

    // 8. Keyboard & pointer controls (enableCapture=false so PC inputs like Terminal never get blocked)
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.input.keyboard.removeCapture([
        Phaser.Input.Keyboard.KeyCodes.UP,
        Phaser.Input.Keyboard.KeyCodes.DOWN,
        Phaser.Input.Keyboard.KeyCodes.LEFT,
        Phaser.Input.Keyboard.KeyCodes.RIGHT,
        Phaser.Input.Keyboard.KeyCodes.SPACE,
      ]);
      this.keys = {
        w: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W, false),
        a: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A, false),
        s: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S, false),
        d: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D, false),
        z: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z, false),
        q: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q, false),
        e: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E, false),
        enter: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER, false),
        space: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE, false),
      };
    }

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      const state = useAppStore.getState();
      if (state.phase !== 'room') return;

      if (state.dialogue) {
        playDialogueSfx();
        state.advanceDialogue();
        return;
      }

      const worldX = Phaser.Math.Clamp(pointer.worldX, ROOM_BOUNDS.left + 8, ROOM_BOUNDS.right - 8);
      const worldY = Phaser.Math.Clamp(pointer.worldY, ROOM_BOUNDS.top + 8, ROOM_BOUNDS.bottom - 8);

      // Clicking near the PC walks toward it and powers it on automatically.
      const clickedPc = Phaser.Math.Distance.Between(worldX, worldY, 36, 276) < 34;
      if (clickedPc && state.nearbyZone?.id === 'pc') {
        this.triggerPcEnter();
        return;
      }

      this.walkTarget = clickedPc
        ? { x: 56, y: 282, autoInteractPc: true }
        : { x: worldX, y: worldY };

      this.clickMarker.setPosition(this.walkTarget.x, this.walkTarget.y).setVisible(true).setAlpha(0.95).setScale(0.6);
      this.tweens.killTweensOf(this.clickMarker);
      this.tweens.add({
        targets: this.clickMarker,
        scale: 1.5,
        alpha: 0,
        duration: 420,
        ease: 'Cubic.easeOut',
        onComplete: () => this.clickMarker.setVisible(false),
      });
    });

    // 9. Subscribe to phase transitions for camera zoom in/out and keyboard isolation
    this.unsubscribeStore = useAppStore.subscribe((state) => {
      if (this.input.keyboard) {
        this.input.keyboard.enabled = state.phase === 'room';
      }

      if (state.phase === this.lastPhase) return;
      const prev = this.lastPhase;
      this.lastPhase = state.phase;

      if (state.phase === 'entering-pc' && prev === 'room') {
        this.playZoomIntoPc();
      } else if (state.phase === 'leaving-pc') {
        this.playZoomOutOfPc();
      }
    });

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.unsubscribeStore?.();
      this.unsubscribeStore = null;
    });
  }

  private createPlayerAnimations(): void {
    const dirs: Array<{ key: string; start: number }> = [
      { key: 'walk-down', start: 0 },
      { key: 'walk-left', start: 4 },
      { key: 'walk-right', start: 8 },
      { key: 'walk-up', start: 12 },
    ];
    for (const { key, start } of dirs) {
      if (this.anims.exists(key)) continue;
      this.anims.create({
        key,
        frames: this.anims.generateFrameNumbers('nate', { start, end: start + 3 }),
        frameRate: 8,
        repeat: -1,
      });
    }
  }

  private triggerPcEnter(): void {
    this.walkTarget = null;
    this.player.setVelocity(0, 0);
    useAppStore.getState().openPc();
  }

  private playZoomIntoPc(): void {
    playPcBootSfx();
    this.player.setVelocity(0, 0);
    this.promptContainer.setVisible(false);
    const cam = this.cameras.main;
    cam.pan(38, 272, 420, 'Cubic.easeInOut', true);
    cam.zoomTo(3.6, 420, 'Cubic.easeInOut', true, (_cam, progress) => {
      if (progress >= 1 && useAppStore.getState().phase === 'entering-pc') {
        useAppStore.getState().setPhase('pc');
      }
    });
  }

  private playZoomOutOfPc(): void {
    playPcShutdownSfx();
    const cam = this.cameras.main;
    cam.pan(ROOM_WIDTH / 2, ROOM_HEIGHT / 2, 360, 'Cubic.easeOut', true);
    cam.zoomTo(1, 360, 'Cubic.easeOut', true, (_cam, progress) => {
      if (progress >= 1 && useAppStore.getState().phase === 'leaving-pc') {
        useAppStore.getState().setPhase('room');
      }
    });
  }

  update(_time: number, rawDelta: number): void {
    // Clamp delta to prevent teleporting after tab switches.
    const dt = Math.min(rawDelta / 1000, 0.05);

    this.updateDustMotes(dt);

    const state = useAppStore.getState();
    if (state.phase !== 'room') {
      this.player.setVelocity(0, 0);
      return;
    }

    // Handle interact keypress or touch action button
    const interactPressed =
      (this.keys &&
        (Phaser.Input.Keyboard.JustDown(this.keys.e) ||
          Phaser.Input.Keyboard.JustDown(this.keys.enter) ||
          Phaser.Input.Keyboard.JustDown(this.keys.space))) ||
      virtualInput.interactQueued;
    virtualInput.interactQueued = false;

    if (state.dialogue) {
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      this.player.setFrame(IDLE_FRAME[this.facing]);
      if (interactPressed) {
        playDialogueSfx();
        state.advanceDialogue();
      }
      return;
    }

    // Gather directional input from keyboard + virtual D-pad
    let vx = 0;
    let vy = 0;

    if (this.cursors?.left.isDown || this.keys?.a.isDown || this.keys?.q.isDown || virtualInput.dir === 'left') {
      vx = -1;
    } else if (this.cursors?.right.isDown || this.keys?.d.isDown || virtualInput.dir === 'right') {
      vx = 1;
    }

    if (this.cursors?.up.isDown || this.keys?.w.isDown || this.keys?.z.isDown || virtualInput.dir === 'up') {
      vy = -1;
    } else if (this.cursors?.down.isDown || this.keys?.s.isDown || virtualInput.dir === 'down') {
      vy = 1;
    }

    if (vx !== 0 || vy !== 0) {
      this.walkTarget = null;
    } else if (this.walkTarget) {
      const dx = this.walkTarget.x - this.player.x;
      const dy = this.walkTarget.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 6) {
        const autoPc = this.walkTarget.autoInteractPc;
        this.walkTarget = null;
        if (autoPc) {
          this.triggerPcEnter();
          return;
        }
      } else {
        vx = dx / dist;
        vy = dy / dist;
      }
    }

    const moving = vx !== 0 || vy !== 0;
    if (moving) {
      state.markMovedInRoom();
      const len = Math.hypot(vx, vy) || 1;
      this.player.setVelocity((vx / len) * PLAYER_SPEED, (vy / len) * PLAYER_SPEED);

      if (Math.abs(vx) > Math.abs(vy)) {
        this.facing = vx < 0 ? 'left' : 'right';
      } else {
        this.facing = vy < 0 ? 'up' : 'down';
      }
      this.player.anims.play(`walk-${this.facing}`, true);

      this.stepTimer += dt;
      if (this.stepTimer >= 0.24) {
        this.stepTimer = 0;
        playStepSfx();
      }
    } else {
      this.player.setVelocity(0, 0);
      this.player.anims.stop();
      this.player.setFrame(IDLE_FRAME[this.facing]);
      this.stepTimer = 0.2;
    }

    this.shadow.setPosition(this.player.x, this.player.y + 1);

    // Hotspot proximity & floating prompt
    const nearest = findNearestZone(this.player.x, this.player.y);
    if (nearest?.id !== state.nearbyZone?.id) {
      state.setNearbyZone(nearest);
    }

    if (nearest) {
      this.promptText.setText(nearest.prompt);
      const width = Math.max(76, this.promptText.width + 14);
      this.promptBg.setSize(width, 18);
      const px = Phaser.Math.Clamp(nearest.x, width / 2 + 6, ROOM_WIDTH - width / 2 - 6);
      const py = Math.max(16, nearest.y - 26);
      this.promptContainer.setPosition(px, py).setVisible(true);

      if (interactPressed) {
        if (nearest.id === 'pc') {
          this.triggerPcEnter();
        } else if (nearest.dialogue) {
          playDialogueSfx();
          state.openDialogue(nearest.label, nearest.dialogue);
        }
      }
    } else {
      this.promptContainer.setVisible(false);
    }
  }

  private updateDustMotes(dt: number): void {
    for (const mote of this.dustMotes) {
      mote.dot.x += mote.vx * dt;
      mote.dot.y += mote.vy * dt;
      if (mote.dot.y < 52) {
        mote.dot.y = ROOM_HEIGHT - 28;
        mote.dot.x = Phaser.Math.Between(30, ROOM_WIDTH - 30);
      }
    }
  }
}
