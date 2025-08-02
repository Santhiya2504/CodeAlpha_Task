function loadParticles(isLight) {
  particlesJS("particles-js", {
    particles: {
      number: { value: 60 },
      color: { value: isLight ? "#111111" : "#ffffff" },
      shape: { type: "circle" },
      opacity: { value: 0.2 },
      size: { value: 3 },
      line_linked: {
        enable: true,
        distance: 130,
        color: isLight ? "#444" : "#fff",
        opacity: 0.2,
        width: 1
      },
      move: { enable: true, speed: 1 }
    },
    interactivity: {
      events: { onhover: { enable: true, mode: "repulse" } },
      modes: { repulse: { distance: 100 } }
    },
    retina_detect: true
  });
}

// Initial load in dark mode by default
window.onload = () => loadParticles(false);
