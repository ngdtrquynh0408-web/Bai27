const examUser = requireRole("student");

if (examUser) {

    const $ = id => document.getElementById(id);

    const params = new URLSearchParams(location.search);

    const mode = params.get("mode") === "exam"
        ? "exam"
        : "check";

    $("examPageTitle").textContent =
        mode === "check" ? "Phần kiểm tra" : "Phần thi";


    // Lấy dữ liệu bài tập
    const exercises = JSON.parse(
        localStorage.getItem("javaHubExercises") || "null"
    ) || window.DEFAULT_EXERCISES;


    // Lấy đề theo loại
    const exams = JSON.parse(
        localStorage.getItem("javaHubExams") || "[]"
    ).filter(function (item) {
        return item.type === mode;
    });


    // Lấy thông tin sinh viên
    const profile = JSON.parse(
        localStorage.getItem("javaHubStudentProfile") || "{}"
    );

    $("candidateName").value = profile.name || "";
    $("candidateId").value = profile.id || "";


    // Tạo đề mẫu nếu giáo viên chưa tạo đề
    const fallback = exercises.slice(
        0,
        mode === "check" ? 1 : 2
    ).map(item => item.id);


    const options = exams.length > 0
        ? exams
        : [{
            id: "sample",
            title: mode === "check"
                ? "Bài kiểm tra mẫu"
                : "Đề thi mẫu",
            type: mode,
            exerciseIds: fallback
        }];


    $("examSelect").innerHTML = options.map(function (item) {

        return `
            <option value="${item.id}">
                ${item.title}
            </option>
        `;

    }).join("");


    function currentExam() {

        return options.find(function (item) {
            return item.id === $("examSelect").value;
        }) || options[0];
    }


    // Chuyển ký tự đặc biệt thành HTML an toàn
    function escapeHtml(value) {

        return String(value).replace(/[&<>"']/g, function (char) {

            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];

        });
    }


    // Hiển thị bài tập trong đề
    function renderExam() {

        const selectedExercises = currentExam().exerciseIds.map(
            function (id) {
                return exercises.find(item => item.id === id);
            }
        ).filter(Boolean);


        $("examContent").innerHTML = selectedExercises.map(
            function (exercise, index) {

                return `
                    <article class="question-card">

                        <span class="tag">
                            ${exercise.chapter} · ${exercise.level}
                        </span>

                        <h3>
                            Câu ${index + 1}. ${exercise.title}
                        </h3>

                        <p>${exercise.statement}</p>

                        <label>
                            <strong>Mã nguồn Java của bạn</strong>
                        </label>

                        <textarea
                            class="code-area"
                            id="code_${exercise.id}"
                            placeholder="Nhập lời giải Java tại đây...">
                        </textarea>

                        <h4>Bộ test mô phỏng</h4>

                        <p class="muted">
                            Nhập kết quả đầu ra dự kiến.
                            Mỗi test đúng được 2 điểm.
                        </p>

                        ${exercise.tests.map(function (test, j) {

                            return `
                                <div class="test-box">

                                    <label>
                                        Test ${j + 1} -
                                        Đầu vào:
                                        <code>${escapeHtml(test.input)}</code>
                                    </label>

                                    <input
                                        id="answer_${exercise.id}_${j}"
                                        placeholder="Nhập đầu ra dự kiến">

                                </div>
                            `;

                        }).join("")}

                    </article>
                `;

            }
        ).join("") || "<p>Đề hiện không có bài tập hợp lệ.</p>";
    }


    $("examSelect").addEventListener("change", renderExam);

    renderExam();


    // Nộp bài và chấm điểm
    $("submitExam").addEventListener("click", function () {

        const name = $("candidateName").value.trim();
        const studentId = $("candidateId").value.trim();

        if (!name || !studentId) {

            $("gradingResult").innerHTML = `
                <p class="form-message">
                    Vui lòng nhập họ tên và mã số sinh viên.
                </p>
            `;

            return;
        }


        const chosen = currentExam();

        const selectedExercises = chosen.exerciseIds.map(
            function (id) {
                return exercises.find(item => item.id === id);
            }
        ).filter(Boolean);


        let total = 0;
        let max = 0;

        const details = [];


        selectedExercises.forEach(function (exercise) {

            let correct = 0;

            exercise.tests.forEach(function (test, index) {

                const answerElement = $(
                    "answer_" + exercise.id + "_" + index
                );

                const answer = answerElement
                    ? answerElement.value.trim().replace(/\s+/g, " ")
                    : "";

                const expected = String(test.output)
                    .trim().replace(/\s+/g, " ");

                if (answer === expected) {
                    correct++;
                }

            });


            const points = correct * 2;

            total += points;
            max += exercise.tests.length * 2;


            details.push({
                title: exercise.title,
                correct: correct,
                total: exercise.tests.length,
                points: points,
                max: exercise.tests.length * 2
            });

        });


        // Tạo kết quả
        const result = {
            name: name,
            studentId: studentId,
            title: chosen.title,
            score: total,
            maxScore: max,
            details: details,
            date: new Date().toLocaleString("vi-VN")
        };


        // Lưu kết quả
        const submissions = JSON.parse(
            localStorage.getItem("javaHubSubmissions") || "[]"
        );

        submissions.push(result);

        localStorage.setItem(
            "javaHubSubmissions",
            JSON.stringify(submissions)
        );

        localStorage.setItem(
            "javaHubLastResult",
            JSON.stringify(result)
        );


        // Hiển thị điểm
        $("gradingResult").innerHTML = `
            <div class="grade-summary">

                <h2>Đã chấm bài thành công!</h2>

                <p>
                    <strong>${escapeHtml(name)}</strong>
                    · MSSV: ${escapeHtml(studentId)}
                </p>

                <h2>Điểm: ${total}/${max}</h2>

                ${details.map(function (item) {

                    return `
                        <div class="grade-row">

                            <span>
                                ${escapeHtml(item.title)}
                                — ${item.correct}/${item.total} test đúng
                            </span>

                            <strong>
                                ${item.points}/${item.max}
                            </strong>

                        </div>
                    `;

                }).join("")}

                <p class="muted">
                    Đây là kết quả chấm mô phỏng dựa trên đầu ra bạn nhập,
                    không phải kết quả thực thi mã Java.
                </p>

                <a class="btn btn-primary" href="result.html">
                    Xem kết quả
                </a>

            </div>
        `;

        $("submitExam").disabled = true;

    });

}