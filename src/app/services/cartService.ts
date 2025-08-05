import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class cartService {
     cartItems = [
    { name: 'IPhone 16 Pro Max', price: 125000, quantity: 1,image:'https://tse3.mm.bing.net/th/id/OIP.rJgaBa-b6pNUJtyNubTysgHaHa?w=186&h=186&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3',rating:4.5},
    { name: 'T-shirt', price: 1500, quantity: 1,image:'https://tse4.mm.bing.net/th/id/OIP.WzaBde0DiN6DGTjaZyQkogHaHa?w=198&h=198&c=7&r=0&o=5&dpr=1.5&pid=1.7',rating:3.5},
    { name: 'Cargo Jeans', price: 2500, quantity: 1,image:'https://tse3.mm.bing.net/th/id/OIP.nbaOhFm_5z1g-bgb3TsqQAHaJ3?w=202&h=269&c=7&r=0&o=5&dpr=1.5&pid=1.7',rating:4.1 },
    { name: 'Trousers For Men', price: 1000, quantity: 1,image:'https://tse1.mm.bing.net/th/id/OIP.cek1h3W6DuGHxdgz-B6qjgAAAA?w=158&h=197&c=7&r=0&o=5&dpr=1.5&pid=1.7',rating:4.0},
    { name: 'Baggy Jeans', price: 1250, quantity: 1,image:'https://tse2.mm.bing.net/th/id/OIP.qD1Rq0B5z5gWpV4PHyE85wHaJQ?w=202&h=253&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3',rating:4.5},
  ];

  getCartItems() {
    return this.cartItems;
  }

  updateQuantity(index: number, change: number) {
    const item = this.cartItems[index];
    item.quantity += change;
    if (item.quantity < 1) item.quantity = 1;
  }

  getTotalPrice() {
    return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  }
}
