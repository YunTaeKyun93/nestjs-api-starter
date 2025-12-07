import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('API Starter')
    .setDescription(
      '재사용을 우선으로 둔 NestJs API 템플릿입니다. mongo와 mysql 둘 다 대응하는게 목표입니다.',
    )
    .setVersion('1.0.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📑 Swagger docs: http://localhost:${port}/api`);
}
bootstrap();

// 아직 문서보면서 작성해서 주석으로 사용방식을 작성하면서 하겠습니다. 이후 업데이트 할듯
//  whitelist: true,          DTO에 없는 속성은 자동 제거
//   forbidNonWhitelisted: true, DTO에 없는 값 들어오면 에러
//   transform: true,          string → number 같은 타입
