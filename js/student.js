const studentUser = requireRole("student");

if (studentUser) {

    const $ = id => document.getElementById(id);

    // Lấy thông tin đã lưu
    const profile = JSON.parse(
        localStorage.getItem("javaHubStudentProfile") || "{}"
    );

    $("studentName").value = profile.name || "";
    $("studentId").value = profile.id || "";

    $("studentWelcome").textContent =
        profile.name || studentUser.username;


    // Lưu thông tin học viên
    $("saveProfile").addEventListener("click", function () {

        const name = $("studentName").value.trim();
        const id = $("studentId").value.trim();

        if (!name || !id) {

            $("profileMessage").textContent =
                "Vui lòng nhập đầy đủ họ tên và mã số sinh viên.";

            return;
        }

        localStorage.setItem(
            "javaHubStudentProfile",
            JSON.stringify({
                name: name,
                id: id
            })
        );

        $("studentWelcome").textContent = name;

        $("profileMessage").textContent =
            "Đã lưu thông tin sinh viên.";

        renderResults();
    });


    // Hiển thị lịch sử làm bài
    function renderResults() {

        const profile = JSON.parse(
            localStorage.getItem("javaHubStudentProfile") || "{}"
        );

        const submissions = JSON.parse(
            localStorage.getItem("javaHubSubmissions") || "[]"
        );

        const myResults = submissions.filter(function (item) {
            return profile.id && item.studentId === profile.id;
        });

        $("studentResults").innerHTML = myResults.reverse().map(
            function (item) {

                return `
                    <div class="data-row">

                        <div>
                            <strong>${item.title}</strong>
                            <small>${item.date}</small>
                        </div>

                        <strong>
                            ${item.score}/${item.maxScore}
                        </strong>

                    </div>
                `;

            }
        ).join("") || `
            <p>Chưa có kết quả.
            Hãy hoàn thành một bài kiểm tra hoặc bài thi.</p>
        `;
    }

    renderResults();
}