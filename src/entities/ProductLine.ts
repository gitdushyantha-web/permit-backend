import { Column, Entity, PrimaryColumn } from "typeorm";


@Entity({name: 'BookTable'})
export class ProductLine {
    @PrimaryColumn()
    id: string;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column()
    price: number;
}