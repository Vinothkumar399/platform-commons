import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';
import { CartItem } from '../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {

  private _items = signal<CartItem[]>(
    JSON.parse(localStorage.getItem('cart') ?? '[]')
  );

  items  = this._items.asReadonly();
  count  = computed(() => this._items().reduce((s, i) => s + i.qty, 0));
  total  = computed(() => this._items().reduce((s, i) => s + i.product.price * i.qty, 0));

  addItem(product: Product) {
    this._items.update(items => {
      const existing = items.find(i => i.product.id === product.id);
      const updated  = existing
        ? items.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...items, { product, qty: 1 }];
      this.persist(updated);
      return updated;
    });
  }

  removeItem(id: number) {
    this._items.update(items => {
      const updated = items.filter(i => i.product.id !== id);
      this.persist(updated);
      return updated;
    });
  }

  updateQty(id: number, qty: number) {
    if (qty < 1) { this.removeItem(id); return; }
    this._items.update(items => {
      const updated = items.map(i => i.product.id === id ? { ...i, qty } : i);
      this.persist(updated);
      return updated;
    });
  }

  clear() {
    this._items.set([]);
    localStorage.removeItem('cart');
  }

  private persist(items: CartItem[]) {
    localStorage.setItem('cart', JSON.stringify(items));
  }
}