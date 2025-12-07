import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { DeviceLogService } from './device-log.service';
import { CreateDeviceLogDto } from './dto/create-device-log.dto';
import { UpdateDeviceLogDto } from './dto/update-device-log.dto';

@ApiTags('Device Logs')
@Controller('device-logs')
export class DeviceLogController {
  constructor(private readonly service: DeviceLogService) {}

  @Post()
  create(@Body() dto: CreateDeviceLogDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDeviceLogDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Get('latest/:deviceId')
  findLatest(@Param('deviceId') deviceId: string) {
    return this.service.findLatestByDevice(deviceId);
  }

  @Get('errors/count/:deviceId')
  countErrors(@Param('deviceId') deviceId: string) {
    return this.service.countErrors(deviceId);
  }
}
