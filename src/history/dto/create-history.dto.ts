import { IsInt, IsDate, Min, Max, IsString, IsOptional } from 'class-validator';

export class CreateHistoryDto {
  @IsOptional()
  @IsDate()
  createdAt?: Date = new Date();

  @IsInt()
  @Min(0)
  @Max(5)
  x: number;

  @IsInt()
  @Min(0)
  @Max(5)
  y: number;

  @IsString()
  orientation: string;
}
