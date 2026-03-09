import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task.model';

@Pipe({
  name: 'statusFilter',
  standalone: true
})
export class StatusFilterPipe implements PipeTransform {
  transform(tasks: Task[], status: string | null): Task[] {
    if (!status || status === 'All') {
      return tasks;
    }
    return tasks.filter(task => task.status === status);
  }
}
