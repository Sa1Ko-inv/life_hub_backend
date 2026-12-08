import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { RegisterDto } from '@/modules/auth/dto/register.dto.js';
import { ApiOperation } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {
   public constructor(private readonly authService: AuthService) {}

   @ApiOperation({
      summary: 'Регистрация нового пользователя',
      description: 'Создаёт нового пользователя в системе и возвращает его данные.',
   })
   @Post('register')
   @HttpCode(HttpStatus.OK)
   public async register(@Body() dto: RegisterDto) {
      return this.authService.register(dto);
   }
}
