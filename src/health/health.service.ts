import { Injectable } from '@nestjs/common';

@Injectable()
export class HealthService {
  ping() {
    return {
      status: 'OK  👌!!',
      timestamp: new Date().toISOString(),
    };
  }
}
