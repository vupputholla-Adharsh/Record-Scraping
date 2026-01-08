import { Model } from 'mongoose';
import { Record, RecordDocument } from './schemas/record.schema';
export declare class WorldAthleticsService {
    private readonly recordModel;
    constructor(recordModel: Model<RecordDocument>);
    scrapeMen50mAsia(): Promise<Record[]>;
    getAllRecords(): Promise<(import("mongoose").Document<unknown, {}, RecordDocument, {}, import("mongoose").DefaultSchemaOptions> & Record & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, globalThis.Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
}
