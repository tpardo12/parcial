import { EstudianteEntity } from 'src/estudiante/estudiante.entity';
import { EvaluacionEntity } from 'src/evaluacion/evaluacion.entity';
import { ProfesorEntity } from 'src/profesor/profesor.entity';
import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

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

  @ManyToOne(() => EstudianteEntity, (estudiante) => estudiante.proyectos)
  lider: EstudianteEntity;

  @ManyToOne(() => ProfesorEntity, (profesor) => profesor.proyecto)
  profesor: ProfesorEntity;

  @OneToMany(() => EvaluacionEntity, (evaluaion) => evaluaion.proyecto)
  evualuacion: EvaluacionEntity[];
}
