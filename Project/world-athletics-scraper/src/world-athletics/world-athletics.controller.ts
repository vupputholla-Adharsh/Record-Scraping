import { Controller, Get } from '@nestjs/common';
import { WorldAthleticsService } from './world-athletics.service';
import { Record } from './schemas/record.schema';

@Controller('world-athletics')
export class WorldAthleticsController {
  constructor(private readonly service: WorldAthleticsService) {}

  @Get('men-50m-asia')
  async getAsia50m(): Promise<Record[]> {
    return this.service.scrapeMen50mAsia();
  }
}
