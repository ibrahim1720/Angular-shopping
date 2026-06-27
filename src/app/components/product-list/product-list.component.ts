import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Product } from '../../models/product';
import { CartService } from '../../services/cart.service';
import { ProductItemComponent } from '../product-item/product-item.component';
import { ProductService } from '../../services/product-service.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductItemComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private cartService = inject(CartService);
  private productService = inject(ProductService);

  products = this.productService.products;
  loading = this.productService.loading;
  error = this.productService.error;

  ngOnInit(): void {
    const resolved = this.route.snapshot.data['products'];
    console.log('Successfully navigated with resolved products count:', resolved?.length);
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  onDeleteProduct(id: number): void {
    this.productService.deleteProduct(id);
  }
}

