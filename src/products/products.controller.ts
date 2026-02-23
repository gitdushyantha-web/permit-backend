import { Body, Controller, Get, Param, Post, Put, Patch, Delete } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './product.model';

@Controller('products')
export class ProductsController {

    constructor(private productService: ProductsService) {

    }

    @Get()
    getProducts() {
        return this.productService.getProducts();
    }

    @Get(':id')
    getProduct(@Param('id') id: string) {
        return this.productService.getProduct(id);
    }

    @Post()
    addProducts(@Body('title') pTitle: string, 
                @Body('description') pDescription: string, 
                @Body('price') pPrice: number) {
        const returnId = this.productService.insertProduct(pTitle, pDescription, pPrice);
        return {id: returnId}
    }

    @Put(':id')
    updateProduct(@Param('id') id: string, @Body() productData: Product) {
        const updatedProduct = this.productService.updateProduct(id, productData);
        return updatedProduct;
    }

    @Patch(':id')
    partialUpdate(@Param('id') id: string, @Body() productData: Product) {
        const updatedProduct = this.productService.partialUpdate(id, productData);
        return updatedProduct;
    }

    @Delete(':id')
    removeProduct(@Param('id') id: string) {
        this.productService.removeProduct(id);
        return {message: 'product deleted successfully'}
    }

}
