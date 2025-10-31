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
import { CreateRouteDto } from './dto/create-route.dto';
import { RoutesService } from './routes.service';
import { UpdateRouteDto } from './dto/update-route.dto';

@Controller('routes')
export class RoutesController {
  constructor(private readonly routeService: RoutesService) {}

  @Post()
  async create(@Body() createRouteDto: CreateRouteDto) {
    try {
      await this.routeService.create(createRouteDto);
      return {
        status: HttpStatus.CREATED,
        message: 'Rota criada com sucesso!',
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Erro ao criar rota',
      };
    }
  }

  @Get()
  async findAll() {
    try {
      const routes = await this.routeService.findAll();
      return {
        status: HttpStatus.OK,
        data: routes,
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao buscar rotas',
      };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      const route = await this.routeService.findOne(+id);
      if (!route) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Rota não encontrada',
        };
      }
      return {
        status: HttpStatus.OK,
        data: route,
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao buscar rota',
      };
    }
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateRouteDto: UpdateRouteDto,
  ) {
    try {
      const route = await this.routeService.update(+id, updateRouteDto);
      if (!route) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Rota não encontrada',
        };
      }
      return {
        status: HttpStatus.OK,
        message: 'Rota atualizada com sucesso!',
        data: route,
      };
    } catch (error) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: 'Erro ao atualizar routa',
      };
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      const result = await this.routeService.remove(+id);
      if (!result) {
        return {
          status: HttpStatus.NOT_FOUND,
          message: 'Rota não encontrada',
        };
      }
      return {
        status: HttpStatus.OK,
        message: 'Rota removida com sucesso!',
      };
    } catch (error) {
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Erro ao remover rota',
      };
    }
  }
}
