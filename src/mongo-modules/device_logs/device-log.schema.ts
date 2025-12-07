import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type DeviceLogDocument = HydratedDocument<DeviceLog>;

@Schema({ collection: 'device_logs', timestamps: true })
export class DeviceLog {
  @Prop({ required: true })
  deviceId: string;

  @Prop({ required: true })
  timestamp: Date;

  @Prop({ type: Object })
  payload: Record<string, any>;

  @Prop({ default: false })
  isError: boolean;
}

export const DeviceLogSchema = SchemaFactory.createForClass(DeviceLog);
