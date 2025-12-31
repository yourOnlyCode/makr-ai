import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  UploadedFiles,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ResumeParserService } from './resume-parser.service';

@Controller('resumes')
export class ResumeController {
  constructor(private readonly parserService: ResumeParserService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadSingle(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const parsed = await this.parserService.parseResume(
      file.buffer,
      file.originalname,
    );

    return {
      success: true,
      data: parsed,
    };
  }

  @Post('upload-bulk')
  @UseInterceptors(FilesInterceptor('files', 50))
  async uploadBulk(@UploadedFiles() files: Express.Multer.File[]) {
    if (!files || files.length === 0) {
      throw new BadRequestException('No files uploaded');
    }

    const results = await Promise.all(
      files.map(async (file) => {
        try {
          const parsed = await this.parserService.parseResume(
            file.buffer,
            file.originalname,
          );
          return { filename: file.originalname, success: true, data: parsed };
        } catch (error) {
          return {
            filename: file.originalname,
            success: false,
            error: error.message,
          };
        }
      }),
    );

    return {
      success: true,
      total: files.length,
      results,
    };
  }
}
