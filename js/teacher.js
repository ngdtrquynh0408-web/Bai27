const teacher = requireRole("teacher");

if (teacher) {

    const $ = id => document.getElementById(id);

    function getExercises() {
        return JSON.parse(
            localStorage.getItem("javaHubExercises") || "null"
        ) || window.DEFAULT_EXERCISES.slice();
    }

    function saveExercises(data) {
        localStorage.setItem("javaHubExercises", JSON.stringify(data));
    }

    function getExams() {
        return JSON.parse(localStorage.getItem("javaHubExams") || "[]");
    }

    function saveExams(data) {
        localStorage.setItem("javaHubExams", JSON.stringify(data));
    }

    // Hiển thị dữ liệu trên trang giáo viên
    function render() {

        const exercises = getExercises();
        const exams = getExams();

        const submissions = JSON.parse(
            localStorage.getItem("javaHubSubmissions") || "[]"
        );

        $("totalExercises").textContent = exercises.length;

        $("totalTests").textContent = exercises.reduce(
            (sum, item) => sum + item.tests.length, 0
        );

        $("totalExams").textContent = exams.length;

        // Danh sách bài tập
        $("teacherExerciseList").innerHTML = exercises.map(function (item) {

            return `
                <div class="data-row">

                    <div>
                        <strong>${item.title}</strong>
                        <small>
                            ${item.chapter} · ${item.level}
                            · ${item.tests.length} test
                        </small>
                    </div>

                    <button class="small-btn" data-delete="${item.id}">
                        Xóa
                    </button>

                </div>
            `;

        }).join("") || "<p>Chưa có bài tập.</p>";


        // Danh sách bài tập để chọn tạo đề
        $("examExerciseChoices").innerHTML = exercises.map(function (item) {

            return `
                <label class="choice-item">
                    <input type="checkbox" value="${item.id}">
                    ${item.title}
                    <small>(${item.level})</small>
                </label>
            `;

        }).join("");


        // Danh sách đề đã tạo
        $("teacherExamList").innerHTML = exams.map(function (exam) {

            return `
                <div class="data-row">

                    <div>
                        <strong>${exam.title}</strong>
                        <small>
                            ${exam.type === "check" ? "Kiểm tra" : "Thi"}
                            · ${exam.exerciseIds.length} bài
                        </small>
                    </div>

                    <button class="small-btn"
                        data-exam-delete="${exam.id}">
                        Xóa
                    </button>

                </div>
            `;

        }).join("") || "<p>Chưa có đề thi.</p>";


        // Kết quả học viên
        $("submissionList").innerHTML = submissions.slice().reverse().map(
            function (item) {

                return `
                    <div class="data-row">

                        <div>
                            <strong>${item.name} (${item.studentId})</strong>
                            <small>${item.title} · ${item.date}</small>
                        </div>

                        <strong>${item.score}/${item.maxScore}</strong>

                    </div>
                `;

            }
        ).join("") || "<p>Chưa có lượt nộp bài.</p>";
    }


    // Thêm bài tập mới
    $("exerciseForm").addEventListener("submit", function (e) {

        e.preventDefault();

        const tests = [];

        for (let i = 1; i <= 5; i++) {

            const input = $("test" + i + "in").value.trim();
            const output = $("test" + i + "out").value.trim();

            if (input !== "" && output !== "") {
                tests.push({
                    input: input,
                    output: output
                });
            }
        }

        if (tests.length === 0) {
            $("formMessage").textContent =
                "Vui lòng nhập ít nhất một bộ test đầy đủ.";
            return;
        }

        const exercises = getExercises();

        exercises.push({
            id: "ex" + Date.now(),
            title: $("exTitle").value.trim(),
            chapter: $("exChapter").value.trim(),
            level: $("exLevel").value,
            statement: $("exStatement").value.trim(),
            tests: tests
        });

        saveExercises(exercises);

        $("exerciseForm").reset();

        $("formMessage").textContent =
            "Đã lưu bài tập thành công.";

        render();
    });


    // Xóa bài tập
    $("teacherExerciseList").addEventListener("click", function (e) {

        const id = e.target.dataset.delete;

        if (!id) return;

        const exercises = getExercises().filter(
            item => item.id !== id
        );

        saveExercises(exercises);

        render();
    });


    // Tạo đề kiểm tra hoặc đề thi
    $("examForm").addEventListener("submit", function (e) {

        e.preventDefault();

        const type = $("examType").value;

        const selectedIds = [
            ...document.querySelectorAll(
                "#examExerciseChoices input:checked"
            )
        ].map(item => item.value);


        if (type === "check" && selectedIds.length !== 1) {

            $("examMessage").textContent =
                "Đề kiểm tra cần chọn đúng 1 bài tập.";

            return;
        }


        if (
            type === "exam" &&
            (selectedIds.length < 2 || selectedIds.length > 3)
        ) {

            $("examMessage").textContent =
                "Đề thi cần chọn từ 2 đến 3 bài tập.";

            return;
        }


        const exams = getExams();

        exams.push({
            id: "exam" + Date.now(),
            title: $("examTitle").value.trim(),
            type: type,
            exerciseIds: selectedIds,
            created: new Date().toLocaleString("vi-VN")
        });

        saveExams(exams);

        $("examForm").reset();

        $("examMessage").textContent =
            "Đã tạo đề thành công.";

        render();
    });


    // Xóa đề thi
    $("teacherExamList").addEventListener("click", function (e) {

        const id = e.target.dataset.examDelete;

        if (!id) return;

        const exams = getExams().filter(
            item => item.id !== id
        );

        saveExams(exams);

        render();
    });


    render();
}