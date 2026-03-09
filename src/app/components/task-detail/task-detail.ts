import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HighlightPriorityDirective } from '../../directives/highlight-priority.directive';
import { HighlightOverdueDirective } from '../../directives/highlight-overdue.directive';

@Component({
  selector: 'app-task-detail',
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatProgressBarModule,
    MatDividerModule,
    MatSnackBarModule,
    HighlightPriorityDirective,
    HighlightOverdueDirective
  ],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail implements OnInit {
  task: Task | undefined;
  statuses = ['Pending', 'In Progress', 'Completed'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.task = this.taskService.getTaskById(parseInt(id, 10));
      }
    });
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

  getPriorityIcon(priority: string): string {
    switch(priority) {
      case 'Low': return 'low_priority';
      case 'Medium': return 'priority_medium';
      case 'High': return 'priority_high';
      default: return 'priority';
    }
  }

  updateStatus(newStatus: string): void {
    if (this.task) {
      this.taskService.updateTaskStatus(this.task.id, newStatus as 'Pending' | 'In Progress' | 'Completed');
      this.task.status = newStatus as 'Pending' | 'In Progress' | 'Completed';
    }
  }

  goBack(): void {
    this.router.navigate(['/tasks']);
  }

  deleteTask(): void {
    if (this.task && confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(this.task.id);
      this.snackBar.open('Task deleted', 'Close', { duration: 2400 });
      this.router.navigate(['/tasks']);
    }
  }

  isOverdue(): boolean {
    if (!this.task) return false;
    const dueDate = new Date(this.task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today && this.task.status !== 'Completed';
  }

  getDaysUntilDue(): number {
    if (!this.task) return 0;
    const dueDate = new Date(this.task.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  getCompletionPercentage(): number {
    if (!this.task) return 0;
    if (this.task.status === 'Completed') return 100;
    if (this.task.status === 'In Progress') return 66;
    return 33;
  }

  getDueDateStatus(): string {
    if (!this.task) return '';
    const days = this.getDaysUntilDue();
    if (this.task.status === 'Completed') return 'Completed';
    if (days < 0) return `${Math.abs(days)} days overdue`;
    if (days === 0) return 'Due today';
    return `${days} days remaining`;
  }
}
