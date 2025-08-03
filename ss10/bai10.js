// Hàm nhóm các chuỗi có cùng ký tự (anagram)
function groupAnagrams(words) {
    let map = {}; // Tạo đối tượng để lưu nhóm từ

    for (let word of words) {
        // B1: Sắp xếp các ký tự trong từ (dùng làm "chìa khóa nhóm")
        let sorted = word.split('').sort().join('');
        if (!map[sorted]) {
            map[sorted] = [];
        }

        // B3: Thêm từ gốc vào nhóm phù hợp
        map[sorted].push(word);
    }
        
    // B4: Trả về danh sách các nhóm anagram dưới dạng mảng
    return Object.values(map);
}

// ----------- Ví dụ sử dụng ------------

let input = ["eat", "tea", "tan", "ate", "nat", "bat"];

let output = groupAnagrams(input);

console.log(output);

