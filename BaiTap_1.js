// for (var i=0; i<3; i++){
//     setTimeout(()=> console.log(i), 100)
// }

// - Nguyên nhân cốt lõi trong bài là khai báo biến i bằng var dẫn đến lỗi chỉ in ra 3 3 3
// - Do đặc điểm của var là chỉ tồn tại một biến i duy nhất trong toàn bộ vòng lặp
// - Để điều chỉnh lại code để chạy ra đúng 0, 1, 2 chỉ cần thay thế var thành let 

for (let i=0; i<3; i++){
    setTimeout(()=> console.log(i), 100)
}