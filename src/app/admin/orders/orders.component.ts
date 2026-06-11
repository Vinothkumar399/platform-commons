import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Order {
  id: string; customer: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  total: number; date: string; items: number;
}

const MOCK_ORDERS: Order[] = [
  { id: 'ORD-001', customer: 'Alice',   status: 'delivered',  total: 120, date: '2024-01-10', items: 3 },
  { id: 'ORD-002', customer: 'Bob',     status: 'shipped',    total: 85,  date: '2024-01-11', items: 2 },
  { id: 'ORD-003', customer: 'Charlie', status: 'processing', total: 200, date: '2024-01-12', items: 5 },
  { id: 'ORD-004', customer: 'Diana',   status: 'pending',    total: 60,  date: '2024-01-13', items: 1 },
  { id: 'ORD-005', customer: 'Eve',     status: 'delivered',  total: 340, date: '2024-01-14', items: 7 },
];

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrdersComponent {
  allOrders  = MOCK_ORDERS;
  filter     = signal<string>('all');
  selected   = signal<Order | null>(null);

  statuses = ['all', 'pending', 'processing', 'shipped', 'delivered'];

  get filtered() {
    const f = this.filter();
    return f === 'all' ? this.allOrders : this.allOrders.filter(o => o.status === f);
  }

  select(order: Order)  { this.selected.set(order); }
  closePanel()          { this.selected.set(null);  }
  setFilter(s: string)  { this.filter.set(s);       }
}