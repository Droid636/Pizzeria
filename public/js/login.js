document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  const res = await fetch("/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();

  if (res.ok) {
    alert("Bienvenido " + username);
    if (data.role === "vendedor") {
      window.location.href = "vendedor.html";
    } else if (data.role === "repartidor") {
      window.location.href = "repartidor.html";
    } else {
      window.location.href = "cliente.html";
    }
  } else {
    alert(data.message);
  }
});
