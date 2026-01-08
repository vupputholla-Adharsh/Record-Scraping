import { WorldAthleticsService } from './world-athletics.service';
import { Record } from './schemas/record.schema';
export declare class WorldAthleticsController {
    private readonly service;
    constructor(service: WorldAthleticsService);
    getAsia50m(): Promise<Record[]>;
}
