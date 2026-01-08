"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecordSchema = exports.Record = void 0;
const mongoose_1 = require("mongoose");
class Record {
    rank;
    mark;
    wind;
    athlete;
    dob;
    country;
    date;
    venue;
}
exports.Record = Record;
exports.RecordSchema = new mongoose_1.Schema({
    rank: String,
    mark: String,
    wind: String,
    athlete: String,
    dob: String,
    country: String,
    date: String,
    venue: String,
});
//# sourceMappingURL=record.schema.js.map