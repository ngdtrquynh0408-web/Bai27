document.addEventListener("DOMContentLoaded", function () {

    const chapters = window.JAVA_CHAPTERS || [];

    // Hiển thị danh sách chương lý thuyết
    const chapterList = document.getElementById("chapterList");

    if (chapterList) {

        chapterList.innerHTML = chapters.map(function (chapter) {

            return `
                <article class="chapter-card">

                    <h2>${chapter.title}</h2>

                    <p>${chapter.desc}</p>

                    <details>
                        <summary>Xem nội dung bài giảng</summary>

                        <div class="lesson-body">

                            ${chapter.lessons.map(function (lesson) {
                                return `
                                    <h3>${lesson[0]}</h3>
                                    <p>${lesson[1]}</p>
                                `;
                            }).join("")}

                            <h3>Bài tập gợi ý</h3>
                            <p>
                                Ôn tập khái niệm, viết chương trình minh họa
                                và giải thích kết quả chạy.
                            </p>

                        </div>
                    </details>

                </article>
            `;

        }).join("");
    }


    // Hiển thị danh sách bài tập
    const list = document.getElementById("practiceList");

    if (list) {

        const exercises = JSON.parse(
            localStorage.getItem("javaHubExercises") || "null"
        ) || window.DEFAULT_EXERCISES;

        const filter = document.getElementById("levelFilter");

        function render() {

            const value = filter.value;

            const selected = exercises.filter(function (exercise) {
                return value === "all" || exercise.level === value;
            });

            list.innerHTML = selected.map(function (exercise) {

                return `
                    <article class="exercise-card">

                        <span class="tag">${exercise.level}</span>

                        <h3>${exercise.title}</h3>

                        <p>${exercise.statement}</p>

                        <small>
                            ${exercise.chapter} ·
                            ${exercise.tests.length} bộ test
                        </small>

                    </article>
                `;

            }).join("") || "<p>Chưa có bài tập ở mức độ này.</p>";
        }

        filter.addEventListener("change", render);

        render();
    }

});