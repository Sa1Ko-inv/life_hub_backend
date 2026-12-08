import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/prisma/prisma.service.js';
import { UserCreateInput } from '@prisma/generated/models.js';
import { RegisterDto } from '@/modules/auth/dto/register.dto.js';

@Injectable()
export class AuthService {
   public constructor(private readonly prismaService: PrismaService) {}

   public async register() {}

   public async login() {}

   public async logout() {}

   public async saveSession() {}
}
