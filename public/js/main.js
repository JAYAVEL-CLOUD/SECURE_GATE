
// Display messages on the page
function showMessage(message, color = "red") {
    const messageElement = document.getElementById("message");

    if (messageElement) {
        messageElement.textContent = message;
        messageElement.style.color = color;
    }
}

// Handle user registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        try {
            const response = await fetch("/api/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                return showMessage(data.message);
            }

            showMessage("Registration successful! Please log in.", "green");
            registerForm.reset();

        } catch (error) {
            showMessage("Unable to connect to the server.");
        }
    });
}

// Handle user login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                return showMessage(data.message);
            }

            showMessage("Login successful!", "green");

            window.location.href = data.redirect;

        } catch (error) {
            showMessage("Unable to connect to the server.");
        }
    });
}

// Load dashboard account information
const userName = document.getElementById("userName");

if (userName) {
    async function loadDashboard() {
        try {
            const response = await fetch("/api/me");

            if (response.redirected) {
                window.location.href = "/";
                return;
            }

            const data = await response.json();

            if (!response.ok || !data.authenticated) {
                window.location.href = "/";
                return;
            }

            document.getElementById("userName").textContent =
                data.user.name;

            document.getElementById("userEmail").textContent =
                data.user.email;

        } catch (error) {
            showMessage("Unable to load account information.");
        }
    }

    loadDashboard();
}

// Handle user logout
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
        try {
            const response = await fetch("/api/logout", {
                method: "POST"
            });

            const data = await response.json();

            if (!response.ok) {
                return showMessage(data.message);
            }

            window.location.href = data.redirect;

        } catch (error) {
            showMessage("Unable to log out. Please try again.");
        }
    });
}
