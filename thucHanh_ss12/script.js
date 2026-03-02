let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" },
];

function sapXepSinhVienNu(arr) {
  let nu = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].gender === "Nữ") {
      nu.push(arr[i]);
    }
  }

  for (let i = 0; i < nu.length; i++) {
    for (let j = i + 1; j < nu.length; j++) {
      if (nu[i].score < nu[j].score) {
        let temp = nu[i];
        nu[i] = nu[j];
        nu[j] = temp;
      }
    }
  }

  return nu;
}

function danhSachSinhVienDat(arr) {
  let dat = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].score >= 5.0) {
      dat.push(arr[i].name);
    }
  }
  return dat;
}

function diemTrungBinhNam(arr) {
  let tongDiem = 0;
  let soSinhVien = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i].gender === "Nam") {
      tongDiem += arr[i].score;
      soSinhVien++;
    }
  }

  let tb = tongDiem / soSinhVien;
  return Number(tb.toFixed(1));
}

console.log(sapXepSinhVienNu(students));
console.log(danhSachSinhVienDat(students));
console.log(diemTrungBinhNam(students));
