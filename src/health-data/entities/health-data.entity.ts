import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
// health-data 는 기본데이터 구조를 공부하기 위해 작성합니다.
// CREATE TABLE health_table (
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     timestamp DATETIME,
//     heart_rate FLOAT,
//     blood_oxygen FLOAT,
//     body_temp FLOAT,
//     resp_rate FLOAT,
//     step_count INT,
//     activity VARCHAR(50),
//     accel_x FLOAT,
//     accel_y FLOAT,
//     accel_z FLOAT,
//     gyro_x FLOAT,
//     gyro_y FLOAT,
//     gyro_z FLOAT,
//     is_tampered TINYINT
// );

@Entity({ name: 'health_table' })
export class HealthData {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  timestamp: Date;

  @Column('float', { nullable: true })
  heart_rate: number;

  @Column('float', { nullable: true })
  blood_oxygen: number;

  @Column('float', { nullable: true })
  body_temp: number;

  @Column('float', { nullable: true })
  resp_rate: number;

  @Column('int', { nullable: true })
  step_count: number;

  @Column('varchar', { length: 50, nullable: true })
  activity: string;

  @Column('float', { nullable: true })
  accel_x: number;

  @Column('float', { nullable: true })
  accel_y: number;

  @Column('float', { nullable: true })
  accel_z: number;

  @Column('float', { nullable: true })
  gyro_x: number;

  @Column('float', { nullable: true })
  gyro_y: number;

  @Column('float', { nullable: true })
  gyro_z: number;

  @Column('tinyint', { default: 0 })
  is_tampered: number;
}
