// 1. Khai báo hai biến bằng const
const a = 5;
const arr = [1, 2, 3];

// 2. Thử thay đổi giá trị của số nguyên
try {
    a = 10; //Lỗi vì không thể gán lại giá trị cho biến const
} catch (error) {
    console.error("Lỗi khi gán lại a:", error.message);
}

// 3. Thử thay đổi nội dung mảng
arr.push(4); // Không lỗi
console.log("Mảng sau khi push:", arr); // [1, 2, 3, 4]
