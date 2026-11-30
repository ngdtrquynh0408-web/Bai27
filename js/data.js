// Dữ liệu các chương lý thuyết Java
window.JAVA_CHAPTERS = [
    {
        title: "Chương 1. Tổng quan về Java",
        desc: "Làm quen với ngôn ngữ Java, JDK, JRE và JVM.",
        lessons: [
            [
                "1.1. Giới thiệu Java",
                "Java là ngôn ngữ lập trình hướng đối tượng, đa nền tảng. Mã nguồn Java được biên dịch thành bytecode và thực thi trên Java Virtual Machine."
            ],
            [
                "1.2. JDK, JRE và JVM",
                "JDK là bộ công cụ phát triển Java. JRE cung cấp môi trường chạy chương trình. JVM thực thi bytecode."
            ],
            [
                "1.3. Cấu trúc chương trình",
                "Một chương trình Java cơ bản có lớp class và phương thức main là điểm bắt đầu thực thi."
            ]
        ]
    },

    {
        title: "Chương 2. Biến, kiểu dữ liệu và toán tử",
        desc: "Khai báo biến, kiểu dữ liệu, nhập xuất và biểu thức.",
        lessons: [
            [
                "2.1. Biến và kiểu dữ liệu",
                "Các kiểu dữ liệu nguyên thủy thường dùng gồm int, long, float, double, char và boolean."
            ],
            [
                "2.2. Toán tử",
                "Java hỗ trợ toán tử số học, so sánh và logic."
            ],
            [
                "2.3. Nhập xuất dữ liệu",
                "Có thể sử dụng Scanner để đọc dữ liệu từ bàn phím và System.out.println để in kết quả."
            ]
        ]
    },

    {
        title: "Chương 3. Câu lệnh điều kiện và vòng lặp",
        desc: "Sử dụng if, switch, for, while và do-while.",
        lessons: [
            [
                "3.1. Câu lệnh if - else",
                "Dùng if để kiểm tra điều kiện đúng hoặc sai và lựa chọn khối lệnh tương ứng."
            ],
            [
                "3.2. Câu lệnh switch",
                "switch phù hợp khi cần lựa chọn một nhánh dựa trên giá trị của biểu thức."
            ],
            [
                "3.3. Vòng lặp",
                "for thường dùng khi biết số lần lặp. while kiểm tra điều kiện trước mỗi vòng. do-while thực hiện ít nhất một lần."
            ]
        ]
    },

    {
        title: "Chương 4. Mảng, chuỗi và phương thức",
        desc: "Tổ chức dữ liệu bằng mảng, xử lý String và phương thức.",
        lessons: [
            [
                "4.1. Mảng một chiều",
                "Mảng lưu nhiều phần tử cùng kiểu dữ liệu. Chỉ số bắt đầu từ 0 và kết thúc ở length - 1."
            ],
            [
                "4.2. Xử lý chuỗi",
                "String có các phương thức như length(), charAt(), substring(), equals() và toLowerCase()."
            ],
            [
                "4.3. Phương thức",
                "Phương thức giúp chia chương trình thành các phần nhỏ, có thể nhận tham số và trả về kết quả."
            ]
        ]
    },

    {
        title: "Chương 5. Lập trình hướng đối tượng",
        desc: "Tìm hiểu class, object, constructor, đóng gói và kế thừa.",
        lessons: [
            [
                "5.1. Class và Object",
                "Class là khuôn mẫu mô tả thuộc tính và hành vi. Object là thể hiện cụ thể của class."
            ],
            [
                "5.2. Đóng gói và constructor",
                "Đóng gói bảo vệ dữ liệu thông qua phạm vi truy cập. Constructor khởi tạo trạng thái ban đầu của đối tượng."
            ],
            [
                "5.3. Kế thừa và đa hình",
                "Kế thừa cho phép lớp con sử dụng và mở rộng thành phần của lớp cha. Đa hình cho phép cùng lời gọi nhưng hành vi có thể khác nhau."
            ]
        ]
    }
];


// Các bài tập mẫu
window.DEFAULT_EXERCISES = [
    {
        id: "sample1",
        title: "Tính tổng hai số nguyên",
        chapter: "Chương 2",
        level: "Dễ",
        statement: "Nhập hai số nguyên a và b. In ra tổng a + b.",
        tests: [
            { input: "2 3", output: "5" },
            { input: "10 5", output: "15" },
            { input: "-2 7", output: "5" },
            { input: "0 0", output: "0" },
            { input: "100 200", output: "300" }
        ]
    },

    {
        id: "sample2",
        title: "Kiểm tra số chẵn lẻ",
        chapter: "Chương 3",
        level: "Dễ",
        statement: "Nhập số nguyên n. In ra Chan nếu n là số chẵn, ngược lại in Le.",
        tests: [
            { input: "4", output: "Chan" },
            { input: "7", output: "Le" },
            { input: "0", output: "Chan" },
            { input: "-3", output: "Le" },
            { input: "100", output: "Chan" }
        ]
    },

    {
        id: "sample3",
        title: "Tính tổng từ 1 đến n",
        chapter: "Chương 3",
        level: "Trung bình",
        statement: "Nhập số nguyên dương n. Tính và in tổng 1 + 2 + ... + n.",
        tests: [
            { input: "5", output: "15" },
            { input: "1", output: "1" },
            { input: "10", output: "55" },
            { input: "20", output: "210" },
            { input: "100", output: "5050" }
        ]
    },

    {
        id: "sample4",
        title: "Tìm phần tử lớn nhất trong mảng",
        chapter: "Chương 4",
        level: "Khá",
        statement: "Cho n và n số nguyên. Tìm và in phần tử lớn nhất.",
        tests: [
            { input: "5 1 8 3 4 2", output: "8" },
            { input: "3 -1 -5 -2", output: "-1" },
            { input: "4 7 7 7 7", output: "7" },
            { input: "1 99", output: "99" },
            { input: "6 2 9 1 10 4 3", output: "10" }
        ]
    },

    {
        id: "sample5",
        title: "Đếm ký tự trong chuỗi",
        chapter: "Chương 4",
        level: "Khó",
        statement: "Nhập một dòng văn bản. In ra số ký tự của chuỗi.",
        tests: [
            { input: "Java", output: "4" },
            { input: "Hello", output: "5" },
            { input: "Xin chao", output: "8" },
            { input: "A", output: "1" },
            { input: "Lap trinh", output: "9" }
        ]
    }
];