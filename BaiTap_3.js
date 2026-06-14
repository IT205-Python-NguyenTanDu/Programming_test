const state = { user: 'Admin', privileges: ['read', 'write'] }
// Spread Operator khi sao chép object chỉ tạo ra shallow copy không phải deep copy
// Các primitive values (string, number, boolean) được sao chép hoàn toàn độc lập
// Các object/array lồng nhau chỉ được sao chép tham chiếu (reference), không phải giá trị thực sự 

const newState = {
    ...state,
    privileges: [...state.privileges, 'delete']  // spread mảng + thêm phần tử mới
};

console.log(newState)
