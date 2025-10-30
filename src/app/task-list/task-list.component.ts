import { Component, input, output } from '@angular/core';
import { TaskComponent } from './task/task.component';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-task-list',
  imports: [TaskComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
  standalone: true,
})
export class TaskListComponent {
  tasks = input.required<Task[]>();
  taskCompleted = output<Task>();

  onTaskCompleted(task: Task) {
    this.taskCompleted.emit(task);
  }
}
