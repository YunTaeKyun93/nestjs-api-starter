import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsObject,
  IsString,
} from 'class-validator';

export class CreateDeviceLogDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  deviceId: string;

  @ApiProperty()
  @IsDateString()
  timestamp: string;

  @ApiProperty({ type: Object })
  @IsObject()
  payload: Record<string, any>;

  @ApiProperty({ default: false })
  @IsBoolean()
  isError: boolean;
}
