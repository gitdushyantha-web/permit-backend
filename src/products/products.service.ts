import { Injectable, NotFoundException } from '@nestjs/common';
import { Product } from './product.model';

@Injectable()
export class ProductsService {
    private product: Product[] = [];
    private dbconstant: string = "default"; //default or postgres

    insertProduct(title: string, description: string, price: number) {
        const id = Math.floor(Math.random() * Date.now()).toString(16);
        const newProduct = new Product(id, title, description, price);
        this.product.push(newProduct);
        return id;
    }

    getProducts() {
        return [...this.product]
    }

    getProduct(prodId: string) {
        const product = this.product.find((prod) => prod.id === prodId );

        if(!product) {
            throw new NotFoundException();
        }

        return { ...product};
    }

    updateProduct(id: string,
         productData: {
            title?: string;
            description?: string;
            price?: number;
         }
    ) {
        const [product, index] = this.findProduct(id);
        const updateProduct = {
            ...product,
            ...productData
        }

        this.product[index] = updateProduct;
        return updateProduct;
    }

    private findProduct(id: string): [Product, number] {
        const productIndex = this.product.findIndex((prod) => prod.id === id);
        if(productIndex === -1) {
            throw new NotFoundException('product not found');

        }
        return [this.product[productIndex], productIndex];
    }

    partialUpdate(id: string, 
        productData: {
            title?: string,
            description?: string,
            price?: number
        }
    ) {
        const [product, index] = this.findProduct(id);
        const updatedProduct = {
            ...product,
            ...productData
        };
        this.product[index] = updatedProduct;
        return updatedProduct;
    }

    removeProduct(id: string) {
        const [product, index] = this.findProduct(id);
        if(index === -1) {
            throw new NotFoundException('product not found');

        }

        this.product.splice(index, 1);
    }
}
