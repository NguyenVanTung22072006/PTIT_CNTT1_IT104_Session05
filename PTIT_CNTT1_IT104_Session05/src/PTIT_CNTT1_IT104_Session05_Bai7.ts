class Book2 {
    private id: number;
    title: string;
    author: string;
    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId(): number {
        return this.id;
    }
    setId(id: number): void {
        this.id = id;
    }
}
class Library1 {
    private books: Book2[] = [];
    addBook(book: Book2): void {
        this.books.push(book);
    }
    updateBookById(id: number, newTitle: string, newAuthor: string): boolean {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.title = newTitle;
            book.author = newAuthor;
            return true;
        }
        return false;
    }
    printBooks(): void {
        this.books.forEach(b => {
            console.log(`ID: ${b.getId()}, Title: ${b.title}, Author: ${b.author}`);
        });
    }
}
const library1 = new Library1();
library1.addBook(new Book2(1, "Doraemon", "Fujiko F. Fujio"));
library1.addBook(new Book2(2, "Sherlock Holmes", "Arthur Conan Doyle"));
console.log("Trước khi sửa:");
library1.printBooks();
library1.updateBookById(2, "Sherlock Holmes - Tập 2", "A. C. Doyle");
console.log("\nSau khi sửa:");
library1.printBooks();