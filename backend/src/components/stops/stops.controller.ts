import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import { StopsService } from './stops.service';
import { CreateStopDto } from './dto/create-stop.dto';
import { UpdateStopDto } from './dto/update-stop.dto';

@Controller('stops')
export class StopsController {
  constructor(private readonly stopService: StopsService) {}

  @Post()
  async create(@Body() createStopDto: CreateStopDto) {
    try {
      await this.stopService.create(createStopDto);
      return {
        status: HttpStatus.CREATED,
        message: 'Parada criada com sucesso!',
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Erro ao criar parada',
      };
    }
  }

  @Get()
  async findAll() {
    try {
      const routes = await this.stopService.findAll();
      return {
        status: HttpStatus.OK,
        data: routes,
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao buscar paradas',
      };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const route = await this.stopService.findOne(+id);
      if (!route) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Parada não encontrada',
        };
      }
      return {
        status: HttpStatus.OK,
        data: route,
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao buscar parada',
      };
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateStopDto: UpdateStopDto) {
    try {
      const route = await this.stopService.update(+id, updateStopDto);
      if (!route) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Parada não encontrada',
        };
      }
      return {
        status: HttpStatus.OK,
        message: 'Parada atualizada com sucesso!',
        data: route,
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Erro ao atualizar parada',
      };
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      const result = await this.stopService.remove(+id);
      if (!result) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Parada não encontrada',
        };
      }
      return {
        status: HttpStatus.OK,
        message: 'Parada removida com sucesso!',
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao remover roparadata',
      };
    }
  }
}
