import { Entity, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { History } from '../../history/entities/history.entity';

@Entity('robots')
export class Robot {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToMany(() => History, (history) => history.robot)
  history: History[];
}
