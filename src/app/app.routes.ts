import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CartComponent } from './cart/cart';

export const routes: Routes = [
  { path: '', redirectTo: '/cart', pathMatch: 'full' },
  { path: 'cart', component: CartComponent }

];
@NgModule({
  imports: [],
  exports: [RouterModule]
})
export class AppRoutingModule {}
