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
    MatFormFieldModule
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
    private taskService: TaskService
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
      this.router.navigate(['/tasks']);
    }
  }
}
