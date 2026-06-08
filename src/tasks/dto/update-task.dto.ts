import { IsString, IsOptional, IsEnum, MinLength, MaxLength } from 'class-validator';
import { TaskStatus } from '../enums/task-status.enum';

// All fields are optional for PATCH (partial update)
export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsEnum(TaskStatus, {
    message: 'Status must be OPEN, IN_PROGRESS, or DONE',
  })
  status?: TaskStatus;
}
