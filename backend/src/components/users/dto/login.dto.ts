import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { User, UserRole } from '../entities/user.entity';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString({ message: 'A propriedade "senha" deve ser uma string' })
  @MinLength(8)
  password: string;

  user_type: UserRole;
}
