import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { Credentials } from '../data/users';

export class AccountApi {
  constructor(private readonly request: APIRequestContext) {}

  async createUser(user: Credentials): Promise<string> {
    const response = await this.request.post('/Account/v1/User', { data: user });
    await assertStatus(response, [201], 'crear el usuario de prueba');
    const { userID, userId } = await response.json();
    return userID ?? userId;
  }

  async deleteUser(id: string, user: Credentials): Promise<void> {
    const tokenResponse = await this.request.post('/Account/v1/GenerateToken', { data: user });
    await assertStatus(tokenResponse, [200], 'obtener el token de limpieza');
    const { token } = await tokenResponse.json();
    const response = await this.request.delete(`/Account/v1/User/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    await assertStatus(response, [200, 204], 'eliminar el usuario de prueba');
  }
}

async function assertStatus(response: APIResponse, expected: number[], action: string) {
  if (!expected.includes(response.status())) {
    throw new Error(`No se pudo ${action}: HTTP ${response.status()} ${await response.text()}`);
  }
}
