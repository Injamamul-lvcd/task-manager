import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

export type FilterType = 'all' | 'active' | 'completed';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
    private tasks: Task[] = [];
    private currentFilter: FilterType = 'all';
   

  constructor() {
    const storedTasks = localStorage.getItem('tasks');
    this.tasks = storedTasks ? JSON.parse(storedTasks) : [];
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  addTask(title: string): void {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false
    };
    this.tasks.push(newTask);
    this.save();
  }

  toggleTask(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.save();
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.save();
  }

  clearCompleted(): void {
    this.tasks = this.tasks.filter(t => !t.completed);
    this.save();
  }

  editTask(id: number, newTitle: string): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.title = newTitle;
      this.save();
    }
  }

  setFilter(filter: FilterType): void {
    this.currentFilter = filter;
  }

  getFilteredTasks(): Task[] {
    switch (this.currentFilter) {
      case 'active':
        return this.tasks.filter(t => !t.completed);
      case 'completed':
        return this.tasks.filter(t => t.completed);
      default:
        return this.tasks;
    }
  }

  private save(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
