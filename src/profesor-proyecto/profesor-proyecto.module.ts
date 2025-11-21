import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfesorEntity } from 'src/profesor/profesor.entity';
import { ProyectoEntity } from 'src/proyecto/proyecto.entity';
import { ProfesorProyectoController } from './profesor-proyecto.controller';
import { ProfesorProyectoService } from './profesor-proyecto.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProfesorEntity, ProyectoEntity])],
  providers: [ProfesorProyectoService],
  controllers: [ProfesorProyectoController],
})
export class ProfesorProyectoModule {}
