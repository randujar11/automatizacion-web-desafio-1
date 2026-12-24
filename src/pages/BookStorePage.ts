import type { Locator, Page } from '@playwright/test';

export class BookStorePage {
  readonly searchBox: Locator;
  readonly rows: Locator;
  readonly titles: Locator;
  readonly previousButton: Locator;
  readonly nextButton: Locator;

  constructor(private readonly page: Page) {
    const store = page.locator('.books-wrapper');
    this.searchBox = store.getByPlaceholder('Type to search');
    this.rows = store.locator('tbody tr');
    this.titles = this.rows.getByRole('link');
    this.previousButton = store.getByRole('button', { name: 'Previous' });
    this.nextButton = store.getByRole('button', { name: 'Next' });
  }

  async open() {
    await this.page.goto('/books', { waitUntil: 'domcontentloaded' });
    // si no, la tabla sin cargar parece una búsqueda vacía
    await this.rows.first().waitFor();
  }

  async search(keyword: string) {
    await this.searchBox.fill(keyword);
  }

  async clearSearch() {
    await this.searchBox.clear();
  }
}
