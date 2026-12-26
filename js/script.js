var limit = 1001;

stars = {
  rand: function () {
    return Math.random();
  },

  createStar: function () {
    let star = document.createElement("div");
    star.className = "star";

    return star;
  },

  create: function (space) {
    for (let i = 0; i <= limit; i++) {
      let star = this.createStar();
      star.style.top = `${this.rand() * 100}%`;
      star.style.left = `${this.rand() * 100}%`;
      star.style.animationDelay = `${this.rand() * 8}s`;
      space.appendChild(star);
    }
  }
};

// Restore the palette before the page is painted, even on narrow screens.
const themeKey = "parker-solar-probe-theme";
const root = document.documentElement;
try {
  root.classList.toggle("light-mode", localStorage.getItem(themeKey) === "light");
} catch {
  // Storage may be unavailable. Keep the default dark palette.
}

document.addEventListener("DOMContentLoaded", () => {
  const switches = document.querySelectorAll(".theme-slider input");
  for (const control of switches) {
    control.checked = root.classList.contains("light-mode");
    control.addEventListener("change", () => {
      const light = control.checked;
      root.classList.toggle("light-mode", light);
      switches.forEach(other => { other.checked = light; });
      try {
        localStorage.setItem(themeKey, light ? "light" : "dark");
      } catch {
        // Switching still works for the current page.
      }
    });
  }

  const space = document.getElementById("space");
  if (space) stars.create(space);
});
