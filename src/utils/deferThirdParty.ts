type IdleWindow = Window &
  typeof globalThis & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };

/**
 * Run a callback after first paint / browser idle, with an interaction fast-path.
 * Keeps GTM / Maps / other third-party JS off the critical path (TBT + LCP).
 */
export function deferThirdParty(
  run: () => void,
  {
    idleTimeoutMs = 5000,
    fallbackDelayMs = 2000,
  }: { idleTimeoutMs?: number; fallbackDelayMs?: number } = {},
): () => void {
  const w = window as IdleWindow;
  let done = false;
  let idleId: number | undefined;
  let timeoutId: number | undefined;

  const finish = () => {
    if (done) return;
    done = true;
    cleanup();
    run();
  };

  const onInteract = () => finish();

  const cleanup = () => {
    if (idleId != null && w.cancelIdleCallback) w.cancelIdleCallback(idleId);
    if (timeoutId != null) window.clearTimeout(timeoutId);
    window.removeEventListener('pointerdown', onInteract);
    window.removeEventListener('keydown', onInteract);
    window.removeEventListener('touchstart', onInteract);
  };

  window.addEventListener('pointerdown', onInteract, { once: true, passive: true });
  window.addEventListener('keydown', onInteract, { once: true });
  window.addEventListener('touchstart', onInteract, { once: true, passive: true });

  if (typeof w.requestIdleCallback === 'function') {
    idleId = w.requestIdleCallback(finish, { timeout: idleTimeoutMs });
  } else {
    timeoutId = window.setTimeout(finish, fallbackDelayMs);
  }

  return cleanup;
}
