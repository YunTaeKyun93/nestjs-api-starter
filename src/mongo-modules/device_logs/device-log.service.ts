import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DeviceLog, DeviceLogDocument } from './device-log.schema';
import { CreateDeviceLogDto } from './dto/create-device-log.dto';
import { UpdateDeviceLogDto } from './dto/update-device-log.dto';

@Injectable()
export class DeviceLogService {
  constructor(
    @InjectModel(DeviceLog.name)
    private readonly logModel: Model<DeviceLogDocument>,
  ) {}

  async create(dto: CreateDeviceLogDto) {
    const log = new this.logModel(dto);
    return log.save();
  }

  async findAll() {
    return this.logModel.find().sort({ timestamp: -1 }).limit(200).exec();
  }

  async findOne(id: string) {
    const log = await this.logModel.findById(id).exec();
    if (!log) throw new NotFoundException('Log not found');
    return log;
  }

  async update(id: string, dto: UpdateDeviceLogDto) {
    const updated = await this.logModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
    if (!updated) throw new NotFoundException('Log not found');
    return updated;
  }

  async remove(id: string) {
    return this.logModel.findByIdAndDelete(id).exec();
  }

  async findLatestByDevice(deviceId: string) {
    return this.logModel.findOne({ deviceId }).sort({ timestamp: -1 }).exec();
  }

  async countErrors(deviceId: string) {
    return this.logModel.countDocuments({ deviceId, isError: true }).exec();
  }
}
