// Pause / play button for the scrolling cards.
document.querySelectorAll<HTMLButtonElement>("[data-marquee-toggle]").forEach((button) => {
  const section = button.closest("section");
  const marquee = section?.querySelector<HTMLElement>("[data-marquee]");
  if (!marquee) return;

  const label = button.querySelector<HTMLElement>("[data-label]");
  const pauseIcon = button.querySelector<HTMLElement>("[data-icon-pause]");
  const playIcon = button.querySelector<HTMLElement>("[data-icon-play]");

  const speedButton = section?.querySelector<HTMLButtonElement>("[data-marquee-speed]");

  // Hide the buttons when the visitor has reduced motion on (nothing moves anyway).
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    button.hidden = true;
    if (speedButton) speedButton.hidden = true;
    return;
  }

  // Speed button: 1× → 2× → 3× → 1×. Changing playbackRate keeps each animation's
  // current position (no jump) and doesn't touch the paused state.
  let speed = 1;
  speedButton?.addEventListener("click", () => {
    speed = (speed % 3) + 1;
    marquee.getAnimations({ subtree: true }).forEach((animation) => {
      animation.playbackRate = speed;
    });
    speedButton.textContent = `${speed}×`;
    speedButton.setAttribute("aria-label", `Scrolling speed: ${speed} times`);
  });

  button.addEventListener("click", () => {
    const paused = marquee.toggleAttribute("data-paused");
    button.setAttribute("aria-pressed", String(paused));
    if (label) label.textContent = paused ? "Play" : "Pause";
    pauseIcon?.classList.toggle("hidden", paused);
    playIcon?.classList.toggle("hidden", !paused);
  });
});
