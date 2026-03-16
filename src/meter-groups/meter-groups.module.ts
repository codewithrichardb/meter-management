import { Module } from '@nestjs/common';
import { MeterGroupsController } from './meter-groups.controller';
import { MeterGroupsService } from './meter-groups.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeterGroup } from './entities/meter-group.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MeterGroup])], //Register the entity
  controllers: [MeterGroupsController],
  providers: [MeterGroupsService],
})
export class MeterGroupsModule {}
