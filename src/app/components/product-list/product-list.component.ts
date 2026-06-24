import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';
import { ProductItemComponent } from '../product-item/product-item.component';
import { ProductService } from '../../services/product-service.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductItemComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  products = this.productService.products;
  loading = this.productService.loading;
  error = this.productService.error;

  constructor(
    private cartService: CartService,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.productService.loadProducts();
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}
