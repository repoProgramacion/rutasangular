import { Component, computed, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-stats',
  imports: [RouterLink],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats {
  private bookService = inject(BookService);

  totalBooks = this.bookService.totalBooks;
  availableBooks = this.bookService.availableBooks;
  averageRating = this.bookService.averageRating;

  booksByGenre = computed(() => {
    const groups: Record<string, number> = {};
    for (const book of this.bookService.books()) {
      groups[book.genre] = (groups[book.genre] ?? 0) + 1;
    }

    return Object.entries(groups).map(([genre, count]) => ({ genre, count }));
  });

  topRated = computed(() =>
    [...this.bookService.books()]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3)
  );

  availabilityPercent = computed(() => {
    const total = this.totalBooks();
    if (total === 0) return 0;
    return Math.round((this.availableBooks() / total) * 100);
  });

  constructor() {
    effect(() => {
      document.title = `BookShelf Stats - ${this.totalBooks()} libros`;
    });
  }
}
