import { Component, OnInit } from '@angular/core';
import { ToastService, Toast } from './toast.service';

@Component({
  selector: 'app-toasts',
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 9999;">
      <div *ngFor="let t of toasts" class="toast show" [ngClass]="getToastClass(t.level)" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="toast-body d-flex justify-content-between align-items-center" [ngClass]="getToastClass(t.level)">
          <span>{{ t.message }}</span>
          <button type="button" class="btn-close" (click)="remove(t.id)"></button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .toast-container { gap: 0.5rem; }
    .toast { min-width: 300px; }
  `]
})
export class ToastComponent implements OnInit {
  toasts: Toast[] = [];
  constructor(private svc: ToastService) {}
  ngOnInit(): void {
    this.svc.changes$.subscribe(t => this.toasts = t);
  }
  remove(id: number) { this.svc.remove(id); }
  getToastClass(level: string): string {
    switch (level) {
      case 'success': return 'alert alert-success';
      case 'error': return 'alert alert-danger';
      case 'warning': return 'alert alert-warning';
      default: return 'alert alert-info';
    }
  }
}
