class Book3 {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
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
}

class Library2 {
    private books: Book3[] = [];
    addBook(book3: Book3): void {
        this.books.push(book3);
    }
    findBooksByTitle(keyword: string): Book3[] {
        const result = this.books.filter(b =>
            b.getTitle().toLowerCase().includes(keyword.toLowerCase())
        );
        if (result.length > 0) {
            console.log(`Kết quả tìm kiếm cho từ khóa "${keyword}":`);
            result.forEach(b =>
                console.log(`ID: ${b.getId()}, Title: ${b.getTitle()}, Author: ${b.getAuthor()}`)
            );
        } else {
            console.log(`Không tìm thấy sách nào với từ khóa "${keyword}".`);
        }
        return result;
    }
}
const library2 = new Library2();
library2.addBook(new Book3(1, "Doraemon", "Fujiko F. Fujio"));
library2.addBook(new Book3(2, "Sherlock Holmes", "Arthur Conan Doyle"));
library2.addBook(new Book3(3, "Holmes và Bí ẩn", "A. C. Doyle"));
library2.findBooksByTitle("holmes");
