function count(...args) {
    let result = [];
    // result : tác dụng để lưu tổng 

    for (let item of args) {
        // kiểm tra các mảng 
        if (!Array.isArray(item)) {
            // kiểm tra item có phải là mảng hay không 
            // Trả về true nếu item là mảng.
            // Trả về false nếu item không phải là mảng.

            // ! để đảo ngược 
            result.push(null);
            // nếu không phải thì push Null vào trong mảng tinh tong
            continue;
        }

        let sum = item.reduce((acc, val) => acc + val, 0); 
        // acc : tổng tạm thời 
        // val : giá trị phần tử hiện thại troing mảng (item[i] )

        result.push(sum);
    }

    return result;
}


console.log(count([1, 2], [6, 7, 8], [12, 8]));      
console.log(count([1, 2], "abc", 123, [5, 5]));     
