import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { FiltersComponent } from './filters/filters.component';
import { TaskListComponent } from './task-list/task-list.component';
import { TasksService } from './tasks.service';
import { Task } from './models/task.model';

// Mock TasksService
class MockTasksService {
  filteredTasks = () => [
    { description: '1', name: 'Test Task', status: 'Planned', date: '2025-10-30' } as Task,
  ];

  updateFilters = jasmine.createSpy('updateFilters');
  updateTaskStatus = jasmine.createSpy('updateTaskStatus');
  addTask = jasmine.createSpy('addTask');
}

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;
  let tasksService: MockTasksService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, HeaderComponent, FiltersComponent, TaskListComponent],
      providers: [{ provide: TasksService, useClass: MockTasksService }],
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    tasksService = TestBed.inject(TasksService) as unknown as MockTasksService;
    fixture.detectChanges();
  });

  it('should have filteredTasks populated from service', () => {
    const tasks = component.filteredTasks();
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks[0].name).toBe('Test Task');
  });

  it('should call updateFilters on name change', () => {
    component.onNameChange('New Name');
    expect(tasksService.updateFilters).toHaveBeenCalledWith({ name: 'New Name' });
  });

  it('should call updateFilters on date change', () => {
    component.onDateChange('2025-10-31');
    expect(tasksService.updateFilters).toHaveBeenCalledWith({ date: '2025-10-31' });
  });

  it('should call updateFilters on status change', () => {
    component.onStatusChange('Completed');
    expect(tasksService.updateFilters).toHaveBeenCalledWith({ status: 'Completed' });
  });

  it('should toggle task status on task completed', () => {
    const task: Task = { description: '1', name: 'Task', status: 'Planned', date: '2025-10-30' };
    component.onTaskCompleted(task);
    expect(tasksService.updateTaskStatus).toHaveBeenCalledWith(task, 'Completed');

    task.status = 'Completed';
    component.onTaskCompleted(task);
    expect(tasksService.updateTaskStatus).toHaveBeenCalledWith(task, 'Planned');
  });

  it('should call addTask on task create', () => {
    const newTask: Task = { name: 'New Task', status: 'Planned', date: '2025-11-01', description: '1' };
    component.onTaskCreate(newTask);
    expect(tasksService.addTask).toHaveBeenCalledWith(newTask);
  });
});
