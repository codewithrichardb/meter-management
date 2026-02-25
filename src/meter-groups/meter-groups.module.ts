import { Module } from '@nestjs/common';
import { MeterGroupsController } from './meter-groups.controller';
import { MeterGroupsService } from './meter-groups.service';

@Module({
  controllers: [MeterGroupsController],
  providers: [MeterGroupsService]
})
export class MeterGroupsModule {}
