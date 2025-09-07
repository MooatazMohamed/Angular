import { Component } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { ICategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule , FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
   products: IProduct[] = [];
   categories: ICategory[] = [];
   totalOrderPrice:number=0
   selectedCategoryId:number=0
  constructor(){
    this.products=[
      {id:1,name:"Dell LapTop",price:100,quantity:10,imgUrl:"https://picsum.photos/id/237/200/300",catId:1},
      {id:2,name:"HP LapTop",price:150,quantity:9,imgUrl:"https://picsum.photos/id/237/200/300",catId:1},
      {id:3,name:"IPHONE",price:300,quantity:12,imgUrl:"https://picsum.photos/id/237/200/300",catId:2},
      {id:4,name:"Mouse",price:50,quantity:15,imgUrl:"https://picsum.photos/id/237/200/300",catId:3},
      {id:4,name:"Tablet",price:500,quantity:0,imgUrl:"https://picsum.photos/id/237/200/300",catId:4},
    ]
    this.categories=[
      {id:1,name:"LapTop"},
      {id:2,name:"Phone"},
      {id:3,name:"Accessories"},
      {id:4,name:"Tab"},
    ]
  }
  buy(price:number , count:string){
    this.totalOrderPrice += +count * price 
  }
  change(){
    this.selectedCategoryId=3
  }
}
