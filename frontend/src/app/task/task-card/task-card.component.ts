import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Task, Priority } from '../../core/models/task.model';

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class TaskCardComponent {
  @Input() task!: Task;

  constructor(private router: Router) {}

  get priorityClass(): string {
    const classes: Record<Priority, string> = {
      'HIGH': 'bg-red-50 text-red-700 border-red-200',
      'MEDIUM': 'bg-amber-50 text-amber-700 border-amber-200',
      'LOW': 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };
    return classes[this.task.priority] || 'bg-slate-50 text-slate-700 border-slate-200';
  }

  get isOverdue(): boolean {
    if (!this.task.dueDate || this.task.status === 'DONE') return false;
    return new Date(this.task.dueDate) < new Date();
  }

  get priorityLabel(): string {
    const labels: Record<Priority, string> = {
      'HIGH': 'Haute',
      'MEDIUM': 'Moyenne',
      'LOW': 'Basse'
    };
    return labels[this.task.priority] || this.task.priority;
  }

  navigateToDetail(): void {
    this.router.navigate(['/tasks', this.task.id]);
  }
}
