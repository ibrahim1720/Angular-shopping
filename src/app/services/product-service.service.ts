import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly apiUrl = 'https://api.escuelajs.co/api/v1/products';

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  constructor(private http: HttpClient) {}

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<any[]>(this.apiUrl).subscribe({
      next: products => {
        const mappedProducts = products.map(product => ({
          id: product.id,
          title: product.title,
          price: product.price,
          description: product.description
        }));

        this.products.set(mappedProducts);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load products.');
        this.loading.set(false);
      }
    });
  }
}
