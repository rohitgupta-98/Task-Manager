// tasks/tasks.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { Task, TaskSchema } from './task.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Task.name, schema: TaskSchema }
    ])
  ],
  controllers: [TasksController],  // handles HTTP routes
  providers: [TasksService],       // injectable services
  exports: [TasksService],         // share with other modules
})
export class TasksModule {}