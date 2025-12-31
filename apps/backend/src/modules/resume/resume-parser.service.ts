import { Injectable } from '@nestjs/common';
import * as pdfParse from 'pdf-parse';

@Injectable()
export class ResumeParserService {
  async parseResume(buffer: Buffer, filename: string): Promise<ParsedResume> {
    const extension = filename.split('.').pop()?.toLowerCase();

    if (extension === 'pdf') {
      return this.parsePDF(buffer);
    } else if (extension === 'txt') {
      return this.parseText(buffer.toString());
    }

    throw new Error('Unsupported file format');
  }

  private async parsePDF(buffer: Buffer): Promise<ParsedResume> {
    const data = await pdfParse(buffer);
    return this.extractInfo(data.text);
  }

  private parseText(text: string): ParsedResume {
    return this.extractInfo(text);
  }

  private extractInfo(text: string): ParsedResume {
    const emailRegex = /[\w.-]+@[\w.-]+\.\w+/;
    const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
    const linkedinRegex = /linkedin\.com\/in\/[\w-]+/i;

    const email = text.match(emailRegex)?.[0] || null;
    const phone = text.match(phoneRegex)?.[0] || null;
    const linkedin = text.match(linkedinRegex)?.[0] || null;

    // Extract name (usually first line)
    const lines = text.split('\n').filter(line => line.trim());
    const name = lines[0]?.trim() || 'Unknown';

    // Extract skills (common keywords)
    const skillKeywords = [
      'JavaScript', 'TypeScript', 'Python', 'Java', 'React', 'Node.js',
      'AWS', 'Docker', 'Kubernetes', 'SQL', 'MongoDB', 'Git'
    ];
    const skills = skillKeywords.filter(skill => 
      text.toLowerCase().includes(skill.toLowerCase())
    );

    return {
      name,
      email,
      phone,
      linkedin,
      skills,
      rawText: text,
    };
  }
}

export interface ParsedResume {
  name: string;
  email: string | null;
  phone: string | null;
  linkedin: string | null;
  skills: string[];
  rawText: string;
}
