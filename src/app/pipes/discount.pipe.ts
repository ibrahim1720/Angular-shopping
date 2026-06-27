import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: true
})
export class DiscountPipe implements PipeTransform {
  transform(price: number, discountPercentage: number = 0): string {
    if (price === undefined || price === null) return '';
    if (discountPercentage <= 0) {
      return `$${price.toFixed(2)}`;
    }
    const finalPrice = price * (1 - discountPercentage / 100);
    return `$${finalPrice.toFixed(2)} (${discountPercentage}% off)`;
  }
}
