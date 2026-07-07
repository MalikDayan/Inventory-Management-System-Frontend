import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  DoCheck,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ItemCardComponent } from './item-card.component';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [FormsModule, CommonModule, ItemCardComponent],

  template: `

  <nav class="navbar">
  <h2 class="brand">Inventory Manager</h2>
  <div style="display:flex; align-items:center; gap:16px;">
    <a href="/upload" style="color:#a78bfa; text-decoration:none;">Upload</a>
    <span class="user">{{ userName }}</span>
    <button class="btn-logout" (click)="logout()">Logout</button>
  </div>
</nav>

    <div class="container">


      <div class="header">
        <h2>Items List</h2>
        <button class="btn-add" (click)="openAddForm()">+ Add New Item</button>
      </div>


      <div class="error-box" *ngIf="errorMessage">{{ errorMessage }}</div>
      <div class="success-box" *ngIf="successMessage">{{ successMessage }}</div>


      <div class="form-box" *ngIf="showForm">
        <h3>{{ editingId ? ' Edit Item' : 'Add Item' }}</h3>

        <label>Item Name</label>
        <input
          type="text"
          [(ngModel)]="formItem.itemName"
          placeholder="e.g. Sugar 1kg">

        <label>Price (PKR)</label>
        <input
          type="number"
          [(ngModel)]="formItem.itemPrice"
          placeholder="0.00">

        <label>Quantity</label>
        <input
          type="number"
          [(ngModel)]="formItem.itemQuantity"
          placeholder="0">

        <label>Expiry Date</label>
        <input
          type="date"
          [(ngModel)]="formItem.expiryDate">

        <div class="form-buttons">
          <button class="btn-save" (click)="saveItem()">
            {{ editingId ? 'Update' : 'Save' }}
          </button>
          <button class="btn-cancel" (click)="closeForm()">Cancel</button>
        </div>
      </div>


      <p *ngIf="loading" class="loading">Loading items...</p>

      <!-- ITEMS TABLE -->
      <div class="table-box" *ngIf="!loading && items.length > 0">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Item Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Expiry Date</th>
              <th>Added By</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>

        <app-item-card
    *ngFor="let item of items"
    [item]="item"
    (editKaro)="openEditForm($event)"
    (deleteKaro)="deleteItem($event)">
  </app-item-card>
</tbody>
        </table>
      </div>


      <div class="empty-box" *ngIf="!loading && items.length === 0">
        <h3> No items yet</h3>
        <p>Click "Add New Item" to start adding inventory items.</p>
      </div>
    </div>
  `,

  styles: [`

    .navbar {
      background: #0f1330;
      padding: 16px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .brand {
      color: #8b5cf6;
      margin: 0;
      font-size: 1.4rem;
    }

    .user {
      color: white;
      margin-right: 16px;
    }

    .btn-logout {
      background: transparent;
      border: 1px solid rgba(255,255,255,0.2);
      color: white;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
    }

    .btn-logout:hover {
      background: rgba(255,255,255,0.1);
    }

    /* PAGE LAYOUT */
    :host {
      display: block;
      min-height: 100vh;
      background: #0a0e27;
      color: white;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 30px;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
    }

    .header h2 {
      color: #8b5cf6;
      margin: 0;
    }

    .btn-add {
      background: #8b5cf6;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
    }

    .btn-add:hover {
      background: #7c3aed;
    }

    /* ALERTS */
    .error-box {
      background: rgba(239, 68, 68, 0.15);
      border: 1px solid #ef4444;
      color: #fca5a5;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 16px;
    }

    .success-box {
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid #10b981;
      color: #6ee7b7;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 16px;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #94a3b8;
    }

    /* ADD/EDIT FORM */
    .form-box {
      background: #141a3a;
      padding: 24px;
      border-radius: 12px;
      margin-bottom: 24px;
      border: 1px solid #8b5cf6;
    }

    .form-box h3 {
      color: #8b5cf6;
      margin-top: 0;
    }

    .form-box label {
      display: block;
      margin-top: 14px;
      margin-bottom: 6px;
      font-weight: 500;
    }

    .form-box input {
      width: 100%;
      padding: 10px 14px;
      background: #1a1f3a;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      color: white;
      font-size: 14px;
    }

    .form-box input:focus {
      outline: none;
      border-color: #8b5cf6;
    }

    .form-buttons {
      margin-top: 20px;
      display: flex;
      gap: 12px;
    }

    .btn-save {
      background: #10b981;
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
    }

    .btn-save:hover {
      background: #059669;
    }

    .btn-cancel {
      background: #2a3055;
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 8px;
      cursor: pointer;
    }

    .btn-cancel:hover {
      background: #353c66;
    }

    /* TABLE */
    .table-box {
      background: #141a3a;
      border-radius: 12px;
      overflow: hidden;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    thead {
      background: #1f2547;
    }

    th {
      padding: 14px;
      text-align: left;
      color: white;
      text-transform: uppercase;
      font-size: 0.85rem;
      letter-spacing: 0.5px;
    }

    td {
      padding: 14px;
      color: white;
      border-bottom: 1px solid rgba(255,255,255,0.05);
    }

    tbody tr:hover {
      background: rgba(139, 92, 246, 0.1);
    }

    .badge {
      padding: 4px 12px;
      border-radius: 6px;
      color: white;
      font-weight: 600;
      font-size: 0.85rem;
    }

    .btn-edit {
      background: transparent;
      border: 1px solid #8b5cf6;
      color: #a78bfa;
      padding: 6px 14px;
      border-radius: 6px;
      cursor: pointer;
      margin-right: 6px;
    }

    .btn-edit:hover {
      background: #8b5cf6;
      color: white;
    }

    .btn-delete {
      background: transparent;
      border: 1px solid #ef4444;
      color: #fca5a5;
      padding: 6px 14px;
      border-radius: 6px;
      cursor: pointer;
    }

    .btn-delete:hover {
      background: #ef4444;
      color: white;
    }


    .empty-box {
      background: #141a3a;
      padding: 60px;
      text-align: center;
      border-radius: 12px;
      color: #94a3b8;
    }

    .empty-box h3 {
      color: #8b5cf6;
    }
  `]
})
export class InventoryComponent implements OnInit, OnChanges, DoCheck, AfterViewInit, OnDestroy {

