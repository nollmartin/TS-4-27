import { Product } from '../classes/Product';

export interface IInventory {
    addProduct(product: Product): void;
    removeProduct(id: string): boolean;
    findProductById(id: string): Product | undefined;
    findProductsByName(name: string): Product[];
    listAllProducts(): Product[];
}
