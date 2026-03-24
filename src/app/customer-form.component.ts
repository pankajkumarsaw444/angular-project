import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Customer } from './customer';

@Component({
  selector: 'app-customer-form',
  template: `
    <div class="card">
      <div class="card-header">
        <h3 class="card-title mb-0">{{ customer?.id ? 'Edit Customer' : 'New Customer' }}</h3>
      </div>
      <div class="card-body">
        <form #f="ngForm" (ngSubmit)="submit(f)">
          <div class="mb-3">
            <label for="name" class="form-label">Name</label>
            <input type="text" class="form-control" id="name" name="name" [(ngModel)]="local.name" required />
            <div class="text-danger" *ngIf="f.submitted && !local.name">Name is required</div>
          </div>

          <div class="mb-3">
            <label for="income" class="form-label">Income</label>
            <input type="number" class="form-control" id="income" name="income" [(ngModel)]="local.income" required min="0" />
            <div class="text-danger" *ngIf="f.submitted && (local.income === null || local.income === undefined)">Income is required</div>
          </div>

          <div class="mb-3">
            <label for="panNumber" class="form-label">PAN Number</label>
            <input type="text" class="form-control" id="panNumber" name="panNumber" [(ngModel)]="local.panNumber" maxlength="10" required />
            <div class="text-danger" *ngIf="f.submitted && !local.panNumber">PAN is required</div>
          </div>

          <div class="mb-3">
            <label for="emailId" class="form-label">Email</label>
            <input type="email" class="form-control" id="emailId" name="emailId" [(ngModel)]="local.emailId" required />
            <div class="text-danger" *ngIf="f.submitted && !local.emailId">Email is required</div>
          </div>

          <div class="mb-3">
            <label for="phoneNumber" class="form-label">Phone</label>
            <input type="text" class="form-control" id="phoneNumber" name="phoneNumber" [(ngModel)]="local.phoneNumber" maxlength="10" required pattern="[0-9]{10}" />
            <div class="text-danger" *ngIf="f.submitted && !local.phoneNumber">Phone is required</div>
          </div>

          <div class="d-flex gap-2">
            <button class="btn btn-primary" type="submit">{{ customer?.id ? 'Update' : 'Create' }}</button>
            <button class="btn btn-secondary" type="button" (click)="cancel.emit()">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [``]
})
export class CustomerFormComponent implements OnChanges {
  @Input() customer: Customer | null = null;
  @Output() saved = new EventEmitter<Customer>();
  @Output() cancel = new EventEmitter<void>();

  local: Customer = new Customer();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['customer']) this.local = this.customer ? new Customer(this.customer.name, this.customer.income, this.customer.panNumber, this.customer.emailId, this.customer.phoneNumber, this.customer.id) : new Customer();
  }

  submit(form: any) {
    if (form.invalid) return;
    const payload: Customer = new Customer(this.local.name, this.local.income, this.local.panNumber, this.local.emailId, this.local.phoneNumber, this.local.id);
    this.saved.emit(payload);
  }
}
