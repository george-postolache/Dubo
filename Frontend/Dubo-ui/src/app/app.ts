import { Component, OnInit  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrdersService } from './services/orders';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  //protected readonly title = signal('Dubo-ui');

  from = '';
  to = '';
  orders: any[] = [];

  constructor(private orderService: OrdersService) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders().subscribe(data => {
      this.orders = data;
    });
  }

  send() {
    const order = { From: this.from, To: this.to };

    this.orderService.addOrder(order).subscribe(() => {
      this.from = '';
      this.to = '';
      this.loadOrders();
    });
  }
}
