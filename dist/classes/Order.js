"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = exports.OrderStatus = void 0;
var OrderStatus;
(function (OrderStatus) {
    OrderStatus["New"] = "\u00DAj";
    OrderStatus["Processing"] = "Feldogoz\u00E1s alatt";
    OrderStatus["Delivered"] = "Kisz\u00E1ll\u00EDtva";
})(OrderStatus || (exports.OrderStatus = OrderStatus = {}));
class Order {
    constructor(orderId, products) {
        this.orderId = orderId;
        this.products = products;
        this.status = OrderStatus.New;
    }
    updateStatus(status) {
        this.status = status;
    }
    getStatus() {
        return this.status;
    }
    getOrderId() {
        return this.orderId;
    }
    getProducts() {
        return [...this.products];
    }
    calculateTotal() {
        return this.products.reduce((sum, product) => sum + product.getPrice(), 0);
    }
}
exports.Order = Order;
