import { Component } from '@angular/core';
import {CartService} from "../../services/cart.service";

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  constructor(public cartService: CartService) {}

  get cartItems() {
    return this.cartService.cartItems;
  }

  get cartTotal() {
    return this.cartService.cartTotal;
  }

  removeItem(id: number) {
    this.cartService.removeFromCart(id);
  }
}
