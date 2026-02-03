
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}


let products = [
    new Product(1, "iPhone 15", 35000000, 5, "Phone", true),
    new Product(2, "Samsung S24", 30000000, 0, "Phone", true),
    new Product(3, "MacBook Pro", 52000000, 3, "Laptop", true),
    new Product(4, "AirPods Pro", 6500000, 10, "Accessories", true),
    new Product(5, "Sạc nhanh Anker", 1200000, 15, "Accessories", false),
    new Product(6, "iPad Air", 18000000, 7, "Tablet", true)
];

const output = document.getElementById("output");


let namePriceList = products.map(p => ({
    name: p.name,
    price: p.price
}));


let inStockProducts = products.filter(p => p.quantity > 0);


let hasExpensiveProduct = products.some(p => p.price > 30000000);


let accessoriesAvailable = products
    .filter(p => p.category === "Accessories")
    .every(p => p.isAvailable === true);


let totalInventoryValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
);


let forOfResult = "";
for (let p of products) {
    forOfResult += `${p.name} - ${p.category} - ${p.isAvailable}\n`;
}


let forInResult = "";
for (let key in products[0]) {
    forInResult += `${key}: ${products[0][key]}\n`;
}


let sellingAndInStock = products
    .filter(p => p.isAvailable && p.quantity > 0)
    .map(p => p.name);


output.textContent = `
Câu 3 - Name & Price:
${JSON.stringify(namePriceList, null, 2)}

Câu 4 - Còn hàng:
${inStockProducts.map(p => p.name).join(", ")}

Câu 5 - Có sản phẩm > 30tr:
${hasExpensiveProduct}

Câu 6 - Accessories đang bán:
${accessoriesAvailable}

Câu 7 - Tổng giá trị kho:
${totalInventoryValue.toLocaleString()} VND

Câu 8 - for...of:
${forOfResult}

Câu 9 - for...in (Product đầu tiên):
${forInResult}

Câu 10 - Đang bán & còn hàng:
${sellingAndInStock.join(", ")}
`;
