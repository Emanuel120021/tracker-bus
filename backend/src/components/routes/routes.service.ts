import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Route } from './entities/route.entity';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';

@Injectable()
export class RoutesService {
  constructor(
    @InjectRepository(Route) // <- passa a entidade
    private readonly routeRepository: Repository<Route>,
  ) {}

  create(createRouteDto: CreateRouteDto) {
    const route = this.routeRepository.create(createRouteDto);
    return this.routeRepository.save(route);
  }

  findAll() {
    return this.routeRepository.find();
  }

  findOne(id: number) {
    return this.routeRepository.findOneBy({ id });
  }

  update(id: number, updateRouteDto: UpdateRouteDto) {
    return this.routeRepository.update(id, updateRouteDto);
  }

  remove(id: number) {
    return this.routeRepository.delete(id);
  }
}
