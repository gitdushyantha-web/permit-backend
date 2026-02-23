import { Body, Controller, Post, Get, Param, Put, Delete } from '@nestjs/common';
import { ProductLineDTO } from 'src/DTO/productline.dto';
import { ProductLine } from 'src/entities/ProductLine';
import { ProductlineService } from 'src/productline/service/productline/productline.service';

@Controller('productline')
export class ProductlineController {
    constructor(private productLineService: ProductlineService) {
    }

    @Post('add')
    async addProduct(@Body() productData: ProductLineDTO) {
        await this.productLineService.addProductLine(productData);
        return 0;
    }

    @Get('findAll')
    async getAll() {
        return await this.productLineService.getAll();
    }

    @Get('find/:id')
    async findProduct(@Param('id') id: string):Promise<ProductLine> {
        return await this.productLineService.findProductLine(id);
    }

    @Put('update/:id')
    async updateProductLine(@Param('id') id: string, @Body() updateData: ProductLineDTO) {
        return await this.productLineService.updateProductLine(id, updateData);
    }

    @Delete('delete/:id')
    async deleteProductLine(@Param('id') id: string) {
        await this.productLineService.deleteProductLine(id);
        return {message: 'product deleted successfully'}
    }
}
