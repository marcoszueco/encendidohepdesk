/* ==========================================================================
   Encendido de luces en Helpdesk · esPublico
   Guirnalda generada dinámicamente + nieve + cuenta atrás
   ========================================================================== */

(() => {
  "use strict";

  const garland = document.getElementById("garland");
  const snowContainer = document.getElementById("snow");
  const countdown = document.getElementById("countdown");
  const countdownFields = {
    days: document.getElementById("countdown-days"),
    hours: document.getElementById("countdown-hours"),
    minutes: document.getElementById("countdown-minutes"),
    seconds: document.getElementById("countdown-seconds"),
  };
  const eventDate = new Date("2026-12-04T10:00:00+01:00");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const BULB_COLORS = [
    "red",
    "gold",
    "green",
    "blue",
    "warm",
    "green",
    "red",
    "gold",
    "blue",
    "warm",
  ];

  let resizeFrame = null;

  /**
   * Dibuja el cable de la guirnalda y reparte las bombillas a lo largo del mismo.
   * Se recalcula al cambiar el tamaño de la ventana para que todo quede alineado.
   */
  function buildGarland() {
    if (!garland) return;

    const width = Math.round(garland.clientWidth);
    const height = Math.round(garland.clientHeight);
    if (width < 2 || height < 2) return;

    garland.replaceChildren();

    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("aria-hidden", "true");

    const swags =
      width < 560 ? 2 : width < 980 ? 3 : Math.min(5, Math.max(3, Math.round(width / 430)));
    const edgeInset = width < 640 ? 10 : 16;
    const usableWidth = width - edgeInset * 2;
    const segment = usableWidth / swags;
    const top = height * 0.06;
    const sag = height * 0.88;
    const bob = height * 0.02;

    let d = `M ${edgeInset} ${top.toFixed(1)}`;

    for (let i = 0; i < swags; i += 1) {
      const x0 = edgeInset + i * segment;
      const x1 = edgeInset + (i + 1) * segment;
      const y0 = top + (i % 2) * bob;
      const y1 = top + ((i + 1) % 2) * bob;
      const controlY = Math.max(y0, y1) + sag;

      d +=
        ` C ${(x0 + segment * 0.24).toFixed(1)} ${controlY.toFixed(1)},` +
        ` ${(x1 - segment * 0.24).toFixed(1)} ${controlY.toFixed(1)},` +
        ` ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }

    const wireShadow = document.createElementNS("http://www.w3.org/2000/svg", "path");
    wireShadow.setAttribute("d", d);
    wireShadow.setAttribute("class", "garland__wire-shadow");

    const wire = document.createElementNS("http://www.w3.org/2000/svg", "path");
    wire.setAttribute("d", d);
    wire.setAttribute("class", "garland__wire");

    svg.append(wireShadow, wire);
    garland.appendChild(svg);

    const totalLength = wire.getTotalLength();
    const spacing = width < 620 ? 34 : 41;
    const count = Math.max(14, Math.round(totalLength / spacing));
    const colorOffset = Math.floor(Math.random() * BULB_COLORS.length);

    for (let i = 0; i < count; i += 1) {
      const point = wire.getPointAtLength(((i + 0.5) / count) * totalLength);

      const bulb = document.createElement("span");
      bulb.className = "bulb";
      bulb.dataset.color = BULB_COLORS[(i + colorOffset) % BULB_COLORS.length];
      bulb.style.left = `${point.x.toFixed(1)}px`;
      bulb.style.top = `${point.y.toFixed(1)}px`;
      bulb.style.setProperty("--dur", `${(2 + Math.random() * 1.9).toFixed(2)}s`);
      bulb.style.setProperty("--delay", `${(-Math.random() * 5).toFixed(2)}s`);
      bulb.style.setProperty("--bulb-scale", (0.9 + Math.random() * 0.22).toFixed(2));

      const cap = document.createElement("span");
      cap.className = "bulb__cap";

      const glass = document.createElement("span");
      glass.className = "bulb__glass";

      bulb.append(cap, glass);
      garland.appendChild(bulb);
    }
  }

  /**
   * Genera copos de nieve con posiciones, tamaños y velocidades aleatorias.
   */
  function buildSnow() {
    if (!snowContainer) return;

    snowContainer.replaceChildren();

    if (reduceMotion) return;

    const count = Math.min(70, Math.max(18, Math.round(window.innerWidth / 26)));

    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement("span");
      const size = 1.4 + Math.random() * 3.6;

      flake.className = "snowflake";
      flake.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      flake.style.width = `${size.toFixed(1)}px`;
      flake.style.height = `${size.toFixed(1)}px`;
      flake.style.filter = `blur(${(Math.random() * 1.1).toFixed(2)}px)`;
      flake.style.setProperty("--o", (0.18 + Math.random() * 0.5).toFixed(2));
      flake.style.setProperty("--drift", `${(Math.random() * 90 - 45).toFixed(0)}px`);
      flake.style.setProperty("--dur", `${(9 + Math.random() * 13).toFixed(1)}s`);
      flake.style.setProperty("--delay", `${(-Math.random() * 22).toFixed(1)}s`);

      snowContainer.appendChild(flake);
    }
  }

  function scheduleRebuild() {
    if (resizeFrame) cancelAnimationFrame(resizeFrame);

    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = null;
      buildGarland();
      buildSnow();
    });
  }

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  /**
   * Cuenta atrás hasta el encendido: viernes 4 de diciembre a las 10:00 (CET).
   */
  function updateCountdown() {
    if (!countdown || !countdownFields.days) return;

    const remainingMs = Math.max(0, eventDate.getTime() - Date.now());
    const totalSeconds = Math.floor(remainingMs / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    countdownFields.days.textContent = pad(days);
    countdownFields.hours.textContent = pad(hours);
    countdownFields.minutes.textContent = pad(minutes);
    countdownFields.seconds.textContent = pad(seconds);
    countdown.classList.toggle("is-finished", remainingMs === 0);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
  document.addEventListener("visibilitychange", updateCountdown);

  buildGarland();
  buildSnow();

  window.addEventListener("resize", scheduleRebuild, { passive: true });
  window.addEventListener("orientationchange", scheduleRebuild, { passive: true });
})();
