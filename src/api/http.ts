// Єдине місце, де виконуються HTTP-запити (fetch).
const BASE_URL = 'https://dummyjson.com';

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function http<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(BASE_URL + path, {
      ...init,
      headers: init?.body ? { 'Content-Type': 'application/json' } : undefined,
    });
  } catch {
    throw new HttpError(0, 'Немає з’єднання з сервером');
  }

  if (!response.ok) {
    throw new HttpError(response.status, `Помилка сервера (код ${response.status})`);
  }
  return (await response.json()) as T;
}
