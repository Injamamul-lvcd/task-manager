import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService, FilterType } from '../../services/task';
import { Task } from '../../models/task.model';
import { TaskItem } from '../task-item/task-item';
import { Filter } from '../filter/filter';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule, TaskItem, Filter],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
    tasks: Task[] = [];
    filteredTasks: Task[] = [];
    searchTerm: string = 'Injamamul Hoque';

    get hasCompletedTasks(): boolean {
      return this.tasks && this.tasks.some(t => t.completed);
    }

  constructor(private taskService: TaskService) {}

  get remainingTasksCount(): number {
    return this.tasks.filter(t => !t.completed).length;
  }

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.taskService.getTasks();
    this.filteredTasks = this.taskService.getFilteredTasks();
  }

  toggle(id: number) {
    this.taskService.toggleTask(id);
    this.loadTasks();
  }

  delete(id: number) {
    this.taskService.deleteTask(id);
    this.loadTasks();
  }

  edit(data: {id: number, title: string}) {
    this.taskService.editTask(data.id, data.title);
    this.loadTasks();
  }

  onFilterChange(filter: FilterType) {
    this.taskService.setFilter(filter);
    this.filteredTasks = this.taskService.getFilteredTasks();
  }

  clearCompleted() {
    this.taskService.clearCompleted();
    this.loadTasks();
  }
}
