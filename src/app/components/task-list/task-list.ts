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

@Component({
  selector: 'app-task-list',
  imports: [
    CommonModule,
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    MatTooltipModule
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  tasks: Task[] = [];
  displayedColumns: string[] = ['title', 'status', 'priority', 'category', 'dueDate', 'actions'];
  filterStatus: string = '';
  
  statuses = ['Pending', 'In Progress', 'Completed'];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.tasks$.subscribe(tasks => {
      if (this.filterStatus) {
        this.tasks = tasks.filter(t => t.status === this.filterStatus);
      } else {
        this.tasks = tasks;
      }
    });
  }

  onFilterChange(status: string): void {
    this.filterStatus = status;
    this.loadTasks();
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
      case 'Low': return '#4CAF50';
      case 'Medium': return '#FF9800';
      case 'High': return '#F44336';
      default: return '#666';
    }
  }

  deleteTask(id: number): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id);
    }
  }

  updateStatus(taskId: number, newStatus: string): void {
    this.taskService.updateTaskStatus(taskId, newStatus as 'Pending' | 'In Progress' | 'Completed');
  }
}
