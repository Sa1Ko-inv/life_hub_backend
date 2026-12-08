import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength, Min, MinLength, } from 'class-validator';
import { Transform } from 'class-transformer';
import { isMatching} from '@common/decorators/is-matching.decorator.js'

export class RegisterDto {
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

   @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
   @IsString({ message: 'Email должен быть строкой' })
   @IsEmail({}, { message: 'Email должен быть валидным' })
   email: string;

   @IsString({ message: 'Пароль должен быть строкой' })
   @MinLength(6, { message: 'Пароль должен быть не менее 6 символов' })
   @MaxLength(128, { message: 'Пароль должен быть не длиннее 128 символов' })
   password: string;

   @IsString({ message: 'Повтор пароля должен быть строкой' })
   @MinLength(6, { message: 'Повтор пароля должен быть не менее 6 символов' })
   @MaxLength(128, { message: 'Повтор пароля должен быть не длиннее 128 символов' })
   @isMatching('password', { message: 'Пароли не совпадают' })
   passwordRepeat: string;

   @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
   @IsString({ message: 'Имя должно быть строкой' })
   @MinLength(2, { message: 'Имя должно быть не менее 2 символов' })
   @MaxLength(50, { message: 'Имя должно быть не длиннее 50 символов' })
   displayName: string;
}