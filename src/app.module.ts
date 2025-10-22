import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { StringsModule } from './strings/strings.module';
import { StringAnalysis } from './entities/string-analysis.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'string-analyzer.db',
      entities: [StringAnalysis],
      synchronize: true,
    }),
    StringsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
