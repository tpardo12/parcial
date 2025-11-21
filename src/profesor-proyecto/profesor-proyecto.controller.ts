import { Controller, Param, Post } from '@nestjs/common';
import { ProyectoEntity } from 'src/proyecto/proyecto.entity';
import { ProfesorProyectoService } from './profesor-proyecto.service';

@Controller('profesor-proyecto')
export class ProfesorProyectoController {
  constructor(
    private readonly profesorProyectoService: ProfesorProyectoService,
  ) {}

  @Post(':profesorId/proyectos/:proyectoId')
  asignarEvaluador(
    @Param('proyectoId') proyectoId: string,
    @Param('profesorId') profesorId: string,
  ): Promise<ProyectoEntity> {
    return this.profesorProyectoService.asignarEvaluador(
      proyectoId,
      profesorId,
    );
  }
}
