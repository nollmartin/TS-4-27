import { Product } from './classes/Product';
import { Inventory } from './classes/Inventory';
import { Order, OrderStatus } from './classes/Order';
import { User } from './classes/User';

const inventory = new Inventory();
inventory.addProduct(new Product("1", "Dűne istencsászára", 3500, "Frank Herbert sorozatának következő része"));
inventory.addProduct(new Product("2", "Dűne eretnekei", 8000, "Frank Herbert sorozatának következő része"));
const user = new User("1", "Noll Martin", "martin@noll.hu");
const order = user.placeOrder(["1", "2"], inventory);

if (order) {
    console.log(`Azonosító: ${order.getOrderId()}`);
    console.log(`Fizetendő: ${order.calculateTotal()} Ft`);
    console.log(`Státusz: ${order.getStatus()}`);
    order.updateStatus(OrderStatus.Processing);
    console.log(`Módosított állapot: ${order.getStatus()}`);
}

// Termékek listázása
console.log("Minden termék:");
inventory.listAllProducts().forEach(p => {
    console.log(`${p.getId()}: ${p.getName()} - ${p.getPrice()} Ft`);
});
