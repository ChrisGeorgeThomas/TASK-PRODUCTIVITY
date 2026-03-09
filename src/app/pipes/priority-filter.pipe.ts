import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task.model';

@Pipe({
  name: 'priorityFilter',
  standalone: true
})
export class PriorityFilterPipe implements PipeTransform {
  transform(tasks: Task[], priority: string | null): Task[] {
    if (!priority || priority === 'All') {
      return tasks;
    }
    return tasks.filter(task => task.priority === priority);
  }
}
