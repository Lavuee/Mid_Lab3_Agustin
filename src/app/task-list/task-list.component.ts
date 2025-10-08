import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  selectedTasks: number[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.tasks = this.taskService.getTasks();
  }

  /** ✅ Combined behavior:
   *  - Toggles completion
   *  - Adds/removes from selected list for deletion
   */
  toggleSelection(taskId: number): void {
    this.taskService.toggleTask(taskId); // mark as completed/uncompleted

    if (this.selectedTasks.includes(taskId)) {
      this.selectedTasks = this.selectedTasks.filter(id => id !== taskId);
    } else {
      this.selectedTasks.push(taskId);
    }

    this.loadTasks();
  }

  /** ✅ Delete selected (completed) tasks */
  deleteSelected(): void {
    this.taskService.deleteSelectedTasks(this.selectedTasks);
    this.selectedTasks = [];
    this.loadTasks();
  }

  get totalTasks(): number {
    return this.taskService.getTotalTasks();
  }

  get completedTasks(): number {
    return this.taskService.getCompletedTasks();
  }

  get remainingTasks(): number {
    return this.taskService.getRemainingTasks();
  }
}
