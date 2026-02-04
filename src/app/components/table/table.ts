import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-table',
  imports: [CommonModule],
  templateUrl: './table.html',
  styleUrl: './table.css',
})
export class table {
   
products = 
   [ {productname:'Tv',price:'10000',details:'view'},
    {productname:'Laptop',price:'40000',details:'view'},
    {productname:'Mobile',price:'30000',details:'view'},
    {productname:'Headphone',price:'4000',details:'view'},
    {productname:'Speaker',price:'7000', details:'view'},
    {productname:'Watch',price:'15000',details:'view'}
   ]

}