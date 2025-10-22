import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Data Transfer Object for creating a new string analysis.
 * Contains the string value to be analyzed for various properties.
 */
export class CreateStringAnalysisDto {
  /**
   * The string value to analyze.
   * Must be a non-empty string that will be processed to extract various properties
   * including length, palindrome status, word count, character frequency, and more.
   *
   * @example "hello world"
   * @example "racecar"
   * @example "A man a plan a canal Panama"
   */
  @ApiProperty({
    description: 'The string value to analyze for various properties',
    example: 'hello world',
    type: String,
    minLength: 1,
    maxLength: 10000,
  })
  @IsString()
  @IsNotEmpty()
  value: string;
}
