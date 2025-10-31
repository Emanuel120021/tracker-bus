import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Stop } from './entities/stop.entity';
import { CreateStopDto } from './dto/create-stop.dto';
import { UpdateStopDto } from './dto/update-stop.dto';

@Injectable()
export class StopsService {
  constructor(
    @InjectRepository(Stop) // <- passa a entidade
    private readonly stopRepository: Repository<Stop>,
  ) {}

  create(createStopDto: CreateStopDto) {
    const stop = this.stopRepository.create(createStopDto);
    return this.stopRepository.save(stop);
  }

  findAll() {
    return this.stopRepository.find();
  }

  findOne(id: number) {
    return this.stopRepository.findOneBy({ id });
  }

  update(id: number, updateStopDto: UpdateStopDto) {
    return this.stopRepository.update(id, updateStopDto);
  }

  remove(id: number) {
    return this.stopRepository.delete(id);
  }
}
