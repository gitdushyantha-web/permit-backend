import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductLine } from 'src/entities/ProductLine';
import { ProductlineController } from 'src/productline/controller/productline/productline.controller';
import { ProductlineService } from 'src/productline/service/productline/productline.service';

@Module({
    imports: [TypeOrmModule.forFeature([ProductLine])],
    controllers: [ProductlineController],
    providers: [ProductlineService]
})
export class ProductlineModule {}
