import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { PriorityFilterPipe } from '../../pipes/priority-filter.pipe';
import { CategoryFilterPipe } from '../../pipes/category-filter.pipe';
import { StatusFilterPipe } from '../../pipes/status-filter.pipe';
import { SearchFilterPipe } from '../../pipes/search-filter.pipe';
import { TaskSortPipe } from '../../pipes/task-sort.pipe';
import { HighlightOverdueDirective } from '../../directives/highlight-overdue.directive';
import { HighlightPriorityDirective } from '../../directives/highlight-priority.directive';

@Component({
  selector: 'app-task-list',
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    MatTooltipModule,
    MatInputModule,
    MatSnackBarModule,
    PriorityFilterPipe,
    CategoryFilterPipe,
    StatusFilterPipe,
    SearchFilterPipe,
    TaskSortPipe,
    HighlightOverdueDirective,
    HighlightPriorityDirective
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  allTasks: Task[] = [];
  tasks: Task[] = [];
  displayedColumns: string[] = ['title', 'status', 'priority', 'category', 'dueDate', 'actions'];
  
  filterStatus: string = '';
  filterPriority: string = '';
  filterCategory: string = '';
  searchTerm: string = '';
  sortBy: 'date' | 'priority' | 'title' = 'date';
  
  statuses = ['Pending', 'In Progress', 'Completed'];
  priorities = ['Low', 'Medium', 'High'];
  categories = ['Work', 'Personal', 'Shopping', 'Health', 'Finance'];

  constructor(private taskService: TaskService, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.tasks$.subscribe(tasks => {
      this.allTasks = tasks;
      this.applyFilters();
    });
  }

  applyFilters(): void {
    let filtered = this.allTasks;

    // Apply status filter
    if (this.filterStatus) {
      filtered = filtered.filter(t => t.status === this.filterStatus);
    }

    // Apply priority filter
    if (this.filterPriority) {
      filtered = filtered.filter(t => t.priority === this.filterPriority);
    }

    // Apply category filter
    if (this.filterCategory) {
      filtered = filtered.filter(t => t.category === this.filterCategory);
    }

    // Apply search filter
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(t => 
        t.title.toLowerCase().includes(term) ||
        t.description.toLowerCase().includes(term) ||
        t.category.toLowerCase().includes(term)
      );
    }

    // Apply sort
    const sortedTasks = this.getSortedTasks(filtered);
    this.tasks = sortedTasks;
  }

  getSortedTasks(tasks: Task[]): Task[] {
    const tasksCopy = [...tasks];

    switch (this.sortBy) {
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

  onFilterChange(): void {
    this.applyFilters();
  }

  clearFilters(): void {
    this.filterStatus = '';
    this.filterPriority = '';
    this.filterCategory = '';
    this.searchTerm = '';
    this.applyFilters();
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'Pending': return 'accent';
      case 'In Progress': return 'warn';
      case 'Completed': return 'primary';
      default: return '';
    }
  }

  getPriorityColor(priority: string): string {
    switch(priority) {
      case 'Low': return '#81c784';
      case 'Medium': return '#ffb74d';
      case 'High': return '#ef5350';
      default: return '#757575';
    }
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id);
      this.snackBar.open('Task deleted', 'Undo', { duration: 3000 }).onAction().subscribe(() => {
        // undo not implemented — show a notice
        this.snackBar.open('Undo not implemented', '', { duration: 1200 });
      });
    }
  }

  updateStatus(taskId: number, newStatus: string): void {
    this.taskService.updateTaskStatus(taskId, newStatus as 'Pending' | 'In Progress' | 'Completed');
  }

  isOverdue(task: Task): boolean {
    const dueDate = new Date(task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today && task.status !== 'Completed';
  }
}
