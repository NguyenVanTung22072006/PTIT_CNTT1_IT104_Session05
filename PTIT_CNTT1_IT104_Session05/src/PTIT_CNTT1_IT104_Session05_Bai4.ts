class Vehicle1 {
    public name: string;
    protected year: number;
    private company: string;
    public readonly id: string;

    constructor(name: string, year: number, company: string, id: string) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }

    public printInfo2(): void {
        console.log(`Tên: ${this.name}, Năm: ${this.year}, Công ty: ${this.company}, ID: ${this.id}`);
    }
}

const vehicle = new Vehicle1("Xe hơi", 2020, "Toyota", "V001");
vehicle.printInfo2();
