import {Component, input, output} from '@angular/core';
import {RouterModule} from "@angular/router";
import {Product} from "../../models/product";

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.scss'
})
export class ProductItemComponent {
  product = input.required<Product>();
  addToCart = output<Product>();
  delete = output<number>();

  onAddToCart() {
    this.addToCart.emit(this.product());
  }

  onDelete() {
    this.delete.emit(this.product().id);
  }
}


