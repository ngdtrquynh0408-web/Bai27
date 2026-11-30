// Tài khoản mẫu
(function () {

    const accounts = [
        {
            username: "teacher",
            password: "123456",
            role: "teacher"
        },
        {
            username: "student",
            password: "123456",
            role: "student"
        }
    ];

    // Xử lý đăng nhập
    const form = document.getElementById("loginForm");

    if (form) {
        form.addEventListener("submit", function (e) {

            e.preventDefault();

            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value;
            const role = document.getElementById("role").value;

            const found = accounts.find(function (account) {
                return account.username === username &&
                       account.password === password &&
                       account.role === role;
            });

            const msg = document.getElementById("loginMessage");

            if (!found) {
                msg.textContent = "Thông tin đăng nhập hoặc vai trò chưa đúng.";
                msg.style.color = "red";
                return;
            }

            localStorage.setItem(
                "javaHubUser",
                JSON.stringify({
                    username: found.username,
                    role: found.role
                })
            );

            if (found.role === "teacher") {
                location.href = "teacher.html";
            } else {
                location.href = "student.html";
            }
        });
    }

    // Đăng xuất
    const logout = document.getElementById("logoutBtn");

    if (logout) {
        logout.addEventListener("click", function () {
            localStorage.removeItem("javaHubUser");
            location.href = "login.html";
        });
    }

    // Kiểm tra quyền truy cập
    window.requireRole = function (role) {

        let user = null;

        try {
            user = JSON.parse(localStorage.getItem("javaHubUser"));
        } catch (e) {
            user = null;
        }

        if (!user || user.role !== role) {
            location.href = "login.html";
            return null;
        }

        return user;
    };

})();