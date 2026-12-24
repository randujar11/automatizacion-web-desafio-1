import { expect } from '@playwright/test';
import { buildUser } from '../data/users';
import { Given, Then, When } from '../fixtures/test';

Given('que existe un usuario registrado', async ({ registeredUser }) => {
  expect(registeredUser.userName).toBeTruthy();
});

Given('que estoy en la página de login', async ({ loginPage }) => {
  await loginPage.open();
});

When('inicio sesión con sus credenciales', async ({ loginPage, registeredUser }) => {
  await loginPage.login(registeredUser);
});

When(
  'inicio sesión con su usuario y una contraseña incorrecta',
  async ({ loginPage, registeredUser }) => {
    await loginPage.login({ ...registeredUser, password: `${registeredUser.password}x` });
  },
);

When('inicio sesión con un usuario no registrado', async ({ loginPage }) => {
  await loginPage.login(buildUser());
});

When(
  'intento iniciar sesión con el usuario {string} y la contraseña {string}',
  async ({ loginPage }, userName: string, password: string) => {
    await loginPage.login({ userName, password });
  },
);

Then('accedo a mi perfil', async ({ page, profilePage }) => {
  await expect(page).toHaveURL(profilePage.url);
  await expect(profilePage.logoutButton).toBeVisible();
});

Then('el perfil muestra mi nombre de usuario', async ({ profilePage, registeredUser }) => {
  await expect(profilePage.userName).toHaveText(registeredUser.userName);
});

Then('veo el mensaje de error {string}', async ({ loginPage }, message: string) => {
  await expect(loginPage.errorMessage).toHaveText(message);
});

Then('se marcan como obligatorios los campos {string}', async ({ loginPage }, fields: string) => {
  const expected = fields.split(',').map((field) => field.trim());
  const inputs = { usuario: loginPage.userName, contraseña: loginPage.password };
  for (const [name, input] of Object.entries(inputs)) {
    if (expected.includes(name)) await expect(input).toContainClass('is-invalid');
    else await expect(input).not.toContainClass('is-invalid');
  }
});

Then('no se inicia ninguna sesión', async ({ page, loginPage }) => {
  await expect(page).toHaveURL(/\/login$/);
  await expect(loginPage.loginButton).toBeVisible();
  const cookies = await page.context().cookies();
  expect(cookies.map((cookie) => cookie.name)).not.toContain('token');
});
