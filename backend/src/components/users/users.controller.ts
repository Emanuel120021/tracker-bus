import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  Put,
  ConflictException,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PasswordService } from 'src/services/password.service';
import { LoginDto } from './dto/login.dto';

@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly passwordService: PasswordService,
  ) {}

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    try {
      const hashedPassword = await this.passwordService.hashPassword(
        createUserDto.password,
      );

      const userExists = await this.usersService.findOneByEmail(
        createUserDto.email,
      );

      if (userExists) {
        throw new ConflictException('Email já está em uso');
      }

      const user = { ...createUserDto, password: hashedPassword };
      await this.usersService.create(user);
      return {
        status: HttpStatus.CREATED,
        message: 'Usuário criado com sucesso!',
      };
    } catch (error: unknown) {
      const status =
        error instanceof ConflictException
          ? error.getStatus()
          : HttpStatus.INTERNAL_SERVER_ERROR;
      return {
        status,
        message: 'Erro ao criar usuário',
      };
    }
  }

  @Get()
  async findAll() {
    try {
      const users = await this.usersService.findAll();
      return {
        status: HttpStatus.OK,
        data: users,
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao buscar usuários',
      };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const user = await this.usersService.findOne(+id);
      if (!user) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Usuário não encontrado',
        };
      }
      return {
        status: HttpStatus.OK,
        data: user,
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao buscar usuário',
      };
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    try {
      const user = await this.usersService.update(+id, updateUserDto);
      if (!user) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Usuário não encontrado',
        };
      }
      return {
        status: HttpStatus.OK,
        message: 'Usuário atualizado com sucesso!',
        data: user,
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Erro ao atualizar usuário',
      };
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      const result = await this.usersService.remove(+id);
      if (!result) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Usuário não encontrado',
        };
      }
      return {
        status: HttpStatus.OK,
        message: 'Usuário removido com sucesso!',
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao remover usuário',
      };
    }
  }

  @Post('login')
  async login(@Body() login: LoginDto) {
    try {
      const user = await this.usersService.login(login);
      console.log(user);
      return user;
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Erro ao realizar o login',
      };
    }
  }
}
