import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MeterGroupsModule } from './meter-groups/meter-groups.module';

@Module({
  imports: [MeterGroupsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
