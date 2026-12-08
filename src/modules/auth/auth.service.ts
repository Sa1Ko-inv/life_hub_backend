import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '@/infrastructure/prisma/prisma.service.js';
import { UserCreateInput } from '@prisma/generated/models.js';
import { RegisterDto } from '@/modules/auth/dto/register.dto.js';
import { UserService } from '@/modules/user/user.service.js';

@Injectable()
export class AuthService {
   public constructor(
      private readonly prismaService: PrismaService,
      private readonly userService: UserService
   ) {}

   public async register(dto: RegisterDto) {
      const isExistsEmail = await this.userService.findByEmail(dto.email);

      if (isExistsEmail) {
         throw new ConflictException(
            'Пользователь с таким email уже существует. Пожалуйста, используйте другой email или войдите в систему.'
         );
      }

      const isExistsUsername = await this.userService.findByUsername(dto.username);

      if (isExistsUsername) {
         throw new ConflictException(
            'Пользователь с таким username уже существует. Пожалуйста, используйте другой username.'
         );
      }

      const newUser = await this.userService.create(
         dto.username,
         dto.email,
         dto.password,
         dto.displayName,
         false,
         ''
      );

      return newUser;
   }

   public async login() {}

   public async logout() {}

   public async saveSession() {}
}
