"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldAthleticsService = void 0;
const common_1 = require("@nestjs/common");
const puppeteer_1 = __importDefault(require("puppeteer"));
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const record_schema_1 = require("./schemas/record.schema");
let WorldAthleticsService = class WorldAthleticsService {
    recordModel;
    constructor(recordModel) {
        this.recordModel = recordModel;
    }
    async scrapeMen50mAsia() {
        const url = 'https://worldathletics.org/records/all-time-toplists/sprints/50-metres/all/men/senior?regionType=area&region=asia&timing=electronic&page=1&bestResultsOnly=true&firstDay=1900-01-01&lastDay=2026-01-07&maxResultsByCountry=all&eventId=10230285&ageCategory=senior';
        let browser = null;
        try {
            browser = await puppeteer_1.default.launch({
                headless: true,
                args: ['--no-sandbox', '--disable-setuid-sandbox'],
            });
            const page = await browser.newPage();
            await page.goto(url, { waitUntil: 'networkidle2' });
            await page.waitForSelector('table tbody tr', { timeout: 15000 });
            const results = await page.evaluate(() => {
                const data = [];
                const rows = document.querySelectorAll('table tbody tr');
                rows.forEach((row) => {
                    const cells = row.querySelectorAll('td');
                    if (cells.length < 8)
                        return;
                    data.push({
                        rank: cells[0].innerText.trim(),
                        mark: cells[1].innerText.trim(),
                        wind: cells[2].innerText.trim(),
                        athlete: cells[3].innerText.trim(),
                        dob: cells[4].innerText.trim(),
                        country: cells[5].innerText.trim(),
                        date: cells[6].innerText.trim(),
                        venue: cells[7].innerText.trim(),
                    });
                });
                return data;
            });
            for (const item of results) {
                await this.recordModel.updateOne({ athlete: item.athlete, date: item.date }, { $set: item }, { upsert: true });
            }
            return results;
        }
        catch (error) {
            throw new common_1.InternalServerErrorException(`Scraping failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
        finally {
            if (browser)
                await browser.close();
        }
    }
    async getAllRecords() {
        return this.recordModel.find().exec();
    }
};
exports.WorldAthleticsService = WorldAthleticsService;
exports.WorldAthleticsService = WorldAthleticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(record_schema_1.Record.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], WorldAthleticsService);
//# sourceMappingURL=world-athletics.service.js.map