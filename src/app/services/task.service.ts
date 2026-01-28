import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private mockTasks: Task[] = [
    {
      id: 1,
      title: 'Complete Project Proposal',
      description: 'Finish and submit the Q1 project proposal to the team lead',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2026-02-15',
      category: 'Work'
    },
    {
      id: 2,
      title: 'Buy Groceries',
      description: 'Milk, eggs, bread, and vegetables',
      status: 'Pending',
      priority: 'Medium',
      dueDate: '2026-01-30',
      category: 'Shopping'
    },
    {
      id: 3,
      title: 'Doctor Appointment',
      description: 'Annual checkup with Dr. Smith',
      status: 'Pending',
      priority: 'High',
      dueDate: '2026-02-10',
      category: 'Health'
    },
    {
      id: 4,
      title: 'Review Code Pull Requests',
      description: 'Review and approve pending PRs from team members',
      status: 'Pending',
      priority: 'Medium',
      dueDate: '2026-01-29',
      category: 'Work'
    },
    {
      id: 5,
      title: 'Pay Monthly Bills',
      description: 'Electricity, internet, and insurance payments',
      status: 'Completed',
      priority: 'High',
      dueDate: '2026-01-28',
      category: 'Finance'
    }
  ];

  private tasks: Task[] = JSON.parse(localStorage.getItem('tasks') || JSON.stringify(this.mockTasks));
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