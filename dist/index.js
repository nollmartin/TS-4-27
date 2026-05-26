"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Product_1 = require("./classes/Product");
const Inventory_1 = require("./classes/Inventory");
const Order_1 = require("./classes/Order");
const User_1 = require("./classes/User");
const inventory = new Inventory_1.Inventory();
inventory.addProduct(new Product_1.Product("1", "Dűne istencsászára", 3500, "Frank Herbert sorozatának következő része"));
inventory.addProduct(new Product_1.Product("2", "Dűne eretnekei", 8000, "Frank Herbert sorozatának következő része"));
const user = new User_1.User("1", "Noll Martin", "martin@noll.hu");
const order = user.placeOrder(["1", "2"], inventory);
if (order) {
    console.log(`Azonosító: ${order.getOrderId()}`);
    console.log(`Fizetendő: ${order.calculateTotal()} Ft`);
    console.log(`Státusz: ${order.getStatus()}`);
    order.updateStatus(Order_1.OrderStatus.Processing);
    console.log(`Módosított állapot: ${order.getStatus()}`);
}
// Termékek listázása
console.log("Minden termék:");
inventory.listAllProducts().forEach(p => {
    console.log(`${p.getId()}: ${p.getName()} - ${p.getPrice()} Ft`);
});
