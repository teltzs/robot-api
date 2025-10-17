import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { RobotsService } from './robots.service';
import { Robot } from './entities/robot.entity';
import { CreateHistoryDto } from '../history/dto/create-history.dto';

@Controller('robots')
export class RobotsController {
  constructor(private readonly robotsService: RobotsService) {}

  @Post()
  async create(): Promise<Robot> {
    const robot = await this.robotsService.create();
    if (!robot) {
      throw new InternalServerErrorException();
    }
    return robot;
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Robot> {
    const robot = await this.robotsService.findOne(+id);
    if (!robot) {
      throw new NotFoundException();
    }
    return robot;
  }

  @Post(':id/history')
  async createHistory(
    @Param('id') id: string,
    @Body() createHistoryDto: CreateHistoryDto,
  ) {
    const historyData = { ...createHistoryDto, robotId: +id };
    return await this.robotsService.createHistory(historyData);
  }

  @Get(':id/history')
  async findHistory(@Param('id') id: string) {
    const history = await this.robotsService.findHistory(+id);
    if (history.length === 0) {
      throw new NotFoundException('No history found for this robot');
    }
    return history;
  }
}
