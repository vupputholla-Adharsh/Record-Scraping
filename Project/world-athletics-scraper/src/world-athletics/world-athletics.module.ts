import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WorldAthleticsService } from './world-athletics.service';
import { WorldAthleticsController } from './world-athletics.controller';
import { Record, RecordSchema } from './schemas/record.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Record.name, schema: RecordSchema }]), // ✅ important
  ],
  controllers: [WorldAthleticsController],
  providers: [WorldAthleticsService],
})
export class WorldAthleticsModule {}
