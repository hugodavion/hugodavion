import Phaser from 'phaser';
import { ROOM_HEIGHT, ROOM_WIDTH } from '../data/roomConfig';
import { BedroomScene } from './scenes/BedroomScene';

/** Creates and mounts the Phaser 3 bedroom game inside the given container element. */
export function createRoomGame(parent: HTMLElement): Phaser.Game {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width: ROOM_WIDTH,
    height: ROOM_HEIGHT,
    pixelArt: true,
    antialias: false,
    roundPixels: true,
    transparent: false,
    backgroundColor: '#0b0e14',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: ROOM_WIDTH,
      height: ROOM_HEIGHT,
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { x: 0, y: 0 },
        debug: false,
      },
    },
    scene: [BedroomScene],
  });
}
