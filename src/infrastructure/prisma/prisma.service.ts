import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/generated/client.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
   private readonly logger = new Logger(PrismaService.name);

   public constructor(configService: ConfigService) {
      const adapter = new PrismaPg(configService.getOrThrow<string>('POSTGRES_URI'));

      super({ adapter });
   }

   public async onModuleInit() {
      const start = Date.now();

      this.logger.log('💾 Подключение к базе данных...');

      try {
         await this.$connect();

         const ms = Date.now() - start;

         this.logger.log(`✅ База данных подключилась за (time=${ms}ms)`);
      } catch (error) {
         this.logger.error('❌Ошибка подключения к базе данных', error);

         throw error;
      }
   }

   public async onModuleDestroy() {
      this.logger.log('Отключение базы данных...');

      try {
         await this.$disconnect();

         this.logger.log('Подключение к базе данных успешно закрыто');
      } catch (error) {
         this.logger.error('Ошибка отключения базы данных', error);
      }
   }
}
