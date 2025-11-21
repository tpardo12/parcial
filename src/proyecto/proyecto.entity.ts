import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ProyectoEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  titulo: string;

  @Column()
  area: string;

  @Column()
  presupuesto: number;

  @Column()
  notafinal: number;

  @Column()
  estado: number;

  @Column()
  fechainicio: string;

  @Column()
  fechafin: string;
}
