import { Controller, Get } from '@nestjs/common';
import { MeterGroupsService } from './meter-groups.service';

@Controller('meter-groups')
export class MeterGroupsController {
  constructor(private readonly meterGroupsService: MeterGroupsService) {}
  @Get()
  findAll() {
    return this.meterGroupsService.findAll();
  }
}
