import { Test, TestingModule } from '@nestjs/testing';
import { WorldAthleticsController } from './world-athletics.controller';

describe('WorldAthleticsController', () => {
  let controller: WorldAthleticsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WorldAthleticsController],
    }).compile();

    controller = module.get<WorldAthleticsController>(WorldAthleticsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
