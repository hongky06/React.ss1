let index = parseFloat(prompt("Mời bạn nhập số nguyên"))
// praseInt : chuyển đổi từ một chuỗi string thành dạng số InT
// đặc điểm praseInt đọc chuỗi từ trái qua phải , khi gặp dấu . thì không hợp lệ trong số nguyên
// khi kí tự đầu tiên mà không hợp lệ sẽ trả về NaLL


// -------------------------------------------------------------------------------------------------------------------------------

// parseFloat : chuyển từ một chuối string thành dạng số thực Float
//         parseFloat("3.14");       // 3.14
// parseFloat("  -123.45");  // -123.45
// parseFloat("10.5abc");    // 10.5 (dừng khi gặp 'a')
// parseFloat("abc123");     // NaN
// parseFloat("12");         // 12 (vẫn là số thực)
// parseFloat("3.14e2");     // 314 (khoa học: 3.14 * 10^2)
console.log(index);


switch (true) {
    case Number.isNaN(index):
        console.log("khong hop le");
        break;
    case !Number.isInteger(index):
        // có thể để check có phải là số không 
        console.log("khong phai so nguyen");
        break;
    case index % 2 === 0:
        console.log("số chẵn");
        break;


    default:
        console.log("số chẵn");
}