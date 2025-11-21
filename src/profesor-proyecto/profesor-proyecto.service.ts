import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  BusinessError,
  BusinessLogicException,
} from 'src/errors/bussines-errors';
import { ProfesorEntity } from 'src/profesor/profesor.entity';
import { ProyectoEntity } from 'src/proyecto/proyecto.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProfesorProyectoService {
  constructor(
    @InjectRepository(ProfesorEntity)
    private readonly profesorRepository: Repository<ProfesorEntity>,

    @InjectRepository(ProyectoEntity)
    private readonly proyectoRepository: Repository<ProyectoEntity>,
  ) {}

  async asignarEvaluador(
    proyectoid: string,
    profesoid: string,
  ): Promise<ProyectoEntity> {
    const profesor = await this.profesorRepository.findOne({
      where: { id: profesoid },
      relations: ['proyecto'],
    });
    if (!profesor) {
      throw new BusinessLogicException(
        'The profesor with the given id was not found',
        BusinessError.NOT_FOUND,
      );
    }

    const proyecto = await this.proyectoRepository.findOne({
      where: { id: proyectoid },
    });
    if (!proyecto) {
      throw new BusinessLogicException(
        'The profesor with the given id was not found',
        BusinessError.NOT_FOUND,
      );
    }

    const activeEvaluations =
      profesor.proyecto?.filter((proyecto) => proyecto.estado)?.length || 0;

    if (activeEvaluations >= 3)
      throw new BusinessLogicException(
        'The professor already has 3 active evaluations',
        BusinessError.PRECONDITION_FAILED,
      );

    proyecto.profesor = profesor;
    return await this.proyectoRepository.save(proyecto);
  }
}
