import { Module } from '@nestjs/common';
import { RedisModule } from '@/infrastructure/redis/redis.module.js';
import { PrismaModule } from '@/infrastructure/prisma/prisma.module.js';

@Module({
   imports: [PrismaModule, RedisModule],
})

export class InfrastructureModule {}