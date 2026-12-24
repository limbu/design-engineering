// Turns the page into an installable app.

// 1. Offline copy (only works on a real https address or localhost).
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

// 2. Keep the phone screen on while a session is running.
let wakeLock = null;
async function keepAwake(on) {
  // In the native app, Swift does it (see ios/Unknot/WebView.swift).
  const native = window.webkit?.messageHandlers?.keepAwake;
  if (native) return native.postMessage(on);
  try {
    if (on && !wakeLock) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => (wakeLock = null));
      if (!tick) wakeLock.release();
    } else if (!on && wakeLock) await wakeLock.release();
  } catch {
    // Not supported here. The session still works.
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && tick) keepAwake(true);
});

// 3. Small taps you can feel. "step" helps in a session, when you can't see the screen.
function haptic(kind) {
  const native = window.webkit?.messageHandlers?.haptic;
  if (native) return native.postMessage(kind);
  navigator.vibrate?.({ tap: 8, step: [30, 60, 30], done: [20, 40, 60] }[kind]);
}
