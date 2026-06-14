// function createOrderMessage(user, status = "pending", ... item){
//     log xử lí trả về chuỗi thông báo
// }

// Các trường hợp gọi hàm:
// console.log(createOrderMessage("Tuấn", undefined, "Laptop", "Chuột"));
// console.log(createOrderMessage("Lan", "completed"));
// console.log(createOrderMessage("Hải", null, "Bàn phím cơ"));


// Khi truyền vào "Hải", null, "Bàn phím cơ" thì tham số status sẽ nhận là null chứu không phải là pending
// Vì null là một giá trị hợp lệ trong JavaScript nên nó không kích hoạt default parameter, quan trọng là undefine là không truyền vào giá trị còn null là gán giá trị rỗng có chủ đích

function createOrderMessage(user, status = "pending", ... item){
    if (item.length > 0){
        return `Khách hàng ${user} có dơn hàng ${status} gồm các món: ${item.join(", ")}.`;
    }
    return `Khách hàng ${user} có đơn hàng ${status} nhưng giỏ hàng trống`
}

// Các trường hợp gọi hàm:
console.log(createOrderMessage("Tuấn", undefined, "Laptop", "Chuột"));
console.log(createOrderMessage("Lan", "completed"));
console.log(createOrderMessage("Hải", null, "Bàn phím cơ"));