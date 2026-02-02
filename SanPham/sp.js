let login = false;
let test = 0;
let max = 3;

while (test < max) {
  let user = prompt("Nhập tài khoản");
  let pass = prompt("Nhập mật khẩu");

  if (user === "admin" && pass === "12345") {
    alert("Đăng nhập thành công");
    login = true;
    break;
  } else {
    test++;
    if (user !== "admin") {
      alert("Sai Tài khoản");
    } else {
      alert("Sai Mật khẩu");
    }

    if (test === max) {
      alert("Tài khoản đã bị khóa");
    }
  }
}

if (login) {
  let exit = false;

  while (!exit) {
    let menu =
      "MENU QUẢN LÝ THƯ VIỆN\n1. Phân loại mã số sách\n2. Thiết kế sơ đồ kho\n3. Dự toán phí bảo trì\n4. Tìm mã số sách may mắn\n5. Thoát\nChọn chức năng (1-5):";

    let choice = parseInt(prompt(menu));

    switch (choice) {
      case 1:
        let sum = 0,
          even = 0,
          odd = 0,
          num;
        do {
          num = parseInt(prompt("Nhập mã số sách (Nhập 0 để dừng) "));

          if (isNaN(num)) {
            alert("Phai la so nguyen");
            continue;
          }

          if (num !== 0) {
            sum++;
            if (num % 2 === 0) {
              even++;
            } else {
              odd++;
            }
          }
        } while (num !== 0);
        console.log(
          `Tổng số sách:${sum}\nSách khoa học:${even}\nSách nghệ thuật:${odd}`,
        );
        break;

      case 2:
        let row = parseInt(prompt("Nhập số hàng"));
        let column = parseInt(prompt("Nhập số cột"));
        let shelf = "";

        if (isNaN(row) && isNaN(column)) {
          alert("Cột và hàng phải là số nguyên");
        } else {
          for (let index = 1; index <= row; index++) {
            for (let j = 1; j <= column; j++) {
              shelf += "[" + index + "-" + j + "]";
              if (index === j) {
                shelf += "(Kệ ưu tiên)";
              }
              shelf += "  ";
            }
            shelf += "\n";
          }
          console.log(shelf);
        }
        break;

      case 3:
        let book = parseInt(prompt("Nhập số lượng sách"));
        let maintenance = parseInt(prompt("Nhập phí bảo trì 1 cuốn"));
        let year = parseInt(prompt("Nhập số năm dự toán"));
        let board = "BẢNG DỰ TOÁN PHÍ BẢO TRÌ\n";

        if (isNaN(book) && isNaN(maintenance) && isNaN(year)) {
          alert("Số sách, bảo trì, năm phải là số nguyên");
        } else {
          for (let index = 1; index <= year; index++) {
            let totalCost = book * maintenance;
            board += `Năm ${index} : ${totalCost.toLocaleString()} đ\n`;
            maintenance *= 1.1;
          }
          console.log(board);
          break;
        }

      case 4:
        let number = parseInt(prompt("Nhập số bất kỳ để tìm mã may mắn"));
        let lucky = "";
        let count = 0;

        if (isNaN(number)) {
          alert("Phai la so nguyen");
        } else {
          for (let i = 1; i <= number; i++) {
            if (i % 3 === 0 && i % 5 !== 0) {
              lucky += i + " ";
              count++;
            }
          }
          console.log(`Các mã may mắn: ${lucky}\nTổng cộng: ${count} mã`);
        }
        break;

      case 5:
        alert("Hệ thống đang đăng xuất...");
        exit = true;
        break;

      default:
        alert("Lựa chọn không hợp lệ");
        break;
    }
  }
}
