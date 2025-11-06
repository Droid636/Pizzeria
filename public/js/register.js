document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = "cliente"; // 👈 se asigna automáticamente

  const res = await fetch("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, role })
  });

  const data = await res.json();

  if (res.ok) {
    alert(data.message);
    window.location.href = "index.html";
  } else {
    alert(data.message);
  }
});
