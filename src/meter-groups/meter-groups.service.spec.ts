import { Test, TestingModule } from '@nestjs/testing';
import { MeterGroupsService } from './meter-groups.service';

describe('MeterGroupsService', () => {
  let service: MeterGroupsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MeterGroupsService],
    }).compile();

    service = module.get<MeterGroupsService>(MeterGroupsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
