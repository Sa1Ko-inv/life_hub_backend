import { IsEmail, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { isMatching } from '@common/decorators/is-matching.decorator.js';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
   @ApiProperty({
      description: 'Имя пользователя по которому будет осуществляться поиск пользователя в системе',
      example: 'john_doe',
   })
   @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
   @IsString({ message: 'Имя пользователя должно быть строкой' })
   @Matches(/^[a-z0-9]+(?:[._][a-z0-9]+)*$/, {
      message:
         'Логин может содержать латинские буквы, цифры, точки и подчёркивания. ' +
         'Начинаться и заканчиваться он должен буквой или цифрой, а точки и подчёркивания не могут идти подряд',
   })
   @MinLength(3, { message: 'Имя пользователя должно быть не менее 3 символов' })
   @MaxLength(30, { message: 'Логин должен быть не длиннее 30 символов' })
   username: string;

   @ApiProperty({
      description: 'Email пользователя, который будет использоваться для входа в систему',
      example: 'test@example.com',
   })
   @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
   @IsString({ message: 'Email должен быть строкой' })
   @IsEmail({}, { message: 'Email должен быть валидным' })
   email: string;

   @ApiProperty({
      description: 'Пароль пользователя, который будет использоваться для входа в систему',
      example: 'abc12345',
   })
   @IsString({ message: 'Пароль должен быть строкой' })
   @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
   @MaxLength(128, { message: 'Пароль должен быть не длиннее 128 символов' })
   password: string;

   @ApiProperty({
      description: 'Повтор пароля пользователя',
      example: 'abc12345',
   })
   @IsString({ message: 'Повтор пароля должен быть строкой' })
   @MinLength(6, { message: 'Повтор пароля должен быть не менее 6 символов' })
   @MaxLength(128, { message: 'Повтор пароля должен быть не длиннее 128 символов' })
   @isMatching('password', { message: 'Пароли не совпадают' })
   passwordRepeat: string;

   @ApiProperty({
      description: 'Отображаемое имя пользователя, которое будет видно другим пользователям',
      example: 'John Doe',
   })
   @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
   @IsString({ message: 'Имя должно быть строкой' })
   @MinLength(2, { message: 'Имя должно быть не менее 2 символов' })
   @MaxLength(50, { message: 'Имя должно быть не длиннее 50 символов' })
   displayName: string;
}