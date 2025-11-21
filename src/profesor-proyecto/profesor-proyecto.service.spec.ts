import { Test, TestingModule } from '@nestjs/testing';
import { ProfesorProyectoService } from './profesor-proyecto.service';

describe('ProfesorProyectoService', () => {
  let service: ProfesorProyectoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProfesorProyectoService],
    }).compile();

    service = module.get<ProfesorProyectoService>(ProfesorProyectoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
