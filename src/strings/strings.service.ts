import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { createHash } from 'crypto';
import { StringAnalysis } from '../entities/string-analysis.entity';
import { CreateStringAnalysisDto } from './dto/create-string-analysis.dto';

/**
 * Service for handling string analysis operations.
 * Provides comprehensive string analysis including palindrome detection,
 * character frequency analysis, word counting, and natural language filtering.
 */
@Injectable()
export class StringsService {
  constructor(
    @InjectRepository(StringAnalysis)
    private stringAnalysisRepository: Repository<StringAnalysis>,
  ) {}

  /**
   * Analyzes a string and stores the comprehensive analysis in the database.
   *
   * Performs the following analysis:
   * - Generates SHA256 hash for unique identification
   * - Calculates string length
   * - Detects palindrome status (ignoring case and non-alphanumeric characters)
   * - Counts unique characters
   * - Counts words (separated by whitespace)
   * - Creates character frequency map
   *
   * @param createStringAnalysisDto - DTO containing the string to analyze
   * @returns Promise<StringAnalysis> - The complete string analysis object
   * @throws ConflictException - If the string already exists in the system
   *
   * @example
   * ```typescript
   * const result = await service.analyzeString({ value: "hello world" });
   * // Returns analysis with length=11, is_palindrome=false, word_count=2, etc.
   * ```
   */
  async analyzeString(
    createStringAnalysisDto: CreateStringAnalysisDto,
  ): Promise<StringAnalysis> {
    const { value } = createStringAnalysisDto;

    // Generate SHA256 hash for unique identification
    const sha256Hash = createHash('sha256').update(value).digest('hex');

    // Check if string already exists to prevent duplicates
    const existingAnalysis = await this.stringAnalysisRepository.findOne({
      where: { id: sha256Hash },
    });

    if (existingAnalysis) {
      throw new ConflictException('String already exists in the system');
    }

    // Perform comprehensive string analysis
    const properties = {
      length: value.length,
      is_palindrome: this.isPalindrome(value),
      unique_characters: new Set(value).size,
      word_count: this.getWordCount(value),
      sha256_hash: sha256Hash,
      character_frequency: this.getCharacterFrequency(value),
    };

    // Create and persist the analysis
    const stringAnalysis = this.stringAnalysisRepository.create({
      id: sha256Hash,
      value,
      properties,
    });

    return await this.stringAnalysisRepository.save(stringAnalysis);
  }

  /**
   * Retrieves a string analysis by its original string value.
   *
   * Uses the SHA256 hash of the input string to locate the stored analysis.
   * This method is idempotent - the same string will always generate the same hash.
   *
   * @param stringValue - The original string value to look up
   * @returns Promise<StringAnalysis> - The complete string analysis object
   * @throws NotFoundException - If no analysis exists for the given string
   *
   * @example
   * ```typescript
   * const analysis = await service.getStringAnalysis("hello world");
   * // Returns the stored analysis for "hello world" if it exists
   * ```
   */
  async getStringAnalysis(stringValue: string): Promise<StringAnalysis> {
    // Generate SHA256 hash to find the record using the same algorithm as creation
    const sha256Hash = createHash('sha256').update(stringValue).digest('hex');

    const stringAnalysis = await this.stringAnalysisRepository.findOne({
      where: { id: sha256Hash },
    });

    if (!stringAnalysis) {
      throw new NotFoundException('String not found');
    }

    return stringAnalysis;
  }

  /**
   * Deletes a string analysis from the database by its original string value.
   *
   * Locates the analysis using the SHA256 hash of the input string and removes it.
   * This operation is irreversible.
   *
   * @param stringValue - The original string value to delete
   * @returns Promise<void> - Resolves when deletion is complete
   * @throws NotFoundException - If no analysis exists for the given string
   *
   * @example
   * ```typescript
   * await service.deleteStringAnalysis("hello world");
   * // Removes the analysis for "hello world" from the database
   * ```
   */
  async deleteStringAnalysis(stringValue: string): Promise<void> {
    // Generate SHA256 hash to find the record using the same algorithm as creation
    const sha256Hash = createHash('sha256').update(stringValue).digest('hex');

    const stringAnalysis = await this.stringAnalysisRepository.findOne({
      where: { id: sha256Hash },
    });

    if (!stringAnalysis) {
      throw new NotFoundException('String not found');
    }

    await this.stringAnalysisRepository.remove(stringAnalysis);
  }

  /**
   * Retrieves palindromes matching specific hardcoded criteria.
   *
   * Returns palindromes that match ALL of the following conditions:
   * - is_palindrome: true
   * - length: between 5 and 20 characters (inclusive)
   * - word_count: exactly 2 words
   * - contains the letter 'a' (case-insensitive)
   *
   * This method is designed for a specific business use case and provides
   * a structured response with the data, count, and applied filters.
   *
   * @returns Promise<Object> - Object containing filtered data, count, and applied filters
   *
   * @example
   * ```typescript
   * const result = await service.getPalindromeStrings();
   * // Returns: { data: [...], count: 1, filters_applied: {...} }
   * ```
   */
  async getPalindromeStrings(): Promise<{
    data: StringAnalysis[];
    count: number;
    filters_applied: {
      is_palindrome: boolean;
      min_length: number;
      max_length: number;
      word_count: number;
      contains_character: string;
    };
  }> {
    // Get all string analyses and filter in memory for complex conditions
    const allAnalyses = await this.stringAnalysisRepository.find();

    const filteredData = allAnalyses.filter((analysis) => {
      const { properties, value } = analysis;

      // Apply all criteria - string must match ALL conditions
      return (
        properties.is_palindrome === true &&
        properties.length >= 5 &&
        properties.length <= 20 &&
        properties.word_count === 2 &&
        value.toLowerCase().includes('a')
      );
    });

    return {
      data: filteredData,
      count: filteredData.length,
      filters_applied: {
        is_palindrome: true,
        min_length: 5,
        max_length: 20,
        word_count: 2,
        contains_character: 'a',
      },
    };
  }

