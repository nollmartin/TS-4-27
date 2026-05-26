import { Product } from './Product';
import { Inventory } from './Inventory';
import { Order } from './Order';

export class User {
    private userId: string;
    private name: string;
    private email: string;
    private orders: Order[] = [];

    constructor(userId: string, name: string, email: string) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }

    public getUserId(): string {
        return this.userId;
    }

    public getName(): string {
        return this.name;
    }

    public getEmail(): string {
        return this.email;
    }

    public placeOrder(productIds: string[], inventory: Inventory): Order | null {
        const products: Product[] = [];

        for (const id of productIds) {
            const product = inventory.findProductById(id);
            if (!product) {
                console.log(`Nincs ilyen termék: ${id}`);
                return null;
            }
            products.push(product);
        }

        const orderId = `${Date.now()}-${this.userId}`;
        const order = new Order(orderId, products);
        this.orders.push(order);

        return order;
    }

    public getOrders(): Order[] {
        return [...this.orders];
    }
}
