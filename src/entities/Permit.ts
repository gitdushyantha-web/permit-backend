import { Entity, Column, PrimaryGeneratedColumn, Timestamp, CreateDateColumn,  UpdateDateColumn} from "typeorm";
import { Status } from "./Status.enum";

@Entity({name: 'Permit'})
export class Permit {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    citizenId: string;

    @Column()
    businessName: string;

    @Column()
    permitType: string;

    @CreateDateColumn({
     type: 'timestamptz',   
    })
    createdAt: Date;

    @UpdateDateColumn({
     type: 'timestamptz',
    })
    updatedAt: Date;

    @Column({
    type: 'enum',
    enum: Status,
    enumName: 'Status', // important for PostgreSQL
    default: Status.SUBMITTED,
     })
    status: Status;

}