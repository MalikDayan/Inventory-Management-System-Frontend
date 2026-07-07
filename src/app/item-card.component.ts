import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  OnInit,
  OnDestroy,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <td>#{{ item.id }}</td>
    <td><strong>{{ item.itemName }}</strong></td>
    <td>Rs {{ item.itemPrice }}</td>
    <td>
      <span class="badge"
        [style.background]="getBadgeColor(item.itemQuantity)">
        {{ item.itemQuantity }}
      </span>
    </td>
    <td>{{ item.expiryDate | date:'mediumDate' }}</td>
    <td>{{ item.addedBy }}</td>
    <td>
      <div class="actions">
        <button class="btn-edit" (click)="onEdit()">Edit</button>
        <button class="btn-delete" (click)="onDelete()">Delete</button>
      </div>
    </td>
  `,
  styles: [`
    :host {
      display: table-row;
    }
    td {
      padding: 14px 16px;
      color: white;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      vertical-align: middle;
      white-space: nowrap;
    }
    .badge {
      padding: 4px 12px;
      border-radius: 6px;
      color: white;
      font-weight: 600;
      font-size: 0.85rem;
      display: inline-block;
    }
    .actions {
      display: flex;
      flex-direction: row;
      gap: 8px;
      align-items: center;
    }
    .btn-edit {
      background: transparent;
      border: 1px solid #8b5cf6;
      color: #a78bfa;
      padding: 6px 14px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 0.85rem;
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
      font-size: 0.85rem;
    }
    .btn-delete:hover {
      background: #ef4444;
      color: white;
    }
  `]
})
export class ItemCardComponent implements OnChanges, OnInit, OnDestroy {

  // ── INPUT — Parent se data aata hai ──
  @Input() item: any;

  // ── OUTPUT — Parent ko event bhejta hai ──
  @Output() editKaro = new EventEmitter<any>();
  @Output() deleteKaro = new EventEmitter<any>();

  // ── LIFECYCLE 1: ngOnChanges ──
  ngOnChanges(changes: SimpleChanges) {
    console.log('[CHILD] ngOnChanges — Item data aaya:', this.item?.itemName);
  }

  // ── LIFECYCLE 2: ngOnInit ──
  ngOnInit() {
    console.log('[CHILD] ngOnInit — Item card ready:', this.item?.itemName);
  }

  // ── LIFECYCLE 3: ngOnDestroy ──
  ngOnDestroy() {
    console.log('[CHILD] ngOnDestroy — Item card removed:', this.item?.itemName);
  }

  // ── Edit button click ──
  onEdit() {
    console.log('[CHILD] Edit clicked:', this.item?.itemName);
    this.editKaro.emit(this.item);
  }

  // ── Delete button click ──
  onDelete() {
    console.log('[CHILD] Delete clicked:', this.item?.itemName);
    this.deleteKaro.emit(this.item);
  }

  // ── Badge color ──
  getBadgeColor(qty: number): string {
    if (qty === 0) return '#ef4444';
    if (qty <= 10) return '#f59e0b';
    return '#10b981';
  }
}