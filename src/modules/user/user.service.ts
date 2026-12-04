import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/prisma/prisma.service.js';
import { NotFoundError } from 'rxjs';
import { CreateUserDto } from '@/modules/user/dto/create-user.dto.js';
import { hash } from 'argon2';

@Injectable()
export class UserService {
   public constructor(private readonly prismaService: PrismaService) {}

   public async findById(id: string) {
      const user = await this.prismaService.user.findUnique({
         where: { id },
      });

      if (!user) {
         throw new NotFoundException('Пользователь с таким ID не найден');
      }

      return user;
   }

   public async findByEmail(email: string) {
      const user = await this.prismaService.user.findUnique({
         where: { email },
      });

      if (!user) {
         throw new NotFoundException('Пользователь с таким EMAIL не найден');
      }

      return user;
   }

   public async findByUsername(username: string) {
      const user = await this.prismaService.user.findUnique({
         where: { username },
      });

      if (!user) {
         throw new NotFoundException('Пользователь с таким Username не найден');
      }
   }

   public async create(
      username: string,
      email: string,
      passwordHash: string,
      displayName: string,
      isVerified: boolean,
      avatarUrl: string
   ) {
      const user = await this.prismaService.user.create({
         data: {
            username,
            email,
            passwordHash: passwordHash ? await hash(passwordHash) : '',
            displayName,
            isVerified,
            avatarUrl,
         },
      });

      return user;
   }
}
