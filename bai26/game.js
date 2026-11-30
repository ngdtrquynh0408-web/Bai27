
let score = 0;
let timeLeft = 30;
let timer;
let moveTimer;
let isPlaying = false;

let level = 1;
let levelScore = 0;

// Mốc điểm của mỗi level
let levelGoal = 6;

// Tốc độ di chuyển của mục tiêu
let speeds = [1500, 900, 450];

// Lấy các phần tử HTML
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const levelDisplay = document.getElementById("level");

const target = document.getElementById("target");
const arena = document.getElementById("arena");

const startBtn = document.getElementById("startBtn");
const colorBtn = document.getElementById("colorBtn");
const playerBtn = document.getElementById("playerBtn");

const duration = document.getElementById("duration");
const playerInfo = document.getElementById("playerInfo");
const levelInfo = document.getElementById("levelInfo");
const result = document.getElementById("result");
const topPlayers = document.getElementById("topPlayers");


// Gắn sự kiện cho các nút
startBtn.addEventListener("click", startGame);
colorBtn.addEventListener("click", changeColor);
playerBtn.addEventListener("click", showPlayer);
target.addEventListener("click", hitTarget);


// Di chuyển mục tiêu ngẫu nhiên
function moveTarget() {

    let maxLeft = arena.clientWidth - target.offsetWidth;
    let maxTop = arena.clientHeight - target.offsetHeight;

    let randomLeft = Math.random() * maxLeft;
    let randomTop = Math.random() * maxTop;

    target.style.left = randomLeft + "px";
    target.style.top = randomTop + "px";

    target.style.display = "block";
}


// Bắt đầu trò chơi
function startGame() {

    score = 0;
    level = 1;
    levelScore = 0;

    timeLeft = Number(duration.value);

    isPlaying = true;

    scoreDisplay.textContent = score;
    levelDisplay.textContent = level;
    timeDisplay.textContent = timeLeft;

    result.textContent = "";

    startBtn.disabled = true;
    duration.disabled = true;

    levelInfo.textContent = "Level 1 - Tốc độ chậm";

    moveTarget();

    // Mục tiêu tự đổi vị trí theo tốc độ Level
    startMoving();

    // Đếm ngược thời gian
    timer = setInterval(function() {

        timeLeft--;

        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }

    }, 1000);
}


// Bắt đầu tự động di chuyển mục tiêu
function startMoving() {

    clearInterval(moveTimer);

    moveTimer = setInterval(function() {

        if (isPlaying) {
            moveTarget();
        }

    }, speeds[level - 1]);
}


// Click trúng mục tiêu
function hitTarget() {

    if (!isPlaying) {
        return;
    }

    score++;
    levelScore++;

    scoreDisplay.textContent = score;

    // Kiểm tra điều kiện lên Level
    if (levelScore > levelGoal * 2 / 3 && level < 3) {

        level++;

        levelScore = 0;

        levelDisplay.textContent = level;

        if (level == 2) {
            levelInfo.textContent =
                "Level 2 - Tốc độ trung bình";
        }

        if (level == 3) {
            levelInfo.textContent =
                "Level 3 - Tốc độ nhanh";
        }

        // Cập nhật tốc độ theo Level mới
        startMoving();
    }

    // Di chuyển mục tiêu ngay sau khi click
    moveTarget();
}


// Đổi màu nền ngẫu nhiên
function changeColor() {

    let colors = [
        "#dbeafe",
        "#fce7f3",
        "#dcfce7",
        "#fef3c7",
        "#ede9fe",
        "#cffafe"
    ];

    let randomIndex = Math.floor(Math.random() * colors.length);

    arena.style.backgroundColor = colors[randomIndex];
}


// Hiển thị thông tin người chơi
function showPlayer() {

    playerInfo.textContent =
        "Người chơi: MSSV_CUA_BAN";
}


// Kết thúc trò chơi
function endGame() {

    clearInterval(timer);
    clearInterval(moveTimer);

    isPlaying = false;

    target.style.display = "none";

    startBtn.disabled = false;
    duration.disabled = false;

    result.textContent =
        "Kết thúc! Tổng điểm: " + score;

    savePlayer();
    showTopPlayers();
}


// Lưu thông tin người chơi
function savePlayer() {

    let name = "MSSV_CUA_BAN";

    let players = JSON.parse(
        localStorage.getItem("topPlayers")
    ) || [];

    players.push({
        name: name,
        score: score
    });

    // Sắp xếp điểm từ cao xuống thấp
    players.sort(function(a, b) {
        return b.score - a.score;
    });

    // Chỉ lấy 5 người điểm cao nhất
    players = players.slice(0, 5);

    localStorage.setItem(
        "topPlayers",
        JSON.stringify(players)
    );
}


// Hiển thị bảng Top 5
function showTopPlayers() {

    let players = JSON.parse(
        localStorage.getItem("topPlayers")
    ) || [];

    topPlayers.innerHTML = "";

    for (let i = 0; i < players.length; i++) {

        let row = document.createElement("tr");

        row.innerHTML =
            "<td>" + (i + 1) + "</td>" +
            "<td>" + players[i].name + "</td>" +
            "<td>" + players[i].score + "</td>";

        topPlayers.appendChild(row);
    }
}


// Hiển thị Top 5 khi mở trang
showTopPlayers();
