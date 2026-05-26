"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Inventory = void 0;
class Inventory {
    constructor() {
        this.products = [];
    }
    addProduct(product) {
        this.products.push(product);
    }
    removeProduct(id) {
        const index = this.products.findIndex(p => p.getId() === id);
        if (index !== -1) {
            this.products.splice(index, 1);
            return true;
        }
        return false;
    }
    findProductById(id) {
        return this.products.find(p => p.getId() === id);
    }
    findProductsByName(name) {
        return this.products.filter(p => p.getName().toLowerCase().includes(name.toLowerCase()));
    }
    listAllProducts() {
        return [...this.products];
    }
}
exports.Inventory = Inventory;
