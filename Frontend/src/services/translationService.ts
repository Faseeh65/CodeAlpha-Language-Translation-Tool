import { TRANSLATION_TIMEOUT_MS } from '../data/appConfig';

interface MyMemoryResponse {
  responseData?: {
    translatedText?: string;
  };
  responseStatus?: number;
  responseDetails?: string;
}

export async function translateText(
  text: string,
  sourceLang: string,
  targetLang: string,
  signal?: AbortSignal,
): Promise<string> {
  const params = new URLSearchParams({
    q: text,
    langpair: `${sourceLang}|${targetLang}`,
  });
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), TRANSLATION_TIMEOUT_MS);

  signal?.addEventListener('abort', () => controller.abort(), { once: true });

  const response = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`, {
    signal: controller.signal,
  }).finally(() => window.clearTimeout(timeoutId));

  if (!response.ok) {
    throw new Error('Translation request failed.');
  }

  const data = (await response.json()) as MyMemoryResponse;

  if (data.responseStatus && data.responseStatus >= 400) {
    throw new Error(data.responseDetails || 'Translation failed.');
  }

  const translatedText = data.responseData?.translatedText;

  if (!translatedText) {
    throw new Error('No translated text returned.');
  }

  return translatedText;
}
