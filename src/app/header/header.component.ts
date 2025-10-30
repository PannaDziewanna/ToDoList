import { Component, output } from '@angular/core';
import { NewTaskComponent } from './new-task/new-task.component';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-header',
  imports: [NewTaskComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  standalone: true,
})
export class HeaderComponent {
  taskCreated = output<Task>();

  onTaskCreate(task: Task) {
    this.taskCreated.emit(task);
  }
}
