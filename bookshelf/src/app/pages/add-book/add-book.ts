import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-add-book',
  imports: [RouterLink],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css',
})
export class AddBook {
  private router = inject(Router);
  private bookService = inject(BookService);

  title = signal('');
  author = signal('');
  year = signal(new Date().getFullYear());
  genre = signal('Tecnico');
  rating = signal(4);
  description = signal('');

  isValid = computed(
    () =>
      this.title().trim().length > 1 &&
      this.author().trim().length > 1 &&
      this.description().trim().length > 8
  );

  submit() {
    if (!this.isValid()) return;

    this.bookService.addBook({
      title: this.title(),
      author: this.author(),
      year: this.year(),
      genre: this.genre(),
      rating: this.rating(),
      description: this.description(),
      available: true,
    });

    this.router.navigate(['/libros']);
  }
}
