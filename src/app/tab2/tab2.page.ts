import { Component, OnInit } from '@angular/core';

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
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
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
export class Tab2Page implements OnInit {

  products: any[] = [];
  currentIndex = 0;

  constructor(private productService: ProductsService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
  this.productService.getProducts().subscribe((data: any) => {

    this.products = data.map((p: any) => ({

      ...p,

      // 🔥 aqui você altera os dados
      title: p.title.toUpperCase(),

      description: "📦 Produto FakeStore - " + p.description,

      price: Number(p.price).toFixed(2)

    }));

  });
}

  nextProduct() {
    if (this.currentIndex < this.products.length - 1) {
      this.currentIndex++;
    }
  }

  previousProduct() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }
}