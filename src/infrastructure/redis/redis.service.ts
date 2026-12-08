import { Injectable, Logger, type OnModuleDestroy, type OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';

@Injectable()
export class RedisService extends Redis implements OnModuleInit, OnModuleDestroy {
   private readonly logger = new Logger(RedisService.name);

   public constructor(private readonly configService: ConfigService) {
      super({
         username: configService.getOrThrow<string>('REDIS_USER'),
         password: configService.getOrThrow<string>('REDIS_PASSWORD'),
         host: configService.getOrThrow<string>('REDIS_HOST'),
         port: configService.getOrThrow<number>('REDIS_PORT'),
         maxRetriesPerRequest: 5,
         enableOfflineQueue: true,
      });
   }

   public async onModuleInit() {
      const start = Date.now();

      this.logger.log('💾 Инициализация Redis соединения');

      this.on('connect', () => {
         this.logger.log('🔄 Redis подключается');
      });

      this.on('ready', () => {
         const ms = Date.now() - start;
         this.logger.log(`✅ Redis подключен за (time=${ms}ms)`);
      });

      this.on('error', error => {
         this.logger.error(`❌ Ошибка Redis`, {
            error: error.message ?? error,
         });
      });

      this.on('close', () => {
         this.logger.log('Redis соединение закрыто');
      });

      this.on('reconnecting', () => {
         this.logger.log('Redis переподключение');
      });
   }

   public async onModuleDestroy() {
      this.logger.log('Закрытие Redis соединения');

      try {
         await this.quit();

         this.logger.log('Redis соединение закрыто');
      } catch (error) {
         this.logger.error(`Ошибка при закрытии Redis соединения`, error);
      }
   }
}
