# Task Manager API — NestJS

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Make sure MongoDB is running
# Local:  mongod
# Docker: docker run -d -p 27017:27017 mongo

# 3. Set env vars (or edit .env)
# MONGODB_URI=mongodb://localhost:27017/taskmanager
# JWT_SECRET=your_secret_here

# 4. Start in dev mode (auto-reload)
npm run start:dev
```

---

## API Reference — curl examples

### Auth

#### Signup
```bash
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Rohit","email":"rohit@example.com","password":"secret123"}'
```

#### Signin (get your JWT token)
```bash
curl -X POST http://localhost:3000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"rohit@example.com","password":"secret123"}'
```
> Copy the `access_token` from the response. Use it as `Bearer <token>` below.

---

### Tasks (all require JWT)

#### Create a task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{"title":"Build NestJS project","description":"Complete task manager API"}'
```

#### Get all tasks
```bash
curl http://localhost:3000/api/tasks \
  -H "Authorization: Bearer <YOUR_TOKEN>"
```

#### Get task by ID
```bash
curl http://localhost:3000/api/tasks/<TASK_ID> \
  -H "Authorization: Bearer <YOUR_TOKEN>"
```

#### Update task (partial)
```bash
curl -X PATCH http://localhost:3000/api/tasks/<TASK_ID> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{"status":"IN_PROGRESS"}'
```

#### Delete task
```bash
curl -X DELETE http://localhost:3000/api/tasks/<TASK_ID> \
  -H "Authorization: Bearer <YOUR_TOKEN>"
```

---

## Project Structure

```
src/
├── main.ts                     ← bootstrap, ValidationPipe setup
├── app.module.ts               ← root module, MongoDB connection
├── tasks/
│   ├── tasks.module.ts         ← registers schema, controller, service
│   ├── tasks.controller.ts     ← route handlers (@Get, @Post etc)
│   ├── tasks.service.ts        ← business logic, DB queries
│   ├── task.schema.ts          ← Mongoose schema with @Prop decorators
│   ├── dto/
│   │   ├── create-task.dto.ts  ← validation for POST body
│   │   └── update-task.dto.ts  ← validation for PATCH body
│   └── enums/
│       └── task-status.enum.ts ← OPEN | IN_PROGRESS | DONE
└── auth/
    ├── auth.module.ts          ← JwtModule, PassportModule config
    ├── auth.controller.ts      ← /signup, /signin routes
    ├── auth.service.ts         ← bcrypt hashing, JWT generation
    ├── auth.dto.ts             ← SignupDto, SigninDto
    ├── user.schema.ts          ← User Mongoose schema
    └── jwt.strategy.ts         ← validates JWT, sets req.user
```

## Key Concepts Demonstrated

| Concept | Where used |
|---|---|
| Module | app.module.ts, tasks.module.ts, auth.module.ts |
| Controller | tasks.controller.ts, auth.controller.ts |
| Service + @Injectable | tasks.service.ts, auth.service.ts |
| DTO + class-validator | create-task.dto.ts, update-task.dto.ts, auth.dto.ts |
| Mongoose Schema | task.schema.ts, user.schema.ts |
| JWT Guard | @UseGuards(AuthGuard('jwt')) in tasks.controller.ts |
| Passport Strategy | jwt.strategy.ts |
| Global ValidationPipe | main.ts |
| Exception handling | NotFoundException, ForbiddenException, ConflictException |
| Dependency Injection | constructor(private tasksService: TasksService) |
