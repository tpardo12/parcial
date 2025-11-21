import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EstudianteEntity } from './estudiante.entity';
import { Repository } from 'typeorm';
import {
  BusinessError,
  BusinessLogicException,
} from 'src/errors/bussines-errors';

@Injectable()
export class EstudianteService {
  constructor(
    @InjectRepository(EstudianteEntity)
    private readonly estudianteRepository: Repository<EstudianteEntity>,
  ) {}

  async findAll(): Promise<EstudianteEntity[]> {
    return await this.estudianteRepository.find({
      relations: ['proyectos'],
    });
  }
  async findOne(id: string): Promise<EstudianteEntity> {
    const estudiante = await this.estudianteRepository.findOne({
      where: { id },
      relations: ['proyectos'],
    });

    if (!estudiante)
      throw new BusinessLogicException(
        'The museum with the given id was not found',
        BusinessError.NOT_FOUND,
      );

    return estudiante;
  }

  async create(estudiante: EstudianteEntity): Promise<EstudianteEntity> {
    if (estudiante.promedio <= 3.2 || estudiante.semestre < 4) {
      throw new BusinessLogicException(
        'The student must have a GPA greater than 3.2 and be at least in semester 4',
        BusinessError.PRECONDITION_FAILED,
      );
    }
    return await this.estudianteRepository.save(estudiante);
  }

  async update(
    id: string,
    estudiante: EstudianteEntity,
  ): Promise<EstudianteEntity> {
    const persistedEstudiante = await this.estudianteRepository.findOne({
      where: { id },
    });

    if (!persistedEstudiante)
      throw new BusinessLogicException(
        'The museum with the given id was not found',
        BusinessError.NOT_FOUND,
      );

    return await this.estudianteRepository.save({
      ...persistedEstudiante,
      ...estudiante,
    });
  }

  async delete(id: string) {
    const estudiante = await this.estudianteRepository.findOne({
      where: { id },
    });

    if (!estudiante)
      throw new BusinessLogicException(
        'The museum with the given id was not found',
        BusinessError.NOT_FOUND,
      );

    for (const proyecto of estudiante.proyectos) {
      if (proyecto.estado == 0) {
        throw new BusinessLogicException(
          'El estudiante tiene proyectos activos',
          BusinessError.PRECONDITION_FAILED,
        );
      }
    }

    await this.estudianteRepository.remove(estudiante);
  }
}
