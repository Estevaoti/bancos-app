const API_URL = 'https://brasilapi.com.br/api/banks/v1';
const TIMEOUT_MS = 10000;

// Erros lançados com códigos simples; a tela os converte em mensagens amigáveis.
export async function fetchBanks(signal) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort('timeout'), TIMEOUT_MS);
  signal?.addEventListener('abort', () => controller.abort('cancelled'));

  let response;
  try {
    response = await fetch(API_URL, { signal: controller.signal });
  } catch (e) {
    if (controller.signal.reason === 'cancelled') throw new Error('CANCELLED');
    throw new Error(controller.signal.reason === 'timeout' ? 'TIMEOUT' : 'NETWORK');
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) throw new Error(`HTTP_${response.status}`);

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('INVALID_RESPONSE');
  }
  if (!Array.isArray(data)) throw new Error('INVALID_RESPONSE');
  return data;
}
