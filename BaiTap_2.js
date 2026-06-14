const user = [
    {id: 1, role: 'admin', active: true},
    {id: 2, role: 'user', active: false},
    {id: 3, role: 'admin', active: true}
]

// Không thể chỉ dùng map và điều kiện if để trả về một mảng sạch chỉ chứa role là admin và active là True được
// Vì đối vơi smap nó sẽ trả về đúng số lượng phần tử của mảng ban đầu nếu các giá trị không thỏa mãn nó sẽ trả về undefined [ 1, undefined, 3 ]
// Để xử lí việc này ta nên dùng filter trước khi thực hiện map 

const adminIds = user.filter(user => user.role === 'admin' && user.active === true).map(user => user.id)
console.log(adminIds)
