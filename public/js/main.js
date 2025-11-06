// main.js
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop();

  console.log(`📄 Página actual: ${currentPage}`);

  // Si en el futuro usamos almacenamiento local o token, lo gestionaremos aquí
  const userData = localStorage.getItem("userData");

  // Si el usuario no está logueado y trata de entrar a páginas internas
  if (!userData && currentPage !== "index.html" && currentPage !== "register.html") {
    console.warn("⚠️ Usuario no autenticado. Redirigiendo al login...");
    window.location.href = "index.html";
  }

  // Botón de cerrar sesión (si existe en la página)
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("userData");
      window.location.href = "index.html";
    });
  }
});
