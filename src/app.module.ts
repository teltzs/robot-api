import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RobotsModule } from './robots/robots.module';
import { Robot } from './robots/entities/robot.entity';
import { HistoryModule } from './history/history.module';
import { History } from './history/entities/history.entity';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: process.env.DATABASE_PATH,
      entities: [Robot, History],
      synchronize: true,
    }),
    RobotsModule,
    HistoryModule,
  ],
})
export class AppModule {}
