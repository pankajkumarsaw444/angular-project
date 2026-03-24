import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Customer } from './customer';

@Component({
  selector: 'app-customer-list',
  template: `
    <div class="card">
      <div class="card-header">
        <div class="d-flex justify-content-between align-items-center">
          <h5 class="mb-0">Customers</h5>
          <div class="d-flex align-items-center gap-2">
            <label for="pageSize" class="form-label mb-0">Page size:</label>
            <select class="form-select form-select-sm" id="pageSize" [(ngModel)]="pageSize" (change)="page=0; updateView()">
              <option *ngFor="let s of [5,10,20,50]" [value]="s">{{s}}</option>
            </select>
          </div>
        </div>
      </div>

      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table table-striped table-hover mb-0">
            <thead class="table-dark">
              <tr>
                <th (click)="sort('id')" style="cursor: pointer;">ID</th>
                <th (click)="sort('name')" style="cursor: pointer;">Name</th>
                <th (click)="sort('emailId')" style="cursor: pointer;">Email</th>
                <th (click)="sort('income')" style="cursor: pointer;">Income</th>
                <th>PAN</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let c of view">
                <td>{{c.id}}</td>
                <td>{{c.name}}</td>
                <td>{{c.emailId}}</td>
                <td>{{c.income | number:'1.0-2'}}</td>
                <td>{{c.panNumber}}</td>
                <td>{{c.phoneNumber}}</td>
                <td>
                  <div class="btn-group btn-group-sm" role="group">
                    <button class="btn btn-outline-primary" (click)="edit.emit(c)">Edit</button>
                    <button class="btn btn-outline-danger" (click)="delete.emit(c.id)">Delete</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card-footer">
        <nav aria-label="Customer pagination">
          <ul class="pagination justify-content-center mb-0">
            <li class="page-item" [class.disabled]="page===0">
              <button class="page-link" (click)="prev()" [disabled]="page===0">Previous</button>
            </li>
            <li class="page-item disabled">
              <span class="page-link">Page {{page+1}} / {{pages}}</span>
            </li>
            <li class="page-item" [class.disabled]="page>=pages-1">
              <button class="page-link" (click)="next()" [disabled]="page>=pages-1">Next</button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  `,
  styles: [``]
})
export class CustomerListComponent implements OnChanges {
  @Input() customers: Customer[] = [];
  @Output() edit = new EventEmitter<Customer>();
  @Output() delete = new EventEmitter<number>();

  view: Customer[] = [];
  page = 0;
  pageSize = 10;
  pages = 1;
  sortKey: keyof Customer | '' = '';
  sortDir = 1;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['customers']) this.updateView();
  }

  updateView() {
    let arr = [...(this.customers || [])];
    if (this.sortKey) {
      arr.sort((a,b) => {
        const va = (a as any)[this.sortKey];
        const vb = (b as any)[this.sortKey];
        if (va == null) return 1;
        if (vb == null) return -1;
        return va > vb ? this.sortDir : va < vb ? -this.sortDir : 0;
      });
    }
    this.pages = Math.max(1, Math.ceil(arr.length / this.pageSize));
    this.page = Math.min(this.page, this.pages - 1);
    const start = this.page * this.pageSize;
    this.view = arr.slice(start, start + this.pageSize);
  }

  prev() { if (this.page>0) { this.page--; this.updateView(); } }
  next() { if (this.page < this.pages-1) { this.page++; this.updateView(); } }

  sort(key: keyof Customer) {
    if (this.sortKey === key) this.sortDir = -this.sortDir;
    else { this.sortKey = key; this.sortDir = 1; }
    this.updateView();
  }
}
