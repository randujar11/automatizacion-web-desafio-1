import type { APIRequestContext } from '@playwright/test';

export interface Book {
  title: string;
  author: string;
  publisher: string;
}

export class CatalogApi {
  constructor(private readonly request: APIRequestContext) {}

  async allBooks(): Promise<Book[]> {
    const response = await this.request.get('/BookStore/v1/Books');
    if (!response.ok()) throw new Error(`No se pudo leer el catálogo: HTTP ${response.status()}`);
    const { books } = (await response.json()) as { books: Book[] };
    return books;
  }

  async booksMatching(keyword: string): Promise<Book[]> {
    const term = keyword.toLowerCase();
    return (await this.allBooks()).filter((book) =>
      [book.title, book.author, book.publisher].some((field) => field.toLowerCase().includes(term)),
    );
  }
}
