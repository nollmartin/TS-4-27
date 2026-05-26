import { Product } from './Product';

export enum OrderStatus {
    New = "Új",
    Processing = "Feldogozás alatt",
    Delivered = "Kiszállítva"
}

export class Order {
    private orderId: string;
    private products: Product[];
    private status: OrderStatus;

    constructor(orderId: string, products: Product[]) {
        this.orderId = orderId;
        this.products = products;
        this.status = OrderStatus.New;
    }

    public updateStatus(status: OrderStatus): void {
        this.status = status;
    }

    public getStatus(): OrderStatus {
        return this.status;
    }

    public getOrderId(): string {
        return this.orderId;
    }

    public getProducts(): Product[] {
        return [...this.products];
    }

    public calculateTotal(): number {
        return this.products.reduce((sum, product) => sum + product.getPrice(), 0);
    }
}
