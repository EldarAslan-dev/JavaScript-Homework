const students = [
    { name: 'Aysel', score: 82 }, { name: 'Murad', score: 50 },
    { name: 'Leyla', score: 48 }, { name: 'Nihat', score: 60 }
];
function getStudentReport(students) {
    const passed = [], failed = [];
    let total = 0;
    for (const student of students) {
        if (student.score >= 50) passed.push(student.name);
        else failed.push(student.name);
        total += student.score;
    }
    return { passed, failed, average: students.length === 0 ? null : total / students.length };
}
console.log(getStudentReport(students));
console.log(getStudentReport([students[1]]));
console.log(getStudentReport([]));

const books = [
    { id: 1, title: 'Clean Code', available: true },
    { id: 2, title: 'The Pragmatic Programmer', available: false },
    { id: 3, title: 'Refactoring', available: true }
];
function borrowBook(books, id) {
    const book = books.find(book => book.id === id);
    if (!book) return 'Kitab tapılmadı';
    if (!book.available) return 'Kitab hazırda mövcud deyil';
    book.available = false;
    return 'Kitab götürüldü';
}
function returnBook(books, id) {
    const book = books.find(book => book.id === id);
    if (!book) return 'Kitab tapılmadı';
    if (book.available) return 'Kitab artıq kitabxanadadır';
    book.available = true;
    return 'Kitab qaytarıldı';
}
console.log(borrowBook(books, 1));
console.log(borrowBook(books, 1));
console.log(returnBook(books, 1));
console.log(borrowBook(books, 1));
console.log(books[0].available);
console.log(returnBook(books, 3));
console.log(borrowBook(books, 10));
console.log(returnBook(books, 10));

const products = [
    { id: 1, name: 'Gaming Mouse', price: 45, inStock: true },
    { id: 2, name: 'Wireless Mouse', price: 65, inStock: false },
    { id: 3, name: 'Gaming Keyboard', price: 95, inStock: true },
    { id: 4, name: 'Mousepad', price: 15, inStock: true }
];
function searchProducts(products, searchText, maxPrice) {
    const search = searchText.trim().toLowerCase();
    return products.filter(product => product.inStock && product.price <= maxPrice && product.name.toLowerCase().includes(search));
}
console.log(searchProducts(products, ' MOUSE ', 50));
console.log(searchProducts(products, 'gaming', 45));
console.log(searchProducts(products, '', 45));
console.log(searchProducts(products, 'wireless', 100));
