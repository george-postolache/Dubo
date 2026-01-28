import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class OrdersService {

  private apiUrl = 'https://localhost:7214/api/Order'; // pune portul API-ului tău

  constructor(private http: HttpClient) {}

  getOrders() {
    return this.http.get<any[]>(this.apiUrl);
  }

  addOrder(order: any) {
    return this.http.post(this.apiUrl, order);
  }
}