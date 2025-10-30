import { Component, ElementRef, inject, output } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { noPastDateValidator } from '../../task-list/validators/no-past-date.validator';
import { TasksService } from '../../tasks.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-new-task',
  imports: [ReactiveFormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.scss',
  standalone: true,
})
export class NewTaskComponent {
  private tasksService = inject(TasksService);
  taskCreated = output<Task>();

  form = new FormGroup({
    newTaskName: new FormControl('', {
      validators: [Validators.required, Validators.minLength(3)],
    }),
    newTaskDate: new FormControl('', {
      validators: [Validators.required, noPastDateValidator()],
    }),
    newTaskDesc: new FormControl('', {
      validators: [],
    }),
  });

  onSubmit() {
    if (this.form.valid) {
      const formValues = this.form.value;

      this.taskCreated.emit({
        name: formValues?.newTaskName!,
        status: 'Pending',
        date: formValues?.newTaskDate!,
        description: formValues?.newTaskDesc!,
      })

      this.form.reset();
    }
  }
}
