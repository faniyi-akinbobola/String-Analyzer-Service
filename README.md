# String Analyzer Service

A comprehensive NestJS-based API for analyzing and managing string data with advanced filtering capabilities, natural language processing, and detailed string metrics.

## 🚀 Features

- **Comprehensive String Analysis**: Length, palindrome detection, word count, character frequency
- **Natural Language Filtering**: Query strings using human-readable language
- **SHA256 Hashing**: Unique identification and duplicate prevention
- **SQLite Database**: Persistent storage with TypeORM
- **Interactive API Documentation**: Swagger UI with detailed endpoint documentation
- **Robust Error Handling**: Proper HTTP status codes and meaningful error messages

## 📋 Prerequisites

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** (for cloning the repository)

## � Dependencies

### Core Dependencies

- `@nestjs/core` - NestJS framework core
- `@nestjs/common` - Common NestJS utilities
- `@nestjs/platform-express` - Express platform adapter
- `@nestjs/typeorm` - TypeORM integration for NestJS
- `@nestjs/swagger` - Swagger/OpenAPI integration
- `typeorm` - Object-Relational Mapping library
- `sqlite3` - SQLite database driver
- `class-validator` - Validation decorators and validators
- `class-transformer` - Transformation decorators and transformers
- `swagger-ui-express` - Swagger UI Express middleware
- `reflect-metadata` - Metadata reflection API

### Development Dependencies

- `@nestjs/cli` - NestJS CLI tools
- `@nestjs/testing` - Testing utilities
- `typescript` - TypeScript compiler
- `jest` - Testing framework
- Various type definitions and development tools

## �🛠️ Local Setup & Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd string-analyzer-service
```

### 2. Install Dependencies

```bash
# Using npm (recommended)
npm install

# Or using yarn
yarn install
```

### 3. Install Required Dependencies Manually (if needed)

```bash
# Core dependencies
npm install @nestjs/core @nestjs/common @nestjs/platform-express
npm install @nestjs/typeorm typeorm sqlite3
npm install @nestjs/swagger swagger-ui-express
npm install class-validator class-transformer
npm install reflect-metadata

# Development dependencies
npm install -D @nestjs/cli @nestjs/testing typescript jest
npm install -D @types/node @types/jest ts-jest
```

## 🚀 Running the Application Locally

### Development Mode (with hot reload)

```bash
npm run start:dev
```

### Production Mode

```bash
# Build the application
npm run build

# Start in production mode
npm run start:prod
```

### Watch Mode

```bash
npm run start
```

## 🌐 Access Points

Once the application is running locally:

- **API Base URL**: http://localhost:3000
- **Swagger Documentation**: http://localhost:3000/api
- **Health Check**: http://localhost:3000 (returns "Hello World!")

## 🚂 Railway Hosting

This application is configured for deployment on **Railway**, a modern cloud platform that provides simple deployment for full-stack applications.

### Railway Deployment Features:

- **Automatic Deployments** from Git repository
- **Environment Variables** management
- **Custom Domains** support
- **PostgreSQL/MySQL** database options (for production)
- **Logs & Monitoring** built-in

### Deploy to Railway:

1. **Connect Repository**: Link your Git repository to Railway
2. **Configure Environment**: Set any required environment variables
3. **Deploy**: Railway will automatically build and deploy your application

### Railway Configuration:

- **Start Command**: `npm run start:prod`
- **Build Command**: `npm run build`
- **Port**: Railway automatically assigns and configures the port

The application will be accessible at your Railway-provided URL (e.g., `https://your-app-name.railway.app`)

## 🛠️ Local Development Commands

### Start Development Server

```bash
npm run start:dev
```

### Build Application

```bash
npm run build
```

### Run Tests

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov

# Watch mode for tests
npm run test:watch
```

### Linting & Formatting

```bash
# Lint code
npm run lint

# Format code
npm run format
```

## 🧪 Testing the API

### Using the Request File

A `request.http` file is included for testing all endpoints. Use VS Code with the REST Client extension or any HTTP client.

### Using Swagger UI

Visit http://localhost:3000/api for interactive API documentation and testing.

### Sample API Calls

#### Create String Analysis

```bash
curl -X POST http://localhost:3000/strings \
  -H "Content-Type: application/json" \
  -d '{"value": "hello world"}'
