import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RobotsService } from './robots.service';
import { RobotsController } from './robots.controller';
import { Robot } from './entities/robot.entity';
import { HistoryService } from '../history/history.service';
import { History } from '../history/entities/history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Robot, History])],
  controllers: [RobotsController],
  providers: [RobotsService, HistoryService],
})
export class RobotsModule {}
