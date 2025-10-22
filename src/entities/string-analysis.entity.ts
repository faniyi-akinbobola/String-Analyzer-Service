import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

/**
 * String Analysis Entity representing a comprehensive analysis of a string value.
 * Stores the original string along with computed properties and metadata.
 */
@Entity('string_analysis')
export class StringAnalysis {
  /**
   * Unique identifier for the string analysis.
   * Uses SHA256 hash of the original string value to ensure uniqueness.
   *
   * @example "a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3"
   */
  @ApiProperty({
    description: 'SHA256 hash of the string value, used as unique identifier',
    example: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
  })
  @PrimaryColumn()
  id: string;

  /**
   * The original string value that was analyzed.
   *
   * @example "hello world"
   */
  @ApiProperty({
    description: 'The original string value that was analyzed',
    example: 'hello world',
  })
  @Column()
  value: string;

  /**
   * Comprehensive analysis properties of the string.
   * Contains computed metrics and characteristics.
   */
  @ApiProperty({
    description: 'Comprehensive analysis properties of the string',
    type: 'object',
    properties: {
      length: {
        type: 'number',
        description: 'Total character count of the string',
        example: 11,
      },
      is_palindrome: {
        type: 'boolean',
        description:
          'Whether the string reads the same forwards and backwards (ignoring case and non-alphanumeric characters)',
        example: false,
      },
      unique_characters: {
        type: 'number',
        description: 'Number of unique characters in the string',
        example: 8,
      },
      word_count: {
        type: 'number',
        description: 'Number of words in the string (separated by whitespace)',
        example: 2,
      },
      sha256_hash: {
        type: 'string',
        description: 'SHA256 hash of the string value',
        example:
          'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
      },
      character_frequency: {
        type: 'object',
        description: 'Frequency count of each character in the string',
        additionalProperties: {
          type: 'number',
        },
        example: { h: 1, e: 1, l: 3, o: 2, ' ': 1, w: 1, r: 1, d: 1 },
      },
    },
  })
  @Column('simple-json')
  properties: {
    /** Total character count of the string */
    length: number;
    /** Whether the string is a palindrome (ignoring case and non-alphanumeric characters) */
    is_palindrome: boolean;
    /** Number of unique characters in the string */
    unique_characters: number;
    /** Number of words in the string */
    word_count: number;
    /** SHA256 hash of the string value */
    sha256_hash: string;
    /** Character frequency mapping */
    character_frequency: Record<string, number>;
  };

  /**
   * Timestamp when the string analysis was created.
   * Automatically set when the record is first saved.
   *
   * @example "2025-10-22T09:04:14.123Z"
   */
  @ApiProperty({
    description: 'Timestamp when the string analysis was created',
    example: '2025-10-22T09:04:14.123Z',
    type: Date,
  })
  @CreateDateColumn()
  created_at: Date;
}
