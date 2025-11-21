import { Body, Controller, Param, Patch, Post } from '@nestjs/common';
import { CreateProyectoDto } from './dto/create-proyecto.dto';
import { ProyectoEntity } from './proyecto.entity';
import { ProyectoService } from './proyecto.service';

@Controller('proyectos')
export class ProyectoController {
  constructor(private readonly proyectoService: ProyectoService) {}

  @Post()
  create(@Body() proyecto: CreateProyectoDto): Promise<ProyectoEntity> {
    return this.proyectoService.create(proyecto as ProyectoEntity);
  }

  @Patch(':id/avanzar')
  avanzar(@Param('id') id: string): Promise<ProyectoEntity> {
    return this.proyectoService.avanzarProyecto(id);
  }
}
