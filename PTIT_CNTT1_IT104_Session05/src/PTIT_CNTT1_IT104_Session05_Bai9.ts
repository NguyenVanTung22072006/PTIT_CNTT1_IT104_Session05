class Book4 {
    private id: number;
    private title: string;
    private author: string;
    private year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    getId(): number {
        return this.id;
    }
    getTitle(): string {
        return this.title;
    }
    getAuthor(): string {
        return this.author;
    }
    getYear(): number {
        return this.year;
    }
    setTitle(title: string): void {
        this.title = title;
    }
    setAuthor(author: string): void {
        this.author = author;
    }

    setYear(year: number): void {
        this.year = year;
    }
}

class Library3 {
    private books: Book4[] = [];
    addBook(book4: Book4): void {
        this.books.push(book4);
    }
    deleteBookById(id: number): boolean {
        const index = this.books.findIndex(b => b.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            console.log(`Đã xóa sách có ID = ${id}`);
            return true;
        }
        console.log(`Không tìm thấy sách có ID = ${id}`);
        return false;
    }
    updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): boolean {
        const book4 = this.books.find(b => b.getId() === id);
        if (book4) {
            book4.setTitle(newTitle);
            book4.setAuthor(newAuthor);
            book4.setYear(newYear);
            console.log(`Đã cập nhật thông tin sách có ID = ${id}`);
            return true;
        }
        console.log(`Không tìm thấy sách có ID = ${id}`);
        return false;
    }
    printBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện trống.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(b =>
            console.log(`ID: ${b.getId()}, Title: ${b.getTitle()}, Author: ${b.getAuthor()}, Year: ${b.getYear()}`)
        );
    }
}
const library3 = new Library3();
library3.addBook(new Book4(1, "Doraemon", "Fujiko F. Fujio", 1970));
library3.addBook(new Book4(2, "Sherlock Holmes", "Arthur Conan Doyle", 1892));
library3.printBooks();
console.log("\nXóa sách ID 1 ");
library3.deleteBookById(1);
library3.printBooks();
console.log("\nCập nhật sách ID 2 ");
library3.updateBookById(2, "Sherlock Holmes - Tập 2", "A. C. Doyle", 1902);
library3.printBooks();
