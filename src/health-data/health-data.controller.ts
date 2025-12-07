import { Controller, Get } from '@nestjs/common';
import { HealthDataService } from './health-data.service';

@Controller('health-data')
export class HealthDataController {
  constructor(private readonly service: HealthDataService) {}

  @Get('latest')
  getLatest() {
    return this.service.findLatest();
  }

  @Get()
  getAll() {
    return this.service.findAll();
  }
}
