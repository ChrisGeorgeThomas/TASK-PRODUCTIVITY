import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task.model';

@Pipe({
  name: 'categoryFilter',
  standalone: true
})
export class CategoryFilterPipe implements PipeTransform {
  transform(tasks: Task[], category: string | null): Task[] {
    if (!category || category === 'All') {
      return tasks;
    }
    return tasks.filter(task => task.category === category);
  }
}
