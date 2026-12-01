import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/prisma/prisma.service.js';
import { UserCreateInput } from '@prisma/generated/models.js';

@Injectable()
export class AuthService {
   public constructor(private readonly prismaService: PrismaService) {}

   public async findByUsername(username: string) {
      return this.prismaService.user.findUnique({
         where: {
            username,
         },
      });
   }

   public async findByEmail(email: string) {
      return this.prismaService.user.findUnique({
         where: {
            email,
         },
      });
   }

   
   
}
