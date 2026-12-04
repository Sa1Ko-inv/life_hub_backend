import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/prisma/prisma.service.js';
import { UserCreateInput } from '@prisma/generated/models.js';

@Injectable()
export class AuthService {
   public constructor(private readonly prismaService: PrismaService) {}
}