  items: any[] = [];
  doCheckCount = 0;  
  userName = '';
  loading = false;
  errorMessage = '';
  successMessage = '';

  showForm = false;
  editingId: number | null = null;
  formItem = {
    itemName: '',
    itemPrice: 0,
    itemQuantity: 1,
    expiryDate: ''
  };

  apiUrl = 'https://localhost:7078/api/Inventory';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    console.log('It is a constuctor');
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('ngOnChanges runs:', changes);
  }

  ngOnInit() {
    console.log('ngOnInit is running, Component is ready');

    const token = localStorage.getItem('token');
    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    const userStr = localStorage.getItem('user');
    if (userStr) {
      const user = JSON.parse(userStr);
      this.userName = user.fullName;
    }

    this.loadItems();
  }
ngDoCheck() {
  this.doCheckCount++;
  
  if (this.doCheckCount <= 3) {
    console.log(` ngDoCheck working (${this.doCheckCount} times)`);
  }
}

  ngAfterViewInit() {
    console.log(' ngAfterViewInit is running, HTML is rendered');
  }

  ngOnDestroy() {
    console.log('ngOnDestroy os running, Component is being destroyed');
  }

  getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  async loadItems() {
    this.loading = true;
    this.errorMessage = '';

    try {
      const response = await firstValueFrom(
        this.http.get<any>(this.apiUrl, this.getHeaders())
      );

      if (response && response.data) {
        this.items = response.data;
      } else if (Array.isArray(response)) {
        this.items = response;
      } else {
        this.items = [];
      }

      this.loading = false;

    } catch (err: any) {
      this.loading = false;
      if (err.status === 401) {
        this.logout();
        return;
      }
      this.errorMessage = 'Items can not be loaded';
    }
  }

  openAddForm() {
    this.editingId = null;
    this.formItem = {
      itemName: '',
      itemPrice: 0,
      itemQuantity: 1,
      expiryDate: this.getDefaultDate()
    };
    this.showForm = true;
    this.clearMessages();
  }

  openEditForm(item: any) {
    this.editingId = item.id;
    this.formItem = {
      itemName: item.itemName,
      itemPrice: item.itemPrice,
      itemQuantity: item.itemQuantity,
      expiryDate: item.expiryDate.substring(0, 10)
    };
    this.showForm = true;
    this.clearMessages();
  }

  closeForm() {
    this.showForm = false;
    this.editingId = null;
  }

saving = false; 


saveItem() {
  
  if (this.saving) return;

  if (!this.formItem.itemName || !this.formItem.itemPrice ||
      !this.formItem.itemQuantity || !this.formItem.expiryDate) {
    this.errorMessage = 'Fill up all the fields';
    return;
  }

  this.saving = true;  
  const payload = {
    itemName: this.formItem.itemName,
    itemPrice: this.formItem.itemPrice,
    itemQuantity: this.formItem.itemQuantity,
    expiryDate: new Date(this.formItem.expiryDate).toISOString()
  };

  if (this.editingId) {
    this.http.put<any>(
      `${this.apiUrl}/update/${this.editingId}`,
      payload,
      this.getHeaders()
    ).subscribe({
      next: () => {
        this.saving = false;  
        this.successMessage = 'Item updated successfully!';
        this.closeForm();
        this.loadItems();
      },
      error: (err) => {
        this.saving = false; 
        this.errorMessage = err.error?.message || 'Update failed';
      }
    });
  }
  else {
    this.http.post<any>(
      `${this.apiUrl}/add`,
      payload,
      this.getHeaders()
    ).subscribe({
      next: () => {
        this.saving = false;  
        this.successMessage = 'Item added successfully!';
        this.closeForm();
        this.loadItems();
      },
      error: (err) => {
        this.saving = false; 
        this.errorMessage = err.error?.message || 'Add failed';
      }
    });
  }
}

  async deleteItem(item: any) {
    const confirmed = confirm(`"${item.itemName}" Do you want to delete it?`);
    if (!confirmed) return;

    try {
      await firstValueFrom(
        this.http.delete<any>(
          `${this.apiUrl}/delete/${item.id}`,
          this.getHeaders()
        )
      );

      this.successMessage = `"${item.itemName}" Deleted Successfully!`;
      this.loadItems();

    } catch (err: any) {
      this.errorMessage = err.error?.message || 'Can not be deleted';
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  getDefaultDate(): string {
    const date = new Date();
    date.setDate(date.getDate() + 30);
    return date.toISOString().substring(0, 10);
  }

  getBadgeColor(qty: number): string {
    if (qty === 0) return '#ef4444';
    if (qty <= 10) return '#f59e0b';
    return '#10b981';
  }

  clearMessages() {
    this.errorMessage = '';
    this.successMessage = '';
  }
}