// tasks/tasks.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task } from './task.schema';
import { CreateTaskDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<Task>
  ) {}

  async getAllTasks(): Promise<Task[]> {
    return this.taskModel.find().exec();
  }

  async getTaskById(id: string): Promise<Task> {
    const task = await this.taskModel.findById(id);
    if (!task) {
      throw new NotFoundException(`Task ${id} not found`);
    }
    return task;
  }

  async createTask(dto: CreateTaskDto): Promise<Task> {
    const task = new this.taskModel({
      ...dto,
      status: 'OPEN',
    });
    return task.save();
  }

  async updateStatus(id: string, status: string): Promise<Task> {
    const task = await this.getTaskById(id);
    task.status = status;
    return task.save();
  }

  async deleteTask(id: string): Promise<void> {
    await this.taskModel.findByIdAndDelete(id);
  }
}