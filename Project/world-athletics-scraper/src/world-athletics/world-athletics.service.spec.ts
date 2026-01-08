import { Test, TestingModule } from '@nestjs/testing';
import { WorldAthleticsService } from './world-athletics.service';

describe('WorldAthleticsService', () => {
  let service: WorldAthleticsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WorldAthleticsService],
    }).compile();

    service = module.get<WorldAthleticsService>(WorldAthleticsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
