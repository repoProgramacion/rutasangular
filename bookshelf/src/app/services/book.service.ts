import { Injectable, computed, effect, signal } from '@angular/core';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private booksSignal = signal<Book[]>([
    {
      id: 1,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      year: 2008,
      genre: 'Tecnico',
      rating: 5,
      description: 'Guia esencial para escribir codigo mantenible y legible.',
      available: true,
    },
    {
      id: 2,
      title: 'Cien Anos de Soledad',
      author: 'Gabriel Garcia Marquez',
      year: 1967,
      genre: 'Novela',
      rating: 5,
      description: 'Clasico del realismo magico latinoamericano.',
      available: true,
    },
    {
      id: 3,
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt',
      year: 1999,
      genre: 'Tecnico',
      rating: 5,
      description: 'Practicas concretas para ser un desarrollador profesional.',
      available: false,
    },
    {
      id: 4,
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      year: 2011,
      genre: 'Historia',
      rating: 4,
      description: 'Resumen claro de la evolucion de la humanidad.',
      available: true,
    },
    {
      id: 5,
      title: 'Design Patterns',
      author: 'Gang of Four',
      year: 1994,
      genre: 'Tecnico',
      rating: 5,
      description: 'Libro fundacional de patrones de diseno de software.',
      available: true,
    },
  ]);

  readonly books = this.booksSignal.asReadonly();
  searchTerm = signal('');
  genreFilter = signal('');

  totalBooks = computed(() => this.books().length);
  availableBooks = computed(() => this.books().filter((book) => book.available).length);
  averageRating = computed(() => {
    const allBooks = this.books();
    if (allBooks.length === 0) return 0;
    const total = allBooks.reduce((acc, book) => acc + book.rating, 0);
    return Math.round((total / allBooks.length) * 10) / 10;
  });

  genres = computed(() => {
    const unique = new Set(this.books().map((book) => book.genre));
    return [...unique].sort();
  });

  filteredBooks = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();
    const genre = this.genreFilter();

    return this.books().filter((book) => {
      const matchesSearch =
        !search ||
        book.title.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search);
      const matchesGenre = !genre || book.genre === genre;
      return matchesSearch && matchesGenre;
    });
  });

  constructor() {
    effect(() => {
      console.log(
        `[BookService] Total: ${this.totalBooks()} | Disponibles: ${this.availableBooks()}`
      );
    });
  }

  getBookById(id: number): Book | undefined {
    return this.books().find((book) => book.id === id);
  }

  addBook(book: Omit<Book, 'id'>) {
    const maxId = Math.max(0, ...this.books().map((item) => item.id));
    this.booksSignal.update((list) => [...list, { ...book, id: maxId + 1 }]);
  }

  toggleAvailability(id: number) {
    this.booksSignal.update((list) =>
      list.map((book) =>
        book.id === id ? { ...book, available: !book.available } : book
      )
    );
  }

  deleteBook(id: number) {
    this.booksSignal.update((list) => list.filter((book) => book.id !== id));
  }
}
