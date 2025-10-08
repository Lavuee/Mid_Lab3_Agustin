import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  tasks: Task[] = [];
  selectedTasks: number[] = [];

  constructor(private taskService: TaskService) {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.taskService.getTasks();
  }

  toggleSelection(taskId: number) {
    if (this.selectedTasks.includes(taskId)) {
      this.selectedTasks = this.selectedTasks.filter(id => id !== taskId);
    } else {
      this.selectedTasks.push(taskId);
    }
  }

  deleteSelected() {
    this.taskService.deleteSelectedTasks(this.selectedTasks);
    this.selectedTasks = [];
    this.loadTasks();
  }
}
