import { Injectable } from '@angular/core';
import {CartItem} from "../models/cart-item";
import {Product} from "../models/product";

@Injectable({
  providedIn: 'root'
})
export class CartService {
  public cartItems: CartItem[] = [];

  public get cartTotal(): number {
    const total = this.cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    console.log('Calculating cart total ' + total);
    return total;
  }

  public addToCart(product: Product) {
    console.log('Adding product to cart:', product);
    const existing = this.cartItems.find(i => i.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cartItems.push({ ...product, quantity: 1 });
    }
  }

  public removeFromCart(productId: number) {
    console.log('Removing product from cart:', productId);
    this.cartItems = this.cartItems.filter(i => i.id !== productId);
  }
}

