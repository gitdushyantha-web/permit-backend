import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductLineDTO } from 'src/DTO/productline.dto';
import { ProductLine } from 'src/entities/ProductLine';
import { Repository } from 'typeorm';

@Injectable()
export class ProductlineService {
    constructor(@InjectRepository(ProductLine) private productLineRepository: Repository<ProductLine>) {

    }

    async addProductLine(newProductLine: ProductLineDTO) {
        const {title, description, price} = newProductLine;
        const id = Math.floor(Math.random() * Date.now()).toString(16);
        const productLine = this.productLineRepository.create({id, title, description, price});
        return await this.productLineRepository.save(productLine);
    }

    async getAll() {
        return await this.productLineRepository.find();
    }

    async findProductLine(id: string) {
        const productLine = await this.productLineRepository.findOne({where: {id}});
        if(!productLine) {
            throw new NotFoundException('Product not found');
        }
        return productLine;
    }

    async updateProductLine(id: string, updateProductLineData: ProductLineDTO) {
        const productLine = await this.productLineRepository.findOne({where: {id}});
        if(!productLine) {
            throw new NotFoundException('Product not found');
        }
        return await this.productLineRepository.update(productLine, updateProductLineData);
    }

    async deleteProductLine(id: string) {
        const productLine = await this.productLineRepository.findOne({where: {id}});
        if(!productLine) {
            throw new NotFoundException('Product not found');
        }
        return await this.productLineRepository.remove(productLine);
    }
}
