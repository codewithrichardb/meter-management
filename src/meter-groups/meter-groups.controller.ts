import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { MeterGroupsService } from './meter-groups.service';
import { MeterGroupDto } from './dto/meter-groups.dto';

@Controller('meter-groups')
export class MeterGroupsController {
  constructor(private readonly meterGroupsService: MeterGroupsService) {}

  @Post()
  create(@Body() meterGroupDto: MeterGroupDto) {
    return this.meterGroupsService.create(meterGroupDto);
  }

  @Get()
  findAll() {
    return this.meterGroupsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.meterGroupsService.findOne(id);
  }
}
