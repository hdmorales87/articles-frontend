# Articles Frontend

Angular frontend application for managing articles with full CRUD functionality. This project follows modern Angular best practices with clean architecture, SOLID principles, and reactive programming patterns.

## 🏗️ Architecture

### Clean Architecture with Feature Modules

The project follows a **Clean Architecture** approach with clear separation of concerns:

```
src/app/
├── core/           # Global services (ConfigService)
├── features/       # Feature modules
│   └── articles/   # Article management feature
│       ├── components/  # UI components
│       ├── facade/     # Business logic layer
│       ├── models/     # Data models
│       ├── pages/      # Container components
│       └── services/  # API services
└── shared/         # Shared components (empty for now)
```

### Design Patterns Used

#### 1. Facade Pattern
```typescript
@Injectable({ providedIn: 'root' })
export class ArticleFacade {
  articles$ = new BehaviorSubject<Article[]>([]);
  // Encapsulates business logic and state management
}
```

#### 2. Observer Pattern
```typescript
// Reactive state management with BehaviorSubject
articles$ = new BehaviorSubject<Article[]>([]);
// Components subscribe to data changes
```

#### 3. Service Layer Pattern
```typescript
@Injectable({ providedIn: 'root' })
export class ArticleService {
  // Abstracts HTTP communication with the API
}
```

#### 4. Container/Presentation Pattern
- **Container**: `ArticleContainer` - Business logic and data orchestration
- **Presentation**: `ArticleListComponent` - Pure UI component

## 📋 SOLID Principles

### ✅ Single Responsibility Principle (SRP)
- `ArticleService`: Only handles HTTP communication
- `ArticleFacade`: Only manages state and business logic
- `ArticleListComponent`: Only handles UI presentation
- `ArticleContainer`: Only orchestrates data flow

### ✅ Open/Closed Principle (OCP)
- Injectable services allow extension without modification
- ConfigService enables configuration changes without code changes

### ✅ Liskov Substitution Principle (LSP)
- Consistent interfaces throughout the application
- Components can be replaced with similar implementations

### ✅ Interface Segregation Principle (ISP)
- Specific interfaces like `Article` vs generic ones
- Well-defined service responsibilities

### ✅ Dependency Inversion Principle (DIP)
- Constructor dependency injection
- High-level modules depend on abstractions (`ConfigService`)

## 🔄 Additional Patterns

### Reactive Programming
```typescript
// RxJS for stream-based data handling
this.service.list().subscribe(data => this.articles$.next(data));
```

### Immutable State
```typescript
// Spread operator for immutability
this.update.emit({ article: { ...this.newArticle }, id: this.editingId });
```

### Configuration Management
```typescript
// Centralized configuration
this.configService.getApiUrl() + this.configService.getArticlesEndpoint()
```

## 🎨 UI Patterns

### Component-Based Architecture
- Standalone, reusable components
- Input/Output communication pattern

### Form Validation Pattern
- Template-driven forms with declarative validation
- Real-time visual feedback

## 🚀 Features

- **Full CRUD Operations**: Create, Read, Update, Delete articles
- **Form Validation**: Client-side validation with visual feedback
- **Responsive Design**: Bootstrap-based responsive UI
- **State Management**: Reactive state with RxJS
- **Error Handling**: Proper error handling and user feedback
- **Type Safety**: Full TypeScript implementation

## 🛠️ Technology Stack

- **Angular 21.2.8** - Modern Angular framework
- **TypeScript** - Type-safe JavaScript
- **RxJS** - Reactive programming
- **Bootstrap 5.3.3** - UI framework
- **Angular Forms** - Form handling and validation

## 📡 API Integration

The application integrates with a FastAPI backend running on `localhost:8000`:

- **GET** `/articles` - List all articles
- **POST** `/articles` - Create new article
- **PUT** `/articles/{id}` - Update article
- **DELETE** `/articles/{id}` - Delete article

## 🔧 Configuration

Configuration is managed through `ConfigService` and `public/config.json`:

```json
{
  "apiUrl": "http://localhost:8000",
  "articlesEndpoint": "/articles"
}
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Docker Deployment

This project includes Docker configuration for containerized deployment.

### Prerequisites

- Docker installed on your system
- Docker Compose installed on your system

### Docker Commands

#### Build and run with Docker Compose

```bash
# Build and start the container
docker-compose up --build

# Run in detached mode (background)
docker-compose up -d --build

# Stop the container
docker-compose down

# View logs
docker-compose logs -f
```

#### Manual Docker commands

```bash
# Build the Docker image
docker build -t articles-frontend:latest .

# Run the container
docker run -p 80:80 --name articles-frontend articles-frontend:latest

# Stop and remove the container
docker stop articles-frontend
docker rm articles-frontend
```

### Environment Variables

The application supports the following environment variables:

- `NODE_ENV`: Set to `production` for production builds
- `ARTICLES_API_URL`: Backend API URL (default: `http://localhost:8000`)
- `ARTICLES_ENDPOINT`: API endpoint path (default: `/articles`)

### Container Configuration

- **Port**: The container exposes port 80
- **Web Server**: Uses nginx for serving the built Angular application
- **Build Process**: Multi-stage build for optimized production image
- **Restart Policy**: `unless-stopped` for automatic restarts

### Accessing the Application

Once the container is running, access the application at:
- `http://localhost:80` (Docker)
- `http://localhost:4200` (Development server)

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
