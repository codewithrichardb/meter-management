import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class MeterGroupDto {
  @IsInt()
  readonly id: number;

  @IsString()
  @IsNotEmpty()
  readonly name: string;

  @IsString()
  @IsOptional()
  readonly description?: string;

  @IsString()
  @IsNotEmpty()
  readonly location: string;
}
