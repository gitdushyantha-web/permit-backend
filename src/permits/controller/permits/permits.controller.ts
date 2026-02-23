import { Body, Controller, Post, Get, Param, Patch, Query } from '@nestjs/common';
import { PermitsDTO } from 'src/DTO/permits.dto';
import { Permit } from 'src/entities/Permit';
import { Status } from 'src/entities/Status.enum';
import { PermitsService } from 'src/permits/service/permits/permits.service';

@Controller('permits')
export class PermitsController {
    constructor(private permitService: PermitsService) {

    }

    @Post('add')
    async addPermite(@Body() permitDto: PermitsDTO) {
        return await this.permitService.addPermit(permitDto);
    }

    @Get('find/:id')
    async findPermit(@Param('id') id: string):Promise<Permit> {
        return await this.permitService.findPermit(id);
    }

    @Get('findByStatus')
    async findByStatus(@Query('status') status: String) {
        if(status === "SUBMITTED" ) {
            return await this.permitService.findByStatus(Status.SUBMITTED);
        } else if(status === "UNDER_REVIEW") {
            return await this.permitService.findByStatus(Status.UNDER_REVIEW);
        } else if(status === "APPROVED") {
            return await this.permitService.findByStatus(Status.APPROVED);
        } else if(status === "REJECTED") {
            return await this.permitService.findByStatus(Status.REJECTED);
        }
        return null;
    }

    @Patch('update/:id/:status')
    async updatePermit(@Param('id') id: string, @Param('status') status: Status) {
        return await this.permitService.updatePermit(id, status);
    }

    @Get('findAll')
    async getAll() {
        return await this.permitService.getAll();
    }

}
