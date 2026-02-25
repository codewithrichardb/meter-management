import { Injectable } from '@nestjs/common';
import { MeterGroupDto } from './dto/meter-groups.dto';

@Injectable()
export class MeterGroupsService {
  private readonly meterGroups: MeterGroupDto[] = [
    { id: 1, name: 'Main building', location: 'Main building' },
    { id: 2, name: 'Secondary building', location: 'Main building' },
    {
      id: 3,
      name: 'Tertiary building',
      location: 'Main building',
      description: 'Building 3',
    },
  ];

  findAll(): MeterGroupDto[] {
    return this.meterGroups;
  }
}
