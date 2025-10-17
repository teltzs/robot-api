import { Injectable } from '@nestjs/common';
import { CreateHistoryDto } from './dto/create-history.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { History } from './entities/history.entity';
import { Repository } from 'typeorm';

@Injectable()
export class HistoryService {
  constructor(
    @InjectRepository(History)
    private historyRepository: Repository<History>,
  ) {}

  async create(createHistoryDto: CreateHistoryDto): Promise<History> {
    const entity: History = this.historyRepository.create(createHistoryDto);
    return await this.historyRepository.save(entity);
  }

  async findAllByRobotId(robotId: number): Promise<History[]> {
    return await this.historyRepository.find({ where: { robotId } });
  }
}
