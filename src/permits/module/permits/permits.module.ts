import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permit } from 'src/entities/Permit';
import { PermitsController } from 'src/permits/controller/permits/permits.controller';
import { PermitsService } from 'src/permits/service/permits/permits.service';

@Module({
    imports: [TypeOrmModule.forFeature([Permit])],
    controllers: [PermitsController],
    providers: [PermitsService]
})
export class PermitsModule {}
