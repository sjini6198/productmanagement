import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class card {
  

    users = [
  { productname: 'Radio', price: '1000',details:'view '},
  { productname: 'Television', price: '40000', details:'view'},
  { productname: 'Laptop', price: '55000',details:'view' }
 
  
  
];
}