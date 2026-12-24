import { expect } from '@playwright/test';
import { Given, Then, When } from '../fixtures/test';

Given('que estoy en el catálogo de libros', async ({ bookStorePage }) => {
  await bookStorePage.open();
});

Given(
  'que el catálogo contiene libros relacionados con {string}',
  async ({ catalogApi }, keyword: string) => {
    const books = await catalogApi.booksMatching(keyword);
    expect(books, `El catálogo ya no tiene libros con "${keyword}"`).not.toHaveLength(0);
  },
);

Given(
  'que el catálogo no contiene libros relacionados con {string}',
  async ({ catalogApi }, keyword: string) => {
    const books = await catalogApi.booksMatching(keyword);
    expect(books, `El catálogo ahora sí tiene libros con "${keyword}"`).toHaveLength(0);
  },
);

When('busco {string}', async ({ bookStorePage }, keyword: string) => {
  await bookStorePage.search(keyword);
});

When('limpio la búsqueda', async ({ bookStorePage }) => {
  await expect(bookStorePage.rows).toHaveCount(0);
  await bookStorePage.clearSearch();
});

Then(
  'veo solo los libros del catálogo relacionados con {string}',
  async ({ bookStorePage, catalogApi }, keyword: string) => {
    const expected = await catalogApi.booksMatching(keyword);
    await expect(bookStorePage.titles).toHaveText(expected.map((book) => book.title));
  },
);

Then('veo todos los libros del catálogo', async ({ bookStorePage, catalogApi }) => {
  const expected = await catalogApi.allBooks();
  await expect(bookStorePage.titles).toHaveText(expected.map((book) => book.title));
});

Then('la lista de libros queda vacía', async ({ bookStorePage }) => {
  await expect(bookStorePage.rows).toHaveCount(0);
});

Then('no puedo avanzar ni retroceder de página', async ({ bookStorePage }) => {
  await expect(bookStorePage.previousButton).toBeDisabled();
  await expect(bookStorePage.nextButton).toBeDisabled();
});
