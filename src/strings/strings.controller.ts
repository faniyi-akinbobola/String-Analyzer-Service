import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  BadRequestException,
  NotFoundException,
  UnprocessableEntityException,
  ValidationPipe,
  UsePipes,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiBadRequestResponse,
  ApiUnprocessableEntityResponse,
  ApiConflictResponse,
} from '@nestjs/swagger';
import { StringsService } from './strings.service';
import { CreateStringAnalysisDto } from './dto/create-string-analysis.dto';
import { StringAnalysis } from '../entities/string-analysis.entity';

/**
 * Controller for managing string analysis operations.
 * Provides endpoints for creating, retrieving, filtering, and deleting string analyses.
 */
@ApiTags('strings')
@Controller('strings')
export class StringsController {
  constructor(private readonly stringsService: StringsService) {}

  /**
   * Creates a new string analysis for the provided string value.
   * Analyzes the string for various properties including length, palindrome status,
   * word count, character frequency, and generates a unique SHA256 hash identifier.
   */
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Create string analysis',
    description:
      'Analyzes a string and stores comprehensive properties including length, palindrome status, word count, character frequency, and SHA256 hash',
  })
  @ApiBody({
    type: CreateStringAnalysisDto,
    description: 'String value to analyze',
    examples: {
      simple: {
        summary: 'Simple string',
        value: { value: 'hello world' },
      },
      palindrome: {
        summary: 'Palindrome string',
        value: { value: 'racecar' },
      },
      multiWord: {
        summary: 'Multi-word palindrome',
        value: { value: 'A man a plan a canal Panama' },
      },
    },
  })
  @ApiCreatedResponse({
    description: 'String analysis created successfully',
    type: StringAnalysis,
  })
  @ApiBadRequestResponse({
    description: 'Invalid request format',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 400 },
        message: { type: 'string', example: 'Invalid request' },
        error: { type: 'string', example: 'Bad Request' },
      },
    },
  })
  @ApiUnprocessableEntityResponse({
    description: 'Invalid data type - value must be a string',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 422 },
        message: {
          type: 'string',
          example: 'Invalid data type, must be string',
        },
        error: { type: 'string', example: 'Unprocessable Entity' },
      },
    },
  })
  @ApiConflictResponse({
    description: 'String already exists in the system',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 409 },
        message: {
          type: 'string',
          example: 'String already exists in the system',
        },
        error: { type: 'string', example: 'Conflict' },
      },
    },
  })
  @UsePipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      exceptionFactory: (errors) => {
        // Check if the error is related to data type validation
        const hasTypeError = errors.some(
          (error) =>
            error.constraints &&
            (error.constraints.isString || error.constraints.isNotEmpty),
        );

        if (hasTypeError) {
          throw new UnprocessableEntityException(
            'Invalid data type, must be string',
          );
        }

        throw new BadRequestException('Invalid request');
      },
    }),
  )
  async analyzeString(
    @Body() createStringAnalysisDto: CreateStringAnalysisDto,
  ): Promise<StringAnalysis> {
    try {
      return await this.stringsService.analyzeString(createStringAnalysisDto);
    } catch (error) {
      if (error.status) {
        throw error; // Re-throw HTTP exceptions (like ConflictException)
      }
      throw new BadRequestException('Invalid request');
    }
  }

  /**
   * Filters string analyses using natural language queries.
   * Interprets human-readable queries to filter strings by various criteria.
   */
  @Get('filter-by-natural-language')
  @ApiOperation({
    summary: 'Filter strings by natural language query',
    description:
      'Uses natural language processing to interpret queries and filter string analyses by various criteria such as palindromes, word count, length, and character content',
  })
  @ApiQuery({
    name: 'query',
    description: 'Natural language query to filter strings',
    example: 'single word palindromic strings',
    type: String,
    required: true,
  })
  @ApiOkResponse({
    description: 'Filtered string analyses based on natural language query',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: { $ref: '#/components/schemas/StringAnalysis' },
        },
        count: { type: 'number', example: 2 },
        interpreted_query: {
          type: 'object',
          properties: {
            original: {
              type: 'string',
              example: 'single word palindromic strings',
            },
            parsed_filters: {
              type: 'object',
              properties: {
                word_count: { type: 'number', example: 1 },
                is_palindrome: { type: 'boolean', example: true },
              },
            },
          },
        },
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Query parameter missing or invalid request',
  })
  @ApiUnprocessableEntityResponse({
    description: 'Query must be a non-empty string',
  })
  async filterByNaturalLanguage(@Query('query') query: string) {
    try {
      if (!query) {
        throw new BadRequestException('Query parameter is required');
      }

      // Validate that query is a string and not empty after trimming
      if (typeof query !== 'string' || query.trim().length === 0) {
        throw new UnprocessableEntityException(
          'Query must be a non-empty string',
        );
      }

      return await this.stringsService.filterByNaturalLanguage(query);
    } catch (error) {
      if (error.status) {
        throw error; // Re-throw HTTP exceptions (BadRequestException, UnprocessableEntityException)
      }
      throw new BadRequestException('Invalid request');
    }
  }

  /**
   * Retrieves palindromes matching specific hardcoded criteria.
   * Returns palindromes that are 5-20 characters long, have exactly 2 words, and contain the letter 'a'.
   */
  @Get()
  @ApiOperation({
    summary: 'Get palindromes with specific criteria',
    description:
      'Returns palindromes that match ALL criteria: is_palindrome=true, length 5-20, word_count=2, contains letter "a"',
  })
  @ApiOkResponse({
    description: 'Palindromes matching the specific criteria',
    schema: {
      type: 'object',
      properties: {
        data: {
          type: 'array',
          items: { $ref: '#/components/schemas/StringAnalysis' },
        },
        count: { type: 'number', example: 1 },
        filters_applied: {
          type: 'object',
          properties: {
            is_palindrome: { type: 'boolean', example: true },
            min_length: { type: 'number', example: 5 },
            max_length: { type: 'number', example: 20 },
            word_count: { type: 'number', example: 2 },
            contains_character: { type: 'string', example: 'a' },
          },
        },
      },
    },
  })
  @ApiNotFoundResponse({
    description: 'Bad request',
  })
  async getPalindromeStrings() {
    try {
      return await this.stringsService.getPalindromeStrings();
    } catch (error) {
      if (error.status) {
        throw error;
      }
      throw new NotFoundException('Bad request');
    }
  }

  /**
   * Retrieves a specific string analysis by its original string value.
   */
  @Get(':string_value')
  @ApiOperation({
    summary: 'Get string analysis by value',
    description: 'Retrieves the analysis data for a specific string value',
  })
  @ApiParam({
    name: 'string_value',
    description: 'The original string value to look up',
    example: 'hello world',
    type: String,
  })
  @ApiOkResponse({
    description: 'String analysis found',
    type: StringAnalysis,
  })
  @ApiNotFoundResponse({
    description: 'String not found in the system',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 404 },
        message: { type: 'string', example: 'String not found' },
        error: { type: 'string', example: 'Not Found' },
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Invalid request',
  })
  async getStringAnalysis(
    @Param('string_value') stringValue: string,
  ): Promise<StringAnalysis> {
    try {
      return await this.stringsService.getStringAnalysis(stringValue);
    } catch (error) {
      if (error.status) {
        throw error; // Re-throw HTTP exceptions (like NotFoundException)
      }
      throw new BadRequestException('Invalid request');
    }
  }

  /**
   * Deletes a string analysis by its original string value.
   */
  @Delete(':string_value')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete string analysis',
    description:
      'Removes a string analysis from the system by its original string value',
  })
  @ApiParam({
    name: 'string_value',
    description: 'The original string value to delete',
    example: 'hello world',
    type: String,
  })
  @ApiNoContentResponse({
    description: 'String analysis deleted successfully (empty response body)',
  })
  @ApiNotFoundResponse({
    description: 'String not found in the system',
    schema: {
      type: 'object',
      properties: {
        statusCode: { type: 'number', example: 404 },
        message: { type: 'string', example: 'String not found' },
        error: { type: 'string', example: 'Not Found' },
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Invalid request',
  })
  async deleteStringAnalysis(
    @Param('string_value') stringValue: string,
  ): Promise<void> {
    try {
      await this.stringsService.deleteStringAnalysis(stringValue);
    } catch (error) {
      if (error.status) {
        throw error; // Re-throw HTTP exceptions (like NotFoundException)
      }
      throw new BadRequestException('Invalid request');
    }
  }
}
