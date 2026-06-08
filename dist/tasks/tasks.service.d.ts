import { Model } from 'mongoose';
import { Task } from './task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
export declare class TasksService {
    private taskModel;
    constructor(taskModel: Model<Task>);
    getAllTasks(): Promise<Task[]>;
    getTaskById(id: string): Promise<Task>;
    createTask(dto: CreateTaskDto): Promise<Task>;
    updateStatus(id: string, status: string): Promise<Task>;
    deleteTask(id: string): Promise<void>;
}
