import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators';
import { ProductsResponse } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private base = 'https://dummyjson.com';

  getProducts(page: number, search: string) {
    const skip = page * 10;
    const url  = search
      ? `${this.base}/products/search?q=${search}&limit=10&skip=${skip}`
      : `${this.base}/products?limit=10&skip=${skip}`;
    return this.http.get<ProductsResponse>(url);
  }

  deleteProduct(id: number) {
    return this.http.delete(`${this.base}/products/${id}`);
  }

  stockUpdates$() {
    return interval(3000).pipe(
      map(() => ({
        id:    Math.floor(Math.random() * 100) + 1,
        stock: Math.floor(Math.random() * 100)
      }))
    );
  }
}