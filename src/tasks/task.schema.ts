// task.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Task extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({
    default: 'OPEN',
    enum: ['OPEN', 'IN_PROGRESS', 'DONE'],
  })
  status: string;
}

export const TaskSchema = SchemaFactory.createForClass(Task);