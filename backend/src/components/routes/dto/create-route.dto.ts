// src/components/routes/dto/create-route.dto.ts

import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateRouteDto {
  @IsString()
  @IsNotEmpty({ message: 'O nome da rota é obrigatório.' })
  @MinLength(3, { message: 'O nome da rota deve ter pelo menos 3 caracteres.' })
  name: string;

  @IsString()
  @IsOptional() // A descrição não é obrigatória
  description?: string; // Usamos '?' para indicar que o campo é opcional no TypeScript

  @IsBoolean()
  @IsOptional() // O status de ativação também é opcional na criação
  isActive?: boolean;
}
