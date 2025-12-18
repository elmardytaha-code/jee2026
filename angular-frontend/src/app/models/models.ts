export interface Customer {
    id: number;
    name: string;
    email: string;
}

export interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

export interface ProductItem {
    id: number;
    productId: number;
    product?: Product;
    price: number;
    quantity: number;
}

export interface Bill {
    id: number;
    billingDate: Date;
    customerId: number;
    customer?: Customer;
    productItems?: ProductItem[];
}
