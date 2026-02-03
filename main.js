
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

const products = [
    new Product(1, "iPhone 15", 25000000, 10, "Phone", true),
    new Product(2, "Samsung S23", 22000000, 0, "Phone", true),
    new Product(3, "MacBook Air", 30000000, 5, "Laptop", true),
    new Product(4, "Dell XPS", 28000000, 2, "Laptop", false),
    new Product(5, "AirPods", 5000000, 20, "Accessories", true),
    new Product(6, "Apple Watch", 12000000, 0, "Accessories", false),
];



const namePriceList = products.map(p => ({
    name: p.name,
    price: p.price
}));


const inStockProductNames = products
    .filter(p => p.quantity > 0)
    .map(p => p.name);

console.log("Câu 4 - Tên sản phẩm còn hàng:", inStockProductNames);


const hasExpensiveProduct = products.some(p => p.price > 30000000);
console.log("Câu 5 - Có sản phẩm > 30 triệu?", hasExpensiveProduct);


const accessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);
console.log("Câu 6 - Tất cả Accessories đang bán?", accessoriesAvailable);

const totalValue = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
console.log("Câu 7 - Tổng giá trị kho:", totalValue);


console.log("Câu 8:");
for (const p of products) {
    console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Đang bán" : "Ngừng bán"}`);
}

console.log("Câu 9:");
for (const key in products[0]) {
    console.log(key, "=", products[0][key]);
}


const sellingInStockNames = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);

console.log("Câu 10 - Sản phẩm đang bán và còn hàng:", sellingInStockNames);
