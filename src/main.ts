import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { Logger } from '@nestjs/common';

const startTime = performance.now();

async function bootstrap() {
  const logger = new Logger('BootstrapBenchmark');

  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);

  const startupTime = (performance.now() - startTime).toFixed(2);

  const mem = process.memoryUsage();
  const toMb = (bytes: number) => (bytes / 1024 / 1024).toFixed(2);

  const rss = toMb(mem.rss);
  const heapUsed = toMb(mem.heapUsed);

  logger.log(`Startup time: ${startupTime} ms`);
  logger.log(`RAM (RSS): ${rss} MB`);
  logger.log(`Heap Used: ${heapUsed} MB`);
}

await bootstrap();
