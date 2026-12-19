const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");

async function api(url, method = "GET", data = null) {
  const options = { method, credentials: "same-origin" };
  if (data !== null) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(data);
  }
  const response = await fetch(url, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Request failed");
  return result;
}

function showDashboard() {
  loginSection.hidden = true;
  dashboardSection.hidden = false;
}
function showLogin() {
  loginSection.hidden = false;
  dashboardSection.hidden = true;
}

async function loadMessage() {
  const result = await api("/api/message");
  const data = result.data;
  document.getElementById("title").value = data.title;
  document.getElementById("line1").value = data.line1;
  document.getElementById("line2").value = data.line2;
  document.getElementById("subtitle").value = data.subtitle;
}

async function checkLogin() {
  try {
    await api("/api/check");
    showDashboard();
    await loadMessage();
  } catch {
    showLogin();
  }
}

document.getElementById("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  const status = document.getElementById("loginStatus");
  status.textContent = "Checking login...";
  try {
    await api("/api/login", "POST", {
      username: document.getElementById("username").value,
      password: document.getElementById("password").value
    });
    document.getElementById("loginForm").reset();
    showDashboard();
    await loadMessage();
    status.textContent = "Login successful!";
  } catch (error) {
    status.textContent = error.message;
  }
});

document.getElementById("messageForm").addEventListener("submit", async event => {
  event.preventDefault();
  const status = document.getElementById("updateStatus");
  status.textContent = "Saving...";
  const data = {
    title: document.getElementById("title").value,
    line1: document.getElementById("line1").value,
    line2: document.getElementById("line2").value,
    subtitle: document.getElementById("subtitle").value
  };
  try {
    await api("/api/message", "PUT", data);
    status.textContent = "✨ Message updated successfully!";
  } catch (error) {
    status.textContent = error.message;
    if (error.message.toLowerCase().includes("login")) showLogin();
  }
});

document.getElementById("previewButton").addEventListener("click", () => {
  window.open("/", "_blank", "noopener,noreferrer");
});

document.getElementById("logoutButton").addEventListener("click", async () => {
  try {
    await api("/api/logout", "POST");
    showLogin();
    document.getElementById("loginStatus").textContent = "Logged out successfully!";
  } catch (error) {
    document.getElementById("updateStatus").textContent = error.message;
  }
});

checkLogin();
