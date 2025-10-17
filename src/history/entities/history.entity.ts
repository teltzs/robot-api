import { Robot } from '../../robots/entities/robot.entity';
import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
  Unique,
  Check,
} from 'typeorm';

@Entity('history')
@Unique(['robotId', 'createdAt']) // Prevent duplicate entries per timestamp
export class History {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Robot, (robot) => robot.history)
  @JoinColumn({ name: 'robotId' })
  robot: Robot;

  @Column()
  robotId: number;

  @Column()
  x: number;

  @Column()
  y: number;

  @Check(`orientation IN ('north', 'south', 'east', 'west')`)
  @Column({
    default: 'north',
  })
  orientation: string;

  @Column({
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;
}
