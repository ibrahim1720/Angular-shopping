import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { ProductAddEditComponent } from './components/product-add-edit/product-add-edit.component';
import { productsResolver } from './resolvers/products.resolver';
import { productResolver } from './resolvers/product.resolver';

export const routes: Routes = [
  {
    path: 'products',
    component: ProductListComponent,
    resolve: { products: productsResolver }
  },
  {
    path: 'products/:id',
    component: ProductDetailsComponent,
    resolve: { product: productResolver }
  },
  {
    path: 'product-form/:id',
    component: ProductAddEditComponent,
    resolve: { product: productResolver }
  },
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'products'
  }
];

