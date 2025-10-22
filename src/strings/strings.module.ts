import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StringsController } from './strings.controller';
import { StringsService } from './strings.service';
import { StringAnalysis } from '../entities/string-analysis.entity';

@Module({
  imports: [TypeOrmModule.forFeature([StringAnalysis])],
  controllers: [StringsController],
  providers: [StringsService],
})
export class StringsModule {}
