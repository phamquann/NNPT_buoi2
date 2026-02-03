// Câu 1: Khai báo constructor function Product
let Product = function (id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
    
    // Method tính tổng giá trị (price × quantity)
    this.getTotalValue = function () {
        return this.price * this.quantity;
    }
    
    // Method lấy trạng thái sản phẩm
    this.getStatus = function () {
        return this.isAvailable ? "Đang bán" : "Ngừng bán";
    }
}

// Câu 2: Khởi tạo mảng products gồm ít nhất 6 sản phẩm, thuộc tối thiểu 2 danh mục khác nhau
let products = [];
products.push(new Product(1, "iPhone 15 Pro Max", 35000000, 10, "Electronics", true));
products.push(new Product(2, "MacBook Pro M3", 45000000, 5, "Electronics", true));
products.push(new Product(3, "AirPods Pro 2", 6500000, 0, "Accessories", true));
products.push(new Product(4, "Apple Watch Ultra 2", 22000000, 8, "Accessories", true));
products.push(new Product(5, "iPad Air", 18000000, 12, "Electronics", false));
products.push(new Product(6, "Magic Mouse", 2500000, 15, "Accessories", true));
products.push(new Product(7, "Samsung Galaxy S24", 28000000, 7, "Electronics", true));
products.push(new Product(8, "Leather Case", 1200000, 0, "Accessories", false));

console.log("=== DANH SÁCH SẢN PHẨM ===");
console.log(products);
console.log("\n");

// Câu 3: Tạo mảng mới chỉ chứa name, price của mỗi sản phẩm
let productNamePrice = products.map(
    (product) => ({
        name: product.name,
        price: product.price
    })
);

console.log("=== Câu 3: Mảng chỉ chứa name và price ===");
console.log(productNamePrice);
console.log("\n");

// Câu 4: Lọc ra các sản phẩm còn hàng trong kho (quantity > 0)
let productsInStock = products.filter(
    function (product) {
        return product.quantity > 0;
    }
);

console.log("=== Câu 4: Sản phẩm còn hàng trong kho ===");
console.log(productsInStock);
console.log("\n");

// Câu 5: Kiểm tra xem có ít nhất một sản phẩm có giá trên 30,000,000 hay không
let hasExpensiveProduct = products.some(
    function (product) {
        return product.price > 30000000;
    }
);

console.log("=== Câu 5: Có sản phẩm giá trên 30,000,000? ===");
console.log(hasExpensiveProduct);
console.log("\n");

// Câu 6: Kiểm tra xem tất cả các sản phẩm thuộc danh mục "Accessories" có đang được bán hay không
let allAccessoriesAvailable = products
    .filter(function (product) {
        return product.category === "Accessories";
    })
    .every(function (product) {
        return product.isAvailable === true;
    });

console.log("=== Câu 6: Tất cả Accessories có đang bán không? ===");
console.log(allAccessoriesAvailable);
console.log("\n");

// Câu 7: Tính tổng giá trị kho hàng (price × quantity)
let totalInventoryValue = products.reduce(
    function (sum, product) {
        return sum += product.getTotalValue();
    }, 0
);

console.log("=== Câu 7: Tổng giá trị kho hàng ===");
console.log(`${totalInventoryValue.toLocaleString('vi-VN')} VNĐ`);
console.log("\n");

// Câu 8: Dùng for...of để duyệt mảng products và in ra: Tên sản phẩm - Danh mục - Trạng thái
console.log("=== Câu 8: Duyệt mảng bằng for...of ===");
for (const product of products) {
    console.log(`${product.name} - ${product.category} - ${product.getStatus()}`);
}
console.log("\n");

// Câu 9: Dùng for...in để in ra tên thuộc tính và giá trị tương ứng
console.log("=== Câu 9: Dùng for...in để in thuộc tính ===");
console.log("Thông tin sản phẩm đầu tiên:");
for (const key in products[0]) {
    console.log(`  Tên thuộc tính: ${key}`);
    console.log(`  Giá trị tương ứng: ${products[0][key]}`);
    console.log("  ---");
}
console.log("\n");

// Câu 10: Lấy danh sách tên các sản phẩm đang bán và còn hàng
let availableProductsInStock = products
    .filter(function (product) {
        return product.isAvailable === true && product.quantity > 0;
    })
    .map(function (product) {
        return product.name;
    });

console.log("=== Câu 10: Sản phẩm đang bán và còn hàng ===");
console.log(availableProductsInStock);
