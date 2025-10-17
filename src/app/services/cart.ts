import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'http://localhost:3000/api/cart';

  constructor(private http: HttpClient) { }

  getCart(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  addToCart(item: any): Observable<any> {
    return this.http.post(this.apiUrl, item);
  }

  updateCart(bookId: string, item: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${bookId}`, item);
  }

  removeFromCart(bookId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${bookId}`);
  }

}
