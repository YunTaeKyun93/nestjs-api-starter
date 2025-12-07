import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DeviceLog, DeviceLogSchema } from './device-log.schema';
import { DeviceLogService } from './device-log.service';
import { DeviceLogController } from './device-log.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: DeviceLog.name, schema: DeviceLogSchema },
    ]),
  ],
  controllers: [DeviceLogController],
  providers: [DeviceLogService],
})
export class DeviceLogModule {}
