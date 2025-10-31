import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
  @IsString({ message: 'A propriedade "nome" deve ser uma string' })
  @IsNotEmpty({ message: 'A propriedade "nome" é obrigatório' })
  name: string;

  @IsEmail()
  email: string;

  @IsString({ message: 'A propriedade "senha" deve ser uma string' })
  @MinLength(8)
  password: string;

  @IsEnum(UserRole, {
    message: 'O campo role deve ser admin, driver ou student',
  })
  role: UserRole;

  @IsInt({ message: 'A propriedade "route_id" deve ser um inteiro' })
  @IsOptional()
  route_id: number;

  @IsInt({ message: 'A propriedade "stop_id" deve ser um inteiro' })
  @IsOptional()
  stop_id: number;
}
