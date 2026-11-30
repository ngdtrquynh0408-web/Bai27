// Lấy kết quả mới nhất
const result = JSON.parse(
    localStorage.getItem("javaHubLastResult") || "null"
);

const box = document.getElementById("resultPage");

if (!result) {

    box.innerHTML = `
        <p>
            Chưa có kết quả được lưu.
            Hãy đăng nhập và hoàn thành bài kiểm tra.
        </p>
    `;

} else {

    box.innerHTML = `

        <h2>${result.name}</h2>

        <p>Mã số sinh viên: ${result.studentId}</p>

        <h1>${result.score}/${result.maxScore}</h1>

        <p>
            ${result.title} · ${result.date}
        </p>

        <h3>Chi tiết điểm</h3>

        ${result.details.map(function (item) {

            return `
                <div class="data-row">

                    <div>
                        <strong>${item.title}</strong>
                        <small>
                            ${item.correct}/${item.total} test đúng
                        </small>
                    </div>

                    <strong>
                        ${item.points}/${item.max}
                    </strong>

                </div>
            `;

        }).join("")}

        <a href="student.html" class="btn btn-primary">
            Quay về trang học viên
        </a>

    `;

}