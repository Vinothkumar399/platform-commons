import { Component, inject, signal, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private router         = inject(Router);
  cart                   = inject(CartService);

  products = signal<Product[]>([]);
  loading  = signal(true);
  search   = new FormControl('');

  ngOnInit() {
    this.loadProducts();

    this.search.valueChanges.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(() => this.loadProducts());
  }

  loadProducts() {
    this.loading.set(true);
    this.productService.getProducts(0, this.search.value ?? '').subscribe({
      next: (res) => {
        this.products.set(res.products);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  goToDetail(id: number) {
    this.router.navigate(['/shop/products', id]);
  }

  addToCart(event: Event, product: Product) {
    event.stopPropagation();
    this.cart.addItem(product);
  }

  trackById(_: number, p: Product) { return p.id; }

  get skeletons() { return Array(8).fill(0); }
}