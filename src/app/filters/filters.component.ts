import { Component, output } from '@angular/core';

@Component({
  selector: 'app-filters',
  imports: [],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
  standalone: true
})
export class FiltersComponent {

nameChanged = output<string>();
dateChanged = output<string>();
statusChanged = output<string>();

onNameChange(event: any) {
  this.nameChanged.emit(event.target.value);
  }

onDateChange(event: any) {
    this.dateChanged.emit(event.target.value);
  }

onStatusChange(event: any) {
  this.statusChanged.emit(event.target.value);
  }

}
