import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // HTTPS options for development (self-signed certificate)
  const fs = require('fs');
  const path = require('path');
  
  let httpsOptions: any = undefined;
  try {
    const certPath = path.join(__dirname, '..', 'ssl', 'cert.pem');
    const keyPath = path.join(__dirname, '..', 'ssl', 'key.pem');
    
    if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
      httpsOptions = {
        key: fs.readFileSync(keyPath),
        cert: fs.readFileSync(certPath),
      };
    }
  } catch (error) {
    console.log('🔒 HTTPS certificates not found, falling back to HTTP');
  }

  const app = await NestFactory.create(AppModule, {
    httpsOptions,
  });
  
  const configService = app.get(ConfigService);
  
  // Enable CORS
  app.enableCors({
    origin: [
      configService.get('FRONTEND_URL'),
      'https://localhost:3000',
      'https://localhost:3001',
      'https://localhost:5173',
      'https://localhost:8080',
      'https://127.0.0.1:8080',
      'https://127.0.0.1:3001',
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:5173',
      'http://localhost:8080',
      'http://127.0.0.1:8080',
      'http://127.0.0.1:3001'
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  });
  
  // Enable global validation
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));
  
  const port = configService.get('PORT') || 3001;
  await app.listen(port);
  
  const protocol = httpsOptions ? 'https' : 'http';
  console.log(`🚀 Facebook Login Backend is running on: ${protocol}://localhost:${port}`);
  console.log(`📚 API Documentation: ${protocol}://localhost:${port}/auth`);
  
  if (protocol === 'http') {
    console.log('⚠️  Running in HTTP mode. For production, use HTTPS with valid certificates.');
    console.log('📝 To enable HTTPS, place cert.pem and key.pem in the ssl/ directory.');
  }
}
bootstrap();
