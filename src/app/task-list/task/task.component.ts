import { Component, input, output } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss',
  standalone: true,
})
export class TaskComponent {
  task = input.required<Task>();
  taskCompleted = output<Task>();

  descVisible: boolean = false;

  onTaskCompleted(task: Task) {
    this.taskCompleted.emit(task);
  }

  toggleDescription() {
    this.descVisible = !this.descVisible;
  }
}
