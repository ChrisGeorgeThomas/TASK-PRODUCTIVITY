import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: Task[] = JSON.parse(localStorage.getItem('tasks') || '[]');
  private tasksSubject = new BehaviorSubject<Task[]>(this.tasks);
  public tasks$ = this.tasksSubject.asObservable();
  private nextId = this.getNextId();

  getTasks(): Task[] {
    return this.tasks;
  }

  getTasks$(): Observable<Task[]> {
    return this.tasks$;
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }

  addTask(task: Omit<Task, 'id'>): Task {
    const newTask: Task = {
      ...task,
      id: this.nextId++
    };
    this.tasks.push(newTask);
    this.updateTasks();
    return newTask;
  }

  updateTask(id: number, updatedTask: Partial<Task>): Task | undefined {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      Object.assign(task, updatedTask);
      this.updateTasks();
    }
    return task;
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.updateTasks();
  }

  updateTaskStatus(taskId: number, status: 'Pending' | 'In Progress' | 'Completed'): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.status = status;
      this.updateTasks();
    }
  }

  getTasksByStatus(status: string): Task[] {
    return this.tasks.filter(t => t.status === status);
  }

  getTasksByCategory(category: string): Task[] {
    return this.tasks.filter(t => t.category === category);
  }

  getTasksByPriority(priority: string): Task[] {
    return this.tasks.filter(t => t.priority === priority);
  }

  private getNextId(): number {
    return this.tasks.length > 0 
      ? Math.max(...this.tasks.map(t => t.id)) + 1 
      : 1;
  }

  private updateTasks(): void {
    this.saveToLocalStorage();
    this.tasksSubject.next([...this.tasks]);
  }

  private saveToLocalStorage(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}