"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`\n🚀 Task Manager API is running on: http://localhost:${port}/api`);
    console.log(`\n📋 Available routes:`);
    console.log(`   POST   /api/auth/signup`);
    console.log(`   POST   /api/auth/signin`);
    console.log(`   GET    /api/tasks          (JWT required)`);
    console.log(`   POST   /api/tasks          (JWT required)`);
    console.log(`   GET    /api/tasks/:id      (JWT required)`);
    console.log(`   PATCH  /api/tasks/:id      (JWT required)`);
    console.log(`   DELETE /api/tasks/:id      (JWT required)\n`);
}
bootstrap();
//# sourceMappingURL=main.js.map