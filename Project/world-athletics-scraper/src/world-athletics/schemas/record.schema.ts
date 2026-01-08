import { Schema, Document } from 'mongoose';

export type RecordDocument = Record & Document;

export class Record {
  rank: string;
  mark: string;
  wind: string;
  athlete: string;
  dob: string;
  country: string;
  date: string;
  venue: string;
}

export const RecordSchema = new Schema<Record>({
  rank: String,
  mark: String,
  wind: String,
  athlete: String,
  dob: String,
  country: String,
  date: String,
  venue: String,
});
