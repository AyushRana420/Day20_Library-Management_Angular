import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Book } from '../models/model.book';
import { HoverHighlightDirective } from '../Directive/hover-highlight.directive';
import { PriceInrPipe } from '../Pipes/price-inr-pipe';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, FormsModule,HoverHighlightDirective,PriceInrPipe],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookListComponent {
      filterTerm = '';

  books: Book[] = [
    { id: 1, title: 'Modern Angular', author: 'A. Author', price: 899, inStock: true, newArrival: false, description: 'A guide to Angular' },
    { id: 2, title: 'TypeScript Deep Dive', author: 'B. Writer', price: 650, inStock: true, newArrival: true, description: 'TS fundamentals' },
    { id: 3, title: 'Webcam 1080p', author: 'C. Dev', price: 1299, inStock: false, newArrival: false, description: 'Full HD webcam' },
    { id: 4, title: 'Angular Patterns', author: 'D. Engineer', price: 499, inStock: true, newArrival: true, description: 'Patterns & best practices' },
    { id: 5, title: 'CSS Mastery', author: 'E. Stylist', price: 999, inStock: false, newArrival: false, description: 'Modern CSS tips' }
  ];

  // Search Filter
  get filteredBooks(): Book[] {
    return this.books.filter(book =>
      book.title.toLowerCase().includes(this.filterTerm.toLowerCase())
    );
  }
}