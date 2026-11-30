import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from '../infrastructure/prisma/prisma.module.js';

@Module({
   imports: [
      ConfigModule.forRoot({
         isGlobal: true,
      }),
      PrismaModule
   ],
   controllers: [AppController],
   providers: [AppService],
})
export class AppModule {}
