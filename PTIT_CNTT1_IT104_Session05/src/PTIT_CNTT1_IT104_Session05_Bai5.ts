class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    getWidth(): number {
        return this.width;
    }
    setWidth(width: number): void {
        if (width > 0) {
            this.width = width;
        }
    }
    getHeight(): number {
        return this.height;
    }
    setHeight(height: number): void {
        if (height > 0) {
            this.height = height;
        }
    }

    getArea(): number {
        return this.width * this.height;
    }
    getPerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

const rect = new Rectangle(5, 10);
console.log(`Chiều rộng: ${rect.getWidth()}`);
console.log(`Chiều cao: ${rect.getHeight()}`);
console.log(`Diện tích: ${rect.getArea()}`);
console.log(`Chu vi: ${rect.getPerimeter()}`);

rect.setWidth(7);
rect.setHeight(12);
console.log(`Chiều rộng: ${rect.getWidth()}`);
console.log(`Chiều cao: ${rect.getHeight()}`);
console.log(`Diện tích: ${rect.getArea()}`);
console.log(`Chu vi: ${rect.getPerimeter()}`);
