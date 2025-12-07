import { Module } from '@nestjs/common';
import { HealthDataController } from './health-data.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthData } from './entities/health-data.entity';
import { HealthDataService } from './health-data.service';

@Module({
  imports: [TypeOrmModule.forFeature([HealthData])],
  controllers: [HealthDataController],
  providers: [HealthDataService],
})
export class HealthDataModule {}
