import { Injectable } from '@nestjs/common';
import { Robot } from './entities/robot.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { HistoryService } from '../history/history.service';
import { History } from '../history/entities/history.entity';
import { CreateHistoryDto } from '../history/dto/create-history.dto';

@Injectable()
export class RobotsService {
  constructor(
    @InjectRepository(Robot)
    private robotsRepository: Repository<Robot>,
    private historyService: HistoryService,
  ) {}

  async create(): Promise<Robot> {
    const entity: Robot = this.robotsRepository.create();
    return await this.robotsRepository.save(entity);
  }

  async findOne(id: number): Promise<Robot | null> {
    return await this.robotsRepository.findOneBy({ id });
  }

  async findHistory(id: number): Promise<History[]> {
    return await this.historyService.findAllByRobotId(id);
  }

  async createHistory(createHistoryDto: CreateHistoryDto): Promise<History> {
    return await this.historyService.create(createHistoryDto);
  }
}