  async filterByNaturalLanguage(query: string): Promise<{
    data: StringAnalysis[];
    count: number;
    interpreted_query: {
      original: string;
      parsed_filters: {
        word_count?: number;
        is_palindrome?: boolean;
        min_length?: number;
        max_length?: number;
        contains_character?: string;
      };
    };
  }> {
    // Parse the natural language query
    const parsedFilters = this.parseNaturalLanguageQuery(query);

    // Get all string analyses
    const allAnalyses = await this.stringAnalysisRepository.find();

    // Apply filters based on parsed query
    const filteredData = allAnalyses.filter((analysis) => {
      const { properties, value } = analysis;

      // Apply each filter if it exists
      if (
        parsedFilters.is_palindrome !== undefined &&
        properties.is_palindrome !== parsedFilters.is_palindrome
      ) {
        return false;
      }

      if (
        parsedFilters.word_count !== undefined &&
        properties.word_count !== parsedFilters.word_count
      ) {
        return false;
      }

      if (
        parsedFilters.min_length !== undefined &&
        properties.length < parsedFilters.min_length
      ) {
        return false;
      }

      if (
        parsedFilters.max_length !== undefined &&
        properties.length > parsedFilters.max_length
      ) {
        return false;
      }

      if (
        parsedFilters.contains_character !== undefined &&
        !value
          .toLowerCase()
          .includes(parsedFilters.contains_character.toLowerCase())
      ) {
        return false;
      }

      return true;
    });

    return {
      data: filteredData,
      count: filteredData.length,
      interpreted_query: {
        original: query,
        parsed_filters: parsedFilters,
      },
    };
  }

  private parseNaturalLanguageQuery(query: string): {
    word_count?: number;
    is_palindrome?: boolean;
    min_length?: number;
    max_length?: number;
    contains_character?: string;
  } {
    const lowerQuery = query.toLowerCase();
    const filters: any = {};

    // Check for palindrome keywords
    if (
      lowerQuery.includes('palindrom') ||
      lowerQuery.includes('palindromic')
    ) {
      filters.is_palindrome = true;
    }

    // Check for word count keywords
    if (lowerQuery.includes('single word') || lowerQuery.includes('one word')) {
      filters.word_count = 1;
    } else if (
      lowerQuery.includes('two word') ||
      lowerQuery.includes('double word')
    ) {
      filters.word_count = 2;
    } else if (
      lowerQuery.includes('three word') ||
      lowerQuery.includes('triple word')
    ) {
      filters.word_count = 3;
    }

    // Check for length keywords
    if (lowerQuery.includes('short')) {
      filters.max_length = 10;
    } else if (lowerQuery.includes('long')) {
      filters.min_length = 15;
    } else if (lowerQuery.includes('medium')) {
      filters.min_length = 5;
      filters.max_length = 15;
    }

    // Check for character containment
    const containsMatch = lowerQuery.match(
      /contains?\s+(?:the\s+)?(?:letter\s+|character\s+)?['"]?([a-z])['"]?/,
    );
    if (containsMatch) {
      filters.contains_character = containsMatch[1];
    }

    return filters;
  }

  /**
   * Determines if a string is a palindrome.
   *
   * A palindrome reads the same forwards and backwards. This method:
   * - Converts to lowercase for case-insensitive comparison
   * - Removes all non-alphanumeric characters (spaces, punctuation)
   * - Compares the cleaned string with its reverse
   *
   * @param str - The string to check for palindrome properties
   * @returns boolean - True if the string is a palindrome, false otherwise
   *
   * @example
   * ```typescript
   * isPalindrome("A man a plan a canal Panama") // returns true
   * isPalindrome("racecar") // returns true
   * isPalindrome("hello") // returns false
   * ```
   */
  private isPalindrome(str: string): boolean {
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed;
  }

  /**
   * Counts the number of words in a string.
   *
   * Words are defined as sequences of non-whitespace characters separated by whitespace.
   * Leading and trailing whitespace is ignored.
   *
   * @param str - The string to count words in
   * @returns number - The number of words found
   *
   * @example
   * ```typescript
   * getWordCount("hello world") // returns 2
   * getWordCount("  one  two  three  ") // returns 3
   * getWordCount("") // returns 0
   * ```
   */
  private getWordCount(str: string): number {
    return str
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length;
  }

  /**
   * Creates a frequency map of characters in a string.
   *
   * Counts the occurrence of each character, preserving case and including
   * all characters (letters, numbers, spaces, punctuation).
   *
   * @param str - The string to analyze for character frequency
   * @returns Record<string, number> - Object mapping each character to its count
   *
   * @example
   * ```typescript
   * getCharacterFrequency("hello")
   * // returns { h: 1, e: 1, l: 2, o: 1 }
   *
   * getCharacterFrequency("Hello World!")
   * // returns { H: 1, e: 1, l: 3, o: 2, ' ': 1, W: 1, r: 1, d: 1, '!': 1 }
   * ```
   */
  private getCharacterFrequency(str: string): Record<string, number> {
    const frequency: Record<string, number> = {};
    for (const char of str) {
      frequency[char] = (frequency[char] || 0) + 1;
    }
    return frequency;
  }
}
