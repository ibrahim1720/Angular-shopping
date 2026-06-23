import { Component } from '@angular/core';
import {Product} from "../../models/product";
import {CartService} from "../../services/cart.service";
import {ProductItemComponent} from "../product-item/product-item.component";

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ProductItemComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss'
})
export class ProductListComponent {
  products: Product[] = [
    { id: 1, name: 'Minimalist Keyboard', price: 120, description: 'Mechanical keyboard with silent tactile switches and minimalist design.'},
    { id: 2, name: 'Wireless Mouse', price: 80, description: 'Ergonomic wireless mouse with ultra-fast tracking and long battery life.' },
    { id: 3, name: 'Desk Mat', price: 30, description: 'Premium vegan leather desk mat for a clean setup.' },
    { id: 4, name: 'Monitor Stand', price: 60, description: 'Adjustable wooden monitor stand with under-desk storage.' },
    { id: 5, name: 'Noise-Cancelling Headphones', price: 250, description: 'Over-ear headphones with active noise cancellation.' },
    { id: 6, name: 'Webcam 4K', price: 150, description: 'Ultra HD webcam for crystal clear meetings and streaming.' },
  ];

  constructor(private cartService: CartService) {}

  onAddToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