```

#### Get String Analysis

```bash
curl http://localhost:3000/strings/hello%20world
```

#### Get Palindromes

```bash
curl "http://localhost:3000/strings?palindromes_only=true&min_length=3"
```

#### Natural Language Filter

```bash
curl -X GET "http://localhost:3000/strings/filter-by-natural-language?query=palindromes%20with%20more%20than%203%20characters"
```

#### Delete String Analysis

```bash
curl -X DELETE http://localhost:3000/strings/hello%20world
```

## 📚 API Endpoints

### 🔤 String Analysis

#### Create String Analysis

```http
POST /strings
Content-Type: application/json

{
  "value": "hello world"
}
```

**Response (201 Created):**

```json
{
  "id": "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
  "value": "hello world",
  "properties": {
    "length": 11,
    "is_palindrome": false,
    "unique_characters": 8,
    "word_count": 2,
    "sha256_hash": "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
    "character_frequency": {
      "h": 1,
      "e": 1,
      "l": 3,
      "o": 2,
      " ": 1,
      "w": 1,
      "r": 1,
      "d": 1
    }
  },
  "created_at": "2025-10-22T09:04:14.123Z"
}
```

## 📚 API Endpoints

### 🔤 String Analysis

#### Create String Analysis

```http
POST /strings
Content-Type: application/json

{
  "value": "hello world"
}
```

**Response (201 Created):**

```json
{
  "id": "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
  "value": "hello world",
  "properties": {
    "length": 11,
    "is_palindrome": false,
    "unique_characters": 8,
    "word_count": 2,
    "sha256_hash": "b94d27b9934d3e08a52e52d7da7dabfac484efe37a5380ee9088f7ace2efcde9",
    "character_frequency": {
      "h": 1,
      "e": 1,
      "l": 3,
      "o": 2,
      " ": 1,
      "w": 1,
      "r": 1,
      "d": 1
    }
  },
  "created_at": "2025-10-22T09:04:14.123Z"
}
```

#### Get String Analysis by Value

```http
GET /strings/{value}
```

#### Get Palindromes

```http
GET /strings?palindromes_only=true&min_length=3&max_length=10
```

#### Natural Language Filter

```http
GET /strings/filter-by-natural-language?query=palindromes with more than 3 characters
```

#### Delete String Analysis

```http
DELETE /strings/{value}
```

**Response: 204 No Content**

## 🏗️ Project Structure

```
src/
├── entities/               # Database entities
│   └── string-analysis.entity.ts
├── strings/               # String analysis module
│   ├── dto/              # Data Transfer Objects
│   │   └── create-string-analysis.dto.ts
│   ├── strings.controller.ts
│   ├── strings.service.ts
│   └── strings.module.ts
├── app.controller.ts      # Root controller
├── app.service.ts         # Root service
├── app.module.ts          # Root module
└── main.ts               # Application entry point
```

## 🔧 Configuration

### Environment Variables

The application uses the following configuration:

- **PORT**: Application port (default: 3000)
- **NODE_ENV**: Environment mode (development/production)

### Database

- **Type**: SQLite (for local development)
- **File**: `database.sqlite` (auto-created)
- **Synchronization**: Enabled in development

## 📖 Additional Documentation

### Error Codes

- **400**: Bad Request - Invalid input data
- **404**: Not Found - String analysis not found
- **409**: Conflict - Duplicate string value
- **422**: Unprocessable Entity - Validation errors

### Natural Language Queries

Supported query patterns:

- "palindromes with more than X characters"
- "strings longer than X"
- "palindromes"
- "strings with word count X"

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support & Troubleshooting

### Common Issues

1. **Port 3000 already in use**: Change the port in `main.ts` or kill the process using port 3000
2. **Database lock errors**: Ensure only one instance is running
3. **TypeScript compilation errors**: Run `npm run build` to check for errors

### Getting Help

- Check the Swagger documentation at `/api`
- Review the `request.http` file for example requests
- Check application logs for detailed error messages

---

## Original NestJS Framework Information

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
