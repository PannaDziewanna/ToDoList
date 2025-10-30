import { computed, Injectable, signal } from '@angular/core';
import { Filter } from './models/filter.model';
import { Task } from './models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  tasks = signal<Task[]>([
    {
      name: 'Zrobić zakupy spożywcze',
      status: 'Completed',
      date: '2025-05-01',
      description: 'Muszę kupić mleko, mąkę i jajka.',
    },
    {
      name: 'Opłacić rachunki',
      status: 'Pending',
      date: '2025-05-10',
      description: 'Tylko nie odkładaj tego na inny dzień!',
    },
    {
      name: 'Urodziny mamy',
      status: 'Planned',
      date: '2025-05-15',
      description: 'Kupić kwiaty i tort.',
    },
  ]);

  updateTaskStatus(updatedTask: Task, newStatus: string) {
    this.tasks.update((tasks) => {
      return tasks.map((task) => {
        if (task.name === updatedTask.name) {
          return {...task, status: newStatus}
        }
        return task
      })
    })
  }

  filters = signal<Filter>({
    name: '',
    status: '',
    date: '',
  });

  updateFilters(newFilters: Partial<{ name: string; status: string; date: string }>) {
    this.filters.update((f) => ({ ...f, ...newFilters }));
  }

  filteredTasks = computed(() => {
    const filters = this.filters();

    return this.tasks().filter((task) => {
      const matchesName = this.isNameMatched(filters, task)
      const matchesStatus = this.isStatusMatched(filters, task)
      const matchesDate = this.isDateMatched(filters, task)

      return matchesName && matchesStatus && matchesDate;
    });
  });

  isNameMatched(filters: Filter, task: Task) {
    return filters.name === '' || task.name.toLowerCase().includes(filters.name.toLowerCase());
  }

  isStatusMatched(filters: Filter, task: Task) {
    return !filters.status || task.status === filters.status;
  }

  isDateMatched(filters: Filter, task: Task) {
    return !filters.date || task.date === filters.date;
  }

  addTask(taskData: Task){
    this.tasks.update((prevTasks) => 
    [...prevTasks,
      {
        name: taskData.name,
        status: taskData.status,
        date: taskData.date,
        description: taskData.description
      }
    ]);
  }
}
