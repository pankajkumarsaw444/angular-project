import { Component, OnInit } from '@angular/core';
import { Customer } from './customer';
import { CustomerService } from './customer.service';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-root',
  template: `
    <div class="container-fluid py-4">
      <app-toasts></app-toasts>
      <header class="mb-4">
        <h1 class="display-4">Customer Manager</h1>
        <p class="lead">Create, view, update and delete customers</p>
      </header>

      <section class="row">
        <div class="col-md-4 mb-4">
          <app-customer-form [customer]="selected" (saved)="onSaved($event)" (cancel)="onCancel()"></app-customer-form>
        </div>

        <div class="col-md-8">
          <div class="card">
            <div class="card-header">
              <div class="d-flex justify-content-between align-items-center">
                <h5 class="mb-0">Customer List</h5>
                <div class="d-flex gap-2">
                  <input type="text" class="form-control form-control-sm" placeholder="Search by email" [(ngModel)]="searchEmail" (keyup.enter)="search()" style="width: 200px;" />
                  <button class="btn btn-outline-secondary btn-sm" (click)="search()">Search</button>
                  <button class="btn btn-outline-primary btn-sm" (click)="loadAll()">Refresh</button>
                </div>
              </div>
            </div>
            <div class="card-body">
              <app-customer-list [customers]="customers" (edit)="onEdit($event)" (delete)="onDelete($event)"></app-customer-list>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [``]
})
export class AppComponent implements OnInit {
  customers: Customer[] = [];
  selected: Customer | null = null;
  searchEmail = '';

  constructor(private svc: CustomerService, private toast: ToastService) {}

  ngOnInit(): void { this.loadAll(); }

  loadAll() {
    this.svc.getAll().subscribe({ next: data => this.customers = data, error: e => this.toast.show('Load failed', 'error') });
  }

  onSaved(c: Customer) {
    if ((c as any).id) {
      // update
      this.svc.update((c as any).id, c).subscribe({ next: () => { this.toast.show('Updated', 'success'); this.loadAll(); this.selected = null }, error: () => this.toast.show('Update failed','error') });
    } else {
      this.svc.create(c).subscribe({ next: () => { this.toast.show('Created', 'success'); this.loadAll(); this.selected = null }, error: () => this.toast.show('Create failed','error') });
    }
  }

  onEdit(c: Customer) { this.selected = c; window.scrollTo({ top: 0, behavior: 'smooth' }); }

  onDelete(id?: number) {
    if (!id || !confirm('Delete this customer?')) return;
    console.debug('[AppComponent] onDelete() -> calling delete for id', id);
    this.svc.delete(id).subscribe({
      next: (res) => { console.debug('[AppComponent] delete next', res); this.toast.show('Deleted','success'); this.loadAll(); },
      error: (err) => { console.error('[AppComponent] delete error', err); this.toast.show('Delete failed','error'); }
    });
  }

  onCancel() { this.selected = null }

  search() {
    if (!this.searchEmail) { this.loadAll(); return; }
    this.svc.searchByEmail(this.searchEmail).subscribe({ next: c => this.customers = c ? [c] : [], error: () => this.toast.show('Search failed','error') });
  }
}
