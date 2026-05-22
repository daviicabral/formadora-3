import { Component } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonImg
} from '@ionic/angular/standalone';

import { CommonModule } from '@angular/common';

import { ProductsService } from '../services/products.service'; 

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonImg
  ]
})
export class Tab3Page {

  products: any[] = [];
  showProducts = false;

  constructor(private productService: ProductsService) {}

  loadProducts() {
  this.productService.getProducts().subscribe((data: any) => {

    this.products = data.map((p: any) => ({

      ...p,

      title: "🛒 " + p.title,

      description: p.description.slice(0, 80) + "...",

    }));

    this.showProducts = true;

  });
}

  hideProducts() {
    this.showProducts = false;
  }

}