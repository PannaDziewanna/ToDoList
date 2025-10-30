import { Component, inject } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { FiltersComponent } from './filters/filters.component';
import { TaskListComponent } from './task-list/task-list.component';
import { TasksService } from './tasks.service';
import { Task } from './models/task.model';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, FiltersComponent, TaskListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true,
})
export class AppComponent {
  private tasksService = inject(TasksService);

  filteredTasks = this.tasksService.filteredTasks;

  onNameChange(name: string) {
    this.tasksService.updateFilters({ name });
  }

  onDateChange(date: string) {
    this.tasksService.updateFilters({ date });
  }

  onStatusChange(status: string) {
    this.tasksService.updateFilters({ status });
  }

  onTaskCompleted(task: Task) {
    this.tasksService.updateTaskStatus(
      task,
      task.status === 'Completed' ? 'Planned' : 'Completed'
    );
  }

  onTaskCreate(task: Task) {
    this.tasksService.addTask(task);
  }
}
