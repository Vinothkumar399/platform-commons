import {
  Component, inject, signal,
  OnInit, ChangeDetectionStrategy, DestroyRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ProductService } from '../../core/services/product.service';
import { ProductStore } from '../../core/stores/product.store';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsComponent implements OnInit {
  private service    = inject(ProductService);
  private store      = inject(ProductStore);
  private destroyRef = inject(DestroyRef);

  products   = this.store.products;
  loading    = this.store.loading;
  total      = this.store.total;
  page       = this.store.page;
  totalPages = this.store.totalPages;

  searchCtrl = new FormControl('');

  ngOnInit() {
    this.searchCtrl.valueChanges.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      takeUntilDestroyed(this.destroyRef) 
    ).subscribe(val => {
      this.store.setSearch(val ?? '');
      this.loadProducts();
    });

    this.service.stockUpdates$().pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(({ id, stock }) => {
      this.store.updateStockBadge(id, stock);
    });

    this.loadProducts();
  }

  loadProducts() {
    this.store.setLoading(true);
    this.service.getProducts(this.store.page(), this.store.search()).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: (res) => {
        this.store.setProducts(res.products, res.total);
        this.store.setLoading(false);
      },
      error: () => this.store.setLoading(false)
    });
  }

  goToPage(p: number) {
    this.store.setPage(p);
    this.loadProducts();
  }

  delete(id: number) {
    const prev = this.store.deleteProduct(id);
    this.service.deleteProduct(id).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      error: () => this.store.rollback(prev)
    });
  }

  trackById(_: number, p: any) { return p.id; }

}