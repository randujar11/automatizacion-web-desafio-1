import * as allure from 'allure-js-commons';
import { test as base, createBdd } from 'playwright-bdd';
import { environment } from '../../config/environment';
import { AccountApi } from '../api/AccountApi';
import { CatalogApi } from '../api/CatalogApi';
import { buildUser, type Credentials } from '../data/users';
import { BookStorePage } from '../pages/BookStorePage';
import { LoginPage } from '../pages/LoginPage';
import { ProfilePage } from '../pages/ProfilePage';
import { blockThirdParty } from '../support/blockThirdParty';

interface Fixtures {
  loginPage: LoginPage;
  profilePage: ProfilePage;
  bookStorePage: BookStorePage;
  catalogApi: CatalogApi;
  registeredUser: Credentials;
}

export const test = base.extend<Fixtures>({
  context: async ({ context }, use) => {
    if (environment.blockThirdParty) await blockThirdParty(context, environment.baseURL);
    await use(context);
  },

  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  profilePage: async ({ page }, use) => use(new ProfilePage(page)),
  bookStorePage: async ({ page }, use) => use(new BookStorePage(page)),
  catalogApi: async ({ request }, use) => use(new CatalogApi(request)),

  registeredUser: async ({ request }, use, testInfo) => {
    if (environment.credentials) {
      await use(environment.credentials);
      return;
    }
    const accountApi = new AccountApi(request);
    const user = buildUser();
    const id = await accountApi.createUser(user);
    await use(user);
    // si falla el borrado queda anotado en el reporte, no rompe el test
    await accountApi.deleteUser(id, user).catch((error: Error) => {
      testInfo.annotations.push({ type: 'limpieza pendiente', description: error.message });
    });
  },
});

export const { Given, When, Then, BeforeScenario } = createBdd(test);

BeforeScenario(async ({ $testInfo, $tags }) => {
  await allure.feature($testInfo.titlePath[1]);
  await allure.severity($tags.includes('@smoke') ? 'critical' : 'normal');
});
