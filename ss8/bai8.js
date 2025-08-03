function insertArray(arr1, arr2, index) {
    if (index < 0, index > arr1.length) {
        console.log("vi tri khong hop le");
        return;
    }


    let mangdaxep = [
        ...arr1.slice(0, index), arr2, arr1.slice(index)
        // arr1.slice(0, index)	Cắt từ đầu đến trước vị trí chèn
        // ...	Spread operator → bóc tách từng phần tử ra
        // arr2	Mảng bạn muốn chèn
        // arr1.slice(index)	Cắt phần còn lại sau vị trí chèn
    ];


    console.log(mangdaxep);
    return mangdaxep;

}



insertArray([1, 2, 3, 7, 8], [4, 5, 6], 3);
