import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { TaskList } from '../task-list/task-list';

@Component({
  selector: 'app-task-form',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressBarModule,
    MatSnackBarModule,
    TaskList
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm implements OnInit {
  taskForm!: FormGroup;
  editingTaskId: number | null = null;
  isEditMode = false;
  showValidationErrors = false;

  statuses = ['Pending', 'In Progress', 'Completed'];
  priorities = ['Low', 'Medium', 'High'];
  categories = ['Work', 'Personal', 'Shopping', 'Health', 'Finance'];

  // For progress tracking
  titleCharCount = 0;
  descriptionCharCount = 0;
  maxTitleChars = 100;
  maxDescriptionChars = 500;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.editingTaskId = parseInt(id, 10);
        this.isEditMode = true;
        this.loadTask();
      }
    });

    // Update character counters
    this.taskForm.get('title')?.valueChanges.subscribe(value => {
      this.titleCharCount = value?.length || 0;
    });

    this.taskForm.get('description')?.valueChanges.subscribe(value => {
      this.descriptionCharCount = value?.length || 0;
    });
  }

  initializeForm(): void {
    this.taskForm = this.fb.group({
      title: ['', [
        Validators.required, 
        Validators.minLength(3),
        Validators.maxLength(this.maxTitleChars)
      ]],
      description: ['', [
        Validators.required, 
        Validators.minLength(5),
        Validators.maxLength(this.maxDescriptionChars)
      ]],
      status: ['Pending', Validators.required],
      priority: ['Medium', Validators.required],
      dueDate: ['', Validators.required],
      category: ['Work', Validators.required]
    });
  }

  loadTask(): void {
    if (this.editingTaskId) {
      const task = this.taskService.getTaskById(this.editingTaskId);
      if (task) {
        this.taskForm.patchValue({
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          dueDate: task.dueDate,
          category: task.category
        });
        this.titleCharCount = task.title.length;
        this.descriptionCharCount = task.description.length;
      }
    }
  }

  onSubmit(): void {
    this.showValidationErrors = true;
    
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;

      if (this.isEditMode && this.editingTaskId) {
        this.taskService.updateTask(this.editingTaskId, formValue);
        this.snackBar.open('Task updated', 'Close', { duration: 2400 });
      } else {
        this.taskService.addTask(formValue);
        this.snackBar.open('Task created', 'Close', { duration: 2400 });
      }

      this.router.navigate(['/tasks']);
    }
  }

  onCancel(): void {
    this.router.navigate(['/tasks']);
  }

  getErrorMessage(fieldName: string): string {
    const control = this.taskForm.get(fieldName);
    if (!control || !control.errors) return '';

    if (control.errors['required']) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (control.errors['minlength']) {
      const required = control.errors['minlength'].requiredLength;
      return `${fieldName} must be at least ${required} characters`;
    }
    if (control.errors['maxlength']) {
      const max = control.errors['maxlength'].requiredLength;
      return `${fieldName} must not exceed ${max} characters`;
    }
    return '';
  }

  getTitleProgress(): number {
    return (this.titleCharCount / this.maxTitleChars) * 100;
  }

  getDescriptionProgress(): number {
    return (this.descriptionCharCount / this.maxDescriptionChars) * 100;
  }

  isFormValid(): boolean {
    return this.taskForm.valid;
  }

  getFormProgress(): number {
    const totalFields = 6;
    let filledFields = 0;

    if (this.taskForm.get('title')?.value) filledFields++;
    if (this.taskForm.get('description')?.value) filledFields++;
    if (this.taskForm.get('status')?.value) filledFields++;
    if (this.taskForm.get('priority')?.value) filledFields++;
    if (this.taskForm.get('dueDate')?.value) filledFields++;
    if (this.taskForm.get('category')?.value) filledFields++;

    return (filledFields / totalFields) * 100;
  }
}
