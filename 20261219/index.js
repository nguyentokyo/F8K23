//Bài 1: Tạo và thao tác với object
// Tạo object student gồm: name, age, skills (mảng 3 kỹ năng) và address (object con có city).
const student = {
    name: "Cuong",
    age: 30,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Chiba"
    }
};
// Sau đó:
//
// In ra name và city.
console.log(student.name);
console.log(student.address.city);
// Thêm thuộc tính email.
student.email = "nguyencaocuong@gmail.com";
// Tăng age thêm 1.
student.age += 1;
// Xóa thuộc tính skills.
delete student.skills;
// In toàn bộ object ra để kiểm tra.
console.log(student);

//Bài 2: Duyệt object
// Cho object điểm:
//
const scores = {
  math: 8,
  physics: 6.5,
  chemistry: 9,
  english: 5,
};
// Dùng for...in in ra từng môn theo dạng math: 8.
for (const key in scores) {
    console.log(`${key}: ${scores[key]}`);
}
// Tính điểm trung bình (gợi ý: Object.values).
const values = Object.values(scores);
const avg = values.reduce((acc, s) => acc + s, 0) / values.length;
console.log("Điểm TB:", avg); // 7.125

// Viết hàm bestSubject(scores) trả về tên môn có điểm cao nhất.
// bestSubject(scores); // "chemistry"
function bestSubject(scores) {
    const keys = Object.keys(scores);
    let best = keys[0];
    for (let i = 1; i < keys.length; i++) {
        if (scores[keys[i]] > scores[best]) best = keys[i];
    }
    return best;
}

console.log('bestSubject: ', bestSubject(scores));

//Bài 3: Mảng các object
// Cho danh sách sinh viên:
//
const students = [
  { name: "An", score: 8 },
  { name: "Bình", score: 5.5 },
  { name: "Chi", score: 9 },
  { name: "Dũng", score: 4 },
];
// Viết các hàm:
//
// printAll(students): in mỗi sinh viên một dòng, ví dụ An - 8 điểm.
function printAll(students) {
    for (const s of students) {
        console.log(`${s.name} - ${s.score} điểm`);
    }
}
printAll(students);

// getPassed(students): trả về mảng sinh viên có score >= 5.
function getPassed(students) {
    const result = [];
    for (const s of students) {
        if (s.score >= 5) result.push(s);
    }
    return result;
}
console.log(getPassed(students));
// findByName(students, name): trả về sinh viên có tên tương ứng, không tìm thấy thì trả về null.
function findByName(students, name) {
    for (const s of students) {
        if (s.name === name) return s;
    }
    return null;
}
console.log(findByName(students, "An"));  // { name: "Chi", score: 9
