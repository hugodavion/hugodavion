export type VirtualDir = 'up' | 'down' | 'left' | 'right' | null;

/** Shared mutable bridge between React touch controls and Phaser's update loop. */
export const virtualInput = {
  dir: null as VirtualDir,
  interactQueued: false,
};

export function triggerVirtualInteract(): void {
  virtualInput.interactQueued = true;
}
