const canvas = document.getElementById("aurora-canvas");
const ctx = canvas.getContext("2d");

// Configuración de la aurora

const config = {
  strands: 64,
  amplitude: 0.22,
  thickness: 0.32,
  speed: 0.45,
  opacity: 0.22,
  frequency: 5.6,
  step: 5,
};

let width = 0;
let height = 0;
let animationId = null;

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Ajustar dimensiones del lienzo
function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();

  width = rect.width;
  height = rect.height;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

// Dibujar la aurora
function drawAurora(time) {
  ctx.clearRect(0, 0, width, height);

  const gradient = ctx.createLinearGradient(0, 0, width, height * 0.25);

  gradient.addColorStop(0, "#0284c700");
  gradient.addColorStop(0.18, "#0284c7");
  gradient.addColorStop(0.48, "#14b8a6");
  gradient.addColorStop(0.75, "#0d9488");
  gradient.addColorStop(1, "#0284c700");

  ctx.strokeStyle = gradient;
  ctx.lineWidth = 1.4;

  for (let i = 0; i < config.strands; i++) {
    const strand = i / (config.strands - 1);

    ctx.beginPath();

    for (let x = -config.step; x <= width + config.step; x += config.step) {
      const progress = x / width;

      const base = height * (0.7 - 0.16 * progress);

      const wave = Math.sin(progress * config.frequency + time) * height * config.amplitude;

      const secondaryWave = Math.sin(progress * 9.5 - time * 0.65 + strand * 0.8) * height * 0.06;

      const spread = (strand - 0.5) * height * config.thickness * (0.65 + 0.35 * Math.sin(progress * 5 + time));

      const y = base + wave + secondaryWave + spread;

      if (x === -config.step) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.globalAlpha = config.opacity * Math.sin(Math.PI * strand) + 0.025;

    ctx.stroke();
  }

  ctx.globalAlpha = 1;
}

// Bucle de animación
function animate(timestamp) {
  const time = timestamp * 0.001 * config.speed;

  drawAurora(time);

  animationId = requestAnimationFrame(animate);
}

// Controlar reproducción
function updateAnimation() {
  cancelAnimationFrame(animationId);
  animationId = null;

  if (reducedMotion.matches) {
    drawAurora(0);
    return;
  }

  if (!document.hidden) {
    animationId = requestAnimationFrame(animate);
  }
}

// Adaptarse a los cambios de tamaño
const observer = new ResizeObserver(() => {
  resizeCanvas();

  if (animationId === null) {
    drawAurora(0);
  }
});

observer.observe(canvas);

reducedMotion.addEventListener("change", updateAnimation);

document.addEventListener("visibilitychange", updateAnimation);

// Inicialización
resizeCanvas();
updateAnimation();
