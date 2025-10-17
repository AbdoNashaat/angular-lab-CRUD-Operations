import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnInit {
  displayedColumns: string[] = ['bookId', 'quantity', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  newItem = { bookId: '', quantity: 1 };
  editingItem: any = null;

  constructor(private cartService: CartService) { }

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCart().subscribe({
      next: (data: any) => {
        const items = data.items || data;
        this.dataSource.data = items;
      },
      error: err => console.error("error: ",err)
      
    });
  }

  addItem() {
    if (!this.newItem.bookId) return;
    this.cartService.addToCart(this.newItem).subscribe({
      next: () => {
        this.newItem = { bookId: '', quantity: 1 };
        this.loadCart();
      },
      error: err => console.error(err)
    });
  }

  startEdit(item: any) {
    this.editingItem = { ...item };
  }

  saveEdit() {
    this.cartService.updateCart(this.editingItem.bookId, this.editingItem).subscribe({
      next: () => {
        this.editingItem = null;
        this.loadCart();
      },
      error: err => console.error(err)
    });
  }

  cancelEdit() {
    this.editingItem = null;
  }

  removeItem(bookId: string) {
    this.cartService.removeFromCart(bookId).subscribe({
      next: () => this.loadCart(),
      error: err => console.error(err)
    });
  }
}
