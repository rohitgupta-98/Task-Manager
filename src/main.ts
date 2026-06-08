import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global prefix for all routes → /api/tasks, /api/auth
  app.setGlobalPrefix('api');

  // Global validation pipe — validates all DTOs automatically
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // strips fields not in DTO
      forbidNonWhitelisted: true, // throws error if extra fields sent
      transform: true,           // auto-converts types (string → number etc)
    }),
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`\n🚀 Task Manager API is running on: http://localhost:${port}/api`);
  console.log(`\n📋 Available routes:`);
  console.log(`   POST   /api/auth/signup`);
  console.log(`   POST   /api/auth/signin`);
  console.log(`   GET    /api/tasks          (JWT required)`);
  console.log(`   POST   /api/tasks          (JWT required)`);
  console.log(`   GET    /api/tasks/:id      (JWT required)`);
  console.log(`   PATCH  /api/tasks/:id      (JWT required)`);
  console.log(`   DELETE /api/tasks/:id      (JWT required)\n`);
}

bootstrap();
