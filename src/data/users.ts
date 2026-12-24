import { randomInt } from 'node:crypto';

export interface Credentials {
  userName: string;
  password: string;
}

const nombres = ['maria', 'jose', 'carlos', 'ana', 'luis', 'carmen', 'pedro', 'daniela', 'miguel', 'andrea'];
const apellidos = ['gonzalez', 'rodriguez', 'perez', 'hernandez', 'garcia', 'martinez', 'ramirez', 'rojas', 'blanco', 'mendoza'];

const alAzar = (lista: string[]) => lista[randomInt(lista.length)];

// el número evita repetir usuarios que ya existan en el sitio
export function buildUser(): Credentials {
  const numero = randomInt(10_000, 100_000);
  return {
    userName: `${alAzar(nombres)}${alAzar(apellidos)}${numero}`,
    password: `Lectura${numero}!`,
  };
}
