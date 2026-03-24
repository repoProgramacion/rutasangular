import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-detail',
  imports: [RouterLink],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private bookService = inject(BookService);

  private routeBookId = toSignal(
    this.route.paramMap.pipe(map((params) => Number(params.get('id') ?? 0))),
    { initialValue: 0 }
  );

  bookId = computed(() => this.routeBookId());
  book = computed(() => this.bookService.getBookById(this.bookId()));
  relatedBooks = computed(() => {
    const current = this.book();
    if (!current) return [];

    return this.bookService
      .books()
      .filter((book) => book.genre === current.genre && book.id !== current.id)
      .slice(0, 3);
  });

  constructor() {
    effect(() => {
      console.log(`[BookDetail] navegacion a libro ${this.bookId()}`);
    });
  }

  toggleAvailability() {
    this.bookService.toggleAvailability(this.bookId());
  }

  deleteAndGoBack() {
    this.bookService.deleteBook(this.bookId());
    this.router.navigate(['/libros']);
  }
}
