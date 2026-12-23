// The dog on the home page tilts its head and looks towards the pointer.
{
  const dog = document.querySelector(".hero-dog");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (n) => Math.max(-1, Math.min(1, n));

  addEventListener("pointermove", (event) => {
    if (calm.matches) return;
    const box = dog.getBoundingClientRect();
    const x = clamp((event.clientX - box.left - box.width / 2) / (innerWidth / 2));
    const y = clamp((event.clientY - box.top - box.height * 0.4) / (innerHeight / 2));
    dog.style.setProperty("--tilt", `${x * 7}deg`);
    dog.style.setProperty("--look-x", `${x * 7}px`);
    dog.style.setProperty("--look-y", `${y * 6}px`);
  }, { passive: true });
}
