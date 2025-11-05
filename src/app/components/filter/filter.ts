import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export type FilterType = 'all' | 'active' | 'completed';

@Component({
  selector: 'app-filter',
  imports: [CommonModule],
  templateUrl: './filter.html',
  styleUrl: './filter.css',
})
export class Filter {
  @Output() filterChange = new EventEmitter<FilterType>();

  currentFilter: FilterType = 'all';

  setFilter(filter: FilterType) {
    this.currentFilter = filter;
    this.filterChange.emit(filter);
  }

  getFilterCount(tasks: any[], filter: FilterType): number {
    switch (filter) {
      case 'all':
        return tasks.length;
      case 'active':
        return tasks.filter(t => !t.completed).length;
      case 'completed':
        return tasks.filter(t => t.completed).length;
      default:
        return 0;
    }
  }
}
