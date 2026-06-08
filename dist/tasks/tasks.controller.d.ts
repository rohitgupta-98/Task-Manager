import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
export declare class TasksController {
    private tasksService;
    constructor(tasksService: TasksService);
    getAllTasks(): Promise<import("./task.schema").Task[]>;
    getTaskById(id: string): Promise<import("./task.schema").Task>;
    createTask(createTaskDto: CreateTaskDto): Promise<import("./task.schema").Task>;
    updateStatus(id: string, status: string): Promise<import("./task.schema").Task>;
    deleteTask(id: string): Promise<void>;
}
