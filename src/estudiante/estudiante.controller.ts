import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { EstudianteEntity } from './estudiante.entity';
import { EstudianteService } from './estudiante.service';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';

@Controller('estudiantes')
export class EstudianteController {
  constructor(private readonly estudianteService: EstudianteService) {}

  @Get()
  findAll(): Promise<EstudianteEntity[]> {
    return this.estudianteService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<EstudianteEntity> {
    return this.estudianteService.findOne(id);
  }

  @Post()
  create(@Body() estudiante: CreateEstudianteDto): Promise<EstudianteEntity> {
    return this.estudianteService.create(estudiante as EstudianteEntity);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() estudiante: UpdateEstudianteDto,
  ): Promise<EstudianteEntity> {
    return this.estudianteService.update(id, estudiante as EstudianteEntity);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.estudianteService.delete(id);
  }
}
