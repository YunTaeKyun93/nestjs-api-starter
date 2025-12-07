import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

// ExceptionFilter → NestJS에서 에러를 가로채는 기능을 가진 인터페이스.
// @Catch() → 어떤 에러를 잡을지 지정. 빈값이면 모든 에러를 잡음.
// ArgumentsHost → 요청/응답 객체에 접근할 수 있는 NestJS용 도구.
// HttpException → NestJS 내부에서 던지는 기본 HTTP 에러 타입.
// HttpStatus → 400, 404, 500 같은 HTTP 상태 코드 enum.

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    // 기본값 (예기치 않은 에러의 fallback)
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    // Nest가 던지는 HttpException 처리
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();

      if (typeof res === 'string') {
        message = res;
      } else if (typeof res === 'object' && res !== null) {
        const obj = res as Record<string, any>;
        message = obj.message || message;
      }
    }

    return response.status(status).json({
      success: false,
      error: {
        code: status,
        message,
      },
      timestamp: new Date().toISOString(),
    });
  }
}
