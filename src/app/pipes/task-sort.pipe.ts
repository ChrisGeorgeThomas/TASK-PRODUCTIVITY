import { Pipe, PipeTransform } from '@angular/core';
import { Task } from '../models/task.model';

@Pipe({
  name: 'taskSort',
  standalone: true
})
export class TaskSortPipe implements PipeTransform {
  transform(tasks: Task[], sortBy: 'date' | 'priority' | 'title' = 'date'): Task[] {
    if (!tasks || tasks.length === 0) {
      return tasks;
    }

    const tasksCopy = [...tasks];

    switch (sortBy) {
      case 'priority':
        const priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
        return tasksCopy.sort((a, b) => 
          (priorityOrder[a.priority as keyof typeof priorityOrder] || 4) - 
          (priorityOrder[b.priority as keyof typeof priorityOrder] || 4)
        );

      case 'title':
        return tasksCopy.sort((a, b) => a.title.localeCompare(b.title));

      case 'date':
      default:
        return tasksCopy.sort((a, b) => 
          new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
        );
    }
  }
}
