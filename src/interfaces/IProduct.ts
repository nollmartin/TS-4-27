export interface IProduct {
    getId(): string;
    getName(): string;
    getPrice(): number;
    getDescription(): string | undefined;
}
