import { Injectable, InternalServerErrorException } from '@nestjs/common';
import puppeteer, { Browser, Page } from 'puppeteer';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Record, RecordDocument } from './schemas/record.schema';

@Injectable()
export class WorldAthleticsService {
  constructor(
    @InjectModel(Record.name)
    private readonly recordModel: Model<RecordDocument>,
  ) {}

  async scrapeMen50mAsia(): Promise<Record[]> {
    const url =
      'https://worldathletics.org/records/all-time-toplists/sprints/50-metres/all/men/senior?regionType=area&region=asia&timing=electronic&page=1&bestResultsOnly=true&firstDay=1900-01-01&lastDay=2026-01-07&maxResultsByCountry=all&eventId=10230285&ageCategory=senior';

    let browser: Browser | null = null;

    try {
      browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
      });

      const page: Page = await browser.newPage();
      await page.goto(url, { waitUntil: 'networkidle2' });
      await page.waitForSelector('table tbody tr', { timeout: 15000 });

      const results = await page.evaluate((): Record[] => {
        const data: Record[] = [];
        const rows = document.querySelectorAll('table tbody tr');

        rows.forEach((row) => {
          const cells = row.querySelectorAll('td');
          if (cells.length < 8) return;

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
        await this.recordModel.updateOne(
          { athlete: item.athlete, date: item.date },
          { $set: item },
          { upsert: true },
        );
      }

      return results;
    } catch (error: unknown) {
      throw new InternalServerErrorException(
        `Scraping failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    } finally {
      if (browser) await browser.close();
    }
  }

  async getAllRecords() {
    return this.recordModel.find().exec();
  }
}
