import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProyectoEntity } from './proyecto.entity';
import { Repository } from 'typeorm';
import {
  BusinessError,
  BusinessLogicException,
} from 'src/errors/bussines-errors';
import { EstudianteEntity } from 'src/estudiante/estudiante.entity';

@Injectable()
export class ProyectoService {
  constructor(
    @InjectRepository(ProyectoEntity)
    private readonly proyectoRepository: Repository<ProyectoEntity>,

    @InjectRepository(EstudianteEntity)
    private readonly estudianteRepository: Repository<EstudianteEntity>,
  ) {}
  async create(proyecto: ProyectoEntity): Promise<ProyectoEntity> {
    if (proyecto.presupuesto > 0 || proyecto.titulo.length > 15) {
      throw new BusinessLogicException(
        'tatatatat',
        BusinessError.PRECONDITION_FAILED,
      );
    }

    return await this.proyectoRepository.save(proyecto);
  }

  async avanzarProyecto(proyectoid: string): Promise<ProyectoEntity> {
    const proyecto = await this.proyectoRepository.findOne({
      where: { id: proyectoid },
    });

    if (!proyecto)
      throw new BusinessLogicException(
        'The project with the given id was not found',
        BusinessError.NOT_FOUND,
      );

    const estadoActual = proyecto.estado ?? 0;

    if (estadoActual >= 4)
      throw new BusinessLogicException(
        'The project is already at its maximum state',
        BusinessError.PRECONDITION_FAILED,
      );

    proyecto.estado = estadoActual + 1;
    return await this.proyectoRepository.save(proyecto);
  }

  async findAllEstudiantes(proyectoid: string): Promise<EstudianteEntity> {
    const proyecto = await this.proyectoRepository.findOne({
      where: { id: proyectoid },
      relations: ['proyectos'],
    });

    if (!proyecto)
      throw new BusinessLogicException(
        'The project with the given id was not found',
        BusinessError.NOT_FOUND,
      );

    return proyecto.lider;
  }
}
