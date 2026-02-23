import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PermitsDTO } from 'src/DTO/permits.dto';
import { PermitUpdatDTO } from 'src/DTO/PermitUpdate.dto';
import { Permit } from 'src/entities/Permit';
import { Status } from 'src/entities/Status.enum';
import { Repository } from 'typeorm';

@Injectable()
export class PermitsService {
    constructor(@InjectRepository(Permit) private permitRepository: Repository<Permit>) {

    }

    async addPermit(newPermit: PermitsDTO) {
        const {citizenId, businessName, permitType} = newPermit;
        const permitRecord = this.permitRepository.create({citizenId, businessName, permitType});
        return await this.permitRepository.save(permitRecord);
    }

    async findPermit(id: string) {
        const permit = await this.permitRepository.findOne({where: {id}});
        if(!permit) {
            throw new NotFoundException('Permit not found');
        }
        return permit;
    }

    async updatePermit(id: string, status: Status) {
        const permit = await this.permitRepository.findOne({where: {id}});
        if(!permit) {
            throw new NotFoundException('Permit not found');
        } 

        if(permit.status === Status.SUBMITTED && status === Status.UNDER_REVIEW) {
            const permitUpdatDTO = new PermitUpdatDTO(id, status); 
            await this.permitRepository.update(permit, permitUpdatDTO);
            console.log('Event changed from SUBMITTED to UNDER_REVIEW');
        } else if(permit.status === Status.UNDER_REVIEW && status === Status.APPROVED) {
            const permitUpdatDTO = new PermitUpdatDTO(id, status); 
            await this.permitRepository.update(permit, permitUpdatDTO);
            console.log('Event changed from UNDER_REVIEW to APPROVED');
        } else if(permit.status === Status.UNDER_REVIEW && status === Status.REJECTED) {
            const permitUpdatDTO = new PermitUpdatDTO(id, status); 
            await this.permitRepository.update(permit, permitUpdatDTO);
            console.log('Event changed from UNDER_REVIEW to REJECTED');
        }

        return await this.permitRepository.findOne({where: {id}});
        
    }

    async findByStatus(status: Status) {
        return await this.permitRepository.find({where: { status }});
    }

    async getAll() {
        return await this.permitRepository.find();
    }

}
