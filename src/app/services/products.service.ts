import { Injectable } from "@angular/core";
import { Item } from "../models/item";
import { HttpClient } from "@angular/common/http";
import { of } from "rxjs";

@Injectable({
    providedIn: 'root',
  })
  export class ProductServcies {
     list=   [
        {
          "id": 1,
          "name": "Apple iPhone 14 Pro Max",
          "price": 1099,
          "quantity": 50
        },
        {
          "id": 2,
          "name": "Samsung Galaxy S22 Ultra",
          "price": 999,
          "quantity": 75
        },
        {
          "id": 3,
          "name": "Sony WH-1000XM5 Wireless Headphones",
          "price": 348,
          "quantity": 100
        },
        {
          "id": 4,
          "name": "LG OLED55CXPUA Alexa Built-In OLED TV",
          "price": 1499,
          "quantity": 20
        },
        {
          "id": 5,
          "name": "Dell XPS 13 Laptop",
          "price": 1299,
          "quantity": 35
        },
        {
          "id": 6,
          "name": "Apple MacBook Pro 16-inch",
          "price": 2399,
          "quantity": 15
        },
        {
            "id": 7,
            "name": "Apple MacBook Pro 16-inch",
            "price": 2399,
            "quantity": 15
          },
    ];
    cartCount:number=0;
    constructor(public http:HttpClient){
    }
    getProducts(){
    //   return this.http.get<Item[]>('assets/jsons/product-list.json');
    return this.list;
    }

    addItem(item:Item){
        this.cartCount++;
    }
  }