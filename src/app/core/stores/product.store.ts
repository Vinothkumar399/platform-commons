import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductStore {

  private _products  = signal<Product[]>([]);
  private _total     = signal(0);
  private _loading   = signal(false);
  private _search    = signal('');
  private _page      = signal(0);


  products  = this._products.asReadonly();
  total     = this._total.asReadonly();
  loading   = this._loading.asReadonly();
  search    = this._search.asReadonly();
  page      = this._page.asReadonly();


  totalPages = computed(() => Math.ceil(this._total() / 10));

  setProducts(list: Product[], total: number) {
    this._products.set(list);
    this._total.set(total);
  }

  setLoading(v: boolean)  { this._loading.set(v); }
  setSearch(v: string)    { this._search.set(v); this._page.set(0); }
  setPage(v: number)      { this._page.set(v); }

  deleteProduct(id: number): Product[] {
    const prev = this._products();
    this._products.update(p => p.filter(x => x.id !== id));
    return prev;
  }

  rollback(prev: Product[]) { this._products.set(prev); }

  updateStockBadge(id: number, stock: number) {
    this._products.update(list =>
      list.map(p => p.id === id ? { ...p, stock } : p)
    );
  }
}