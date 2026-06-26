// ── BOTÓN DE EMAIL: muestra/oculta el email en lugar de un alert ──
document.getElementById("miBoton1").addEventListener("click", function() {
  const emailTexto = document.getElementById("emailTexto");
  if (emailTexto.style.display === "none") {
    emailTexto.style.display = "block";
    this.textContent = "✉ danieladrianbogado809@outlook.com";
  } else {
    emailTexto.style.display = "none";
    this.textContent = "📧 Mostrar Email";
  }
});

// ── SMOOTH SCROLL para los links del nav ──
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
