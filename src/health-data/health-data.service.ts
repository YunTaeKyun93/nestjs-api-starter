import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HealthData } from './entities/health-data.entity';

@Injectable()
export class HealthDataService {
  constructor(
    @InjectRepository(HealthData)
    private readonly repo: Repository<HealthData>,
  ) {}

  findLatest() {
    return this.repo.findOne({
      order: { timestamp: 'DESC' },
    });
  }

  findAll() {
    return this.repo.find();
  }
}
