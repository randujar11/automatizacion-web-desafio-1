import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const urls: Record<string, string | undefined> = {
  demoqa: 'https://demoqa.com',
  custom: process.env.BASE_URL,
};

const name = process.env.TEST_ENV || 'demoqa';
const baseURL = urls[name];
if (!baseURL) throw new Error(`Ambiente "${name}" sin URL. Revisa TEST_ENV y BASE_URL en .env`);

const userName = process.env.BOOKSTORE_USERNAME;
const password = process.env.BOOKSTORE_PASSWORD;
if (Boolean(userName) !== Boolean(password)) {
  throw new Error('BOOKSTORE_USERNAME y BOOKSTORE_PASSWORD van juntas');
}

export const environment = {
  name,
  baseURL,
  blockThirdParty: process.env.BLOCK_THIRD_PARTY !== 'false',
  credentials: userName && password ? { userName, password } : undefined,
};
