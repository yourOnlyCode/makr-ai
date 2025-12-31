import { Module } from '@nestjs/common';
import { ResumeController } from './resume.controller';
import { ResumeParserService } from './resume-parser.service';

@Module({
  controllers: [ResumeController],
  providers: [ResumeParserService],
  exports: [ResumeParserService],
})
export class ResumeModule {}
