import { Test, TestingModule } from '@nestjs/testing';
import { MeterGroupsController } from './meter-groups.controller';

describe('MeterGroupsController', () => {
  let controller: MeterGroupsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MeterGroupsController],
    }).compile();

    controller = module.get<MeterGroupsController>(MeterGroupsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
