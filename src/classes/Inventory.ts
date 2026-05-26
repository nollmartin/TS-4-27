import { Product } from './Product';
import { IInventory } from '../interfaces/IInventory';

export class Inventory implements IInventory {
    private products: Product[] = [];

    public addProduct(product: Product): void {
        this.products.push(product);
    }

    public removeProduct(id: string): boolean {
        const index = this.products.findIndex(p => p.getId() === id);
        if (index !== -1) {
            this.products.splice(index, 1);
            return true;
        }
        return false;
    }

    public findProductById(id: string): Product | undefined {
        return this.products.find(p => p.getId() === id);
    }

    public findProductsByName(name: string): Product[] {
        return this.products.filter(p =>
            p.getName().toLowerCase().includes(name.toLowerCase())
        );
    }

    public listAllProducts(): Product[] {
        return [...this.products];
    }
}
