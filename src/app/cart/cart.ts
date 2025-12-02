import { Component, inject } from '@angular/core';
import { Item } from '../models/item';
import { ProductServcies } from '../services/products.service';
import { CommonModule } from '@angular/common';
import { cartStore } from '../store/cart-store';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  cartItems: Item[] = [];
  totalPrice: number = 0;
  cartItemsCount: number = 0;
   cartStore=inject(cartStore);
  constructor(private cartService: ProductServcies) {}

  ngOnInit(): void {
  //  this.cartItems=[... this.cartService.getProducts()];
this.cartItems=this.cartStore.items();
    console.log('items',  this.cartItems)
 
  }

  removeItem(itemId: number): void {
    //this.cartService.removeItem(itemId);
  }

  addItem(item: Item): void {
  this.cartItemsCount++;
  }
}
