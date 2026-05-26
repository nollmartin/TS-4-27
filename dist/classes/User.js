"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const Order_1 = require("./Order");
class User {
    constructor(userId, name, email) {
        this.orders = [];
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    getUserId() {
        return this.userId;
    }
    getName() {
        return this.name;
    }
    getEmail() {
        return this.email;
    }
    placeOrder(productIds, inventory) {
        const products = [];
        for (const id of productIds) {
            const product = inventory.findProductById(id);
            if (!product) {
                console.log(`Nincs ilyen termék: ${id}`);
                return null;
            }
            products.push(product);
        }
        const orderId = `${Date.now()}-${this.userId}`;
        const order = new Order_1.Order(orderId, products);
        this.orders.push(order);
        return order;
    }
    getOrders() {
        return [...this.orders];
    }
}
exports.User = User;
