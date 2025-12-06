import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity('students')
export class Student {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    first_name: string;

    @Column()
    last_name: string;

    @Column({nullable: true})
    student_id: string;
}
