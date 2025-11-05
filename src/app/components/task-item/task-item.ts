import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-item',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-item.html',
  styleUrl: './task-item.css',
})
export class TaskItem {
  @Input() task!: Task;
  @Output() toggle = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<{id: number, title: string}>();

  isEditing = false;
  editTitle = '';

  ngOnInit(): void {
    this.editTitle = this.task.title;
  }

  startEdit() {
    this.isEditing = true;
    this.editTitle = this.task.title;
  }

  saveEdit() {
    if (this.editTitle.trim()) {
      this.edit.emit({id: this.task.id, title: this.editTitle.trim()});
      this.isEditing = false;
    }
  }

  cancelEdit() {
    this.isEditing = false;
    this.editTitle = this.task.title;
  }

  onToggle() {
    this.toggle.emit(this.task.id);
  }

  onDelete() {
    this.delete.emit(this.task.id);
  }
}
