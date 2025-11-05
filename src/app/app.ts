import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskInput } from './components/task-input/task-input';
import { TaskList } from './components/task-list/task-list';

@Component({
  selector: 'app-root',
  imports: [CommonModule, TaskInput, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
