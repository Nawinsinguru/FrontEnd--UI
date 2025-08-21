

const loginform = document.getElementById("loginForm");

if (loginform) {

    loginform.addEventListener("submit", function (event) {
        event.preventDefault(); // stops default refresh

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (username === "admin" && password === "@Naveen123") {
            //alert("Login Successful ")
            // Redirect to dashboard.html
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Crendentials")
        }

    });
}

// Select logout button (only exists on dashboard.html)
const logoutBtn = document.querySelector(".logout-btn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        // Redirect back to login page
        window.location.href = "index.html";
    });
}

// Side bar toggle

// Sidebar toggle
const toggleBtn = document.querySelector(".toggle-btn");
const sidebar = document.querySelector(".sidebar");

if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
        sidebar.classList.toggle("collapsed");
    });
}

// Add user functionality
const addUserBtn = document.querySelector(".add-user-btn");
const addUserForm = document.querySelector(".add-user-form");
const saveUserBtn = document.getElementById("save-user");
const userTableBody = document.getElementById("userTableBody");

if (addUserBtn && addUserForm && saveUserBtn && userTableBody) {
    addUserBtn.addEventListener("click", () => {
        addUserForm.style.display = addUserForm.style.display === "none" ? "block" : "none";
    });

    saveUserBtn.addEventListener("click", () => {
        let isValid = true;

        // Clear old errors
        document.querySelectorAll(".error").forEach(el => el.textContent = "");
        document.querySelectorAll("input").forEach(el => el.classList.remove("error-border"));

        const id = document.getElementById("user-id").value.trim();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const role = document.getElementById("role").value.trim();

        if (!id) {
            document.getElementById("id-error").textContent = "ID is required";
            document.getElementById("user-id").classList.add("error-border");
            isValid = false;
        }
        if (!name) {
            document.getElementById("name-error").textContent = "Name is required";
            document.getElementById("name").classList.add("error-border");
            isValid = false;
        }
        if (!email || !email.includes("@")) {
            document.getElementById("email-error").textContent = "Enter a valid email";
            document.getElementById("email").classList.add("error-border");
            isValid = false;
        }
        if (!role) {
            document.getElementById("role-error").textContent = "Role is required";
            document.getElementById("role").classList.add("error-border");
            isValid = false;
        }

        if (isValid) {
            // Create new row
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${id}</td>
                <td>${name}</td>
                <td>${email}</td>
                <td>${role}</td>
                <td><button class="delete-btn">Delete</button></td>
            `;

            userTableBody.appendChild(row);

            // Reset form + hide it
            addUserForm.reset();
            addUserForm.style.display = "none";

            // Success message
            const successMsg = document.getElementById("success-msg");
            successMsg.style.display = "block";
            setTimeout(() => successMsg.style.display = "none", 2000);
        }
    });

    // Delete user
    userTableBody.addEventListener("click", (e) => {
        if (e.target.classList.contains("delete-btn")) {
            e.target.closest("tr").remove();
        }
    });
}
