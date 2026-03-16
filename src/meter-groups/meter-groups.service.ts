import { Injectable, NotFoundException } from '@nestjs/common';
import { MeterGroupDto } from './dto/meter-groups.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterGroup } from './entities/meter-group.entity';

@Injectable()
export class MeterGroupsService {
  constructor(
    @InjectRepository(MeterGroup)
    private meteGroupRepository: Repository<MeterGroup>,
  ) {}

  async create(meterGroupDto: MeterGroupDto) {
    const newGroup = this.meteGroupRepository.create(meterGroupDto);
    return await this.meteGroupRepository.save(newGroup);
  }

  async findAll(): Promise<MeterGroupDto[]> {
    return await this.meteGroupRepository.find();
  }

  async findOne(id: number): Promise<MeterGroup> {
    const group = await this.meteGroupRepository.findOneBy({ id });

    if (!group) {
      // throw new HttpException('Group not found', HttpStatus.NOT_FOUND);
      throw new NotFoundException('Group not found');
    }

    return group;
  }
}
