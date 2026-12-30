const API_URL = 'https://api.mymemory.translated.net/get';
const CACHE_KEY = 'salsa-journal-auto-translation-v1';
const MAX_REQUEST_BYTES = 450;

type TranslationResponse = {
  responseStatus?: number;
  responseDetails?: string;
  quotaFinished?: boolean;
  responseData?: { translatedText?: string };
};

function readCache(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
  } catch {
    return {};
  }
}

function splitText(value: string): string[] {
  const chunks: string[] = [];
  let current = '';
  const parts = value.match(/\s+|[^\s]+/gu) ?? [value];

  for (const part of parts) {
    if (new TextEncoder().encode(current + part).length <= MAX_REQUEST_BYTES) {
      current += part;
      continue;
    }

    if (current) chunks.push(current);
    current = '';

    // Split an unusually long unbroken token by Unicode character.
    for (const character of part) {
      if (new TextEncoder().encode(current + character).length > MAX_REQUEST_BYTES) {
        chunks.push(current);
        current = '';
      }
      current += character;
    }
  }

  if (current) chunks.push(current);
  return chunks;
}

async function translateChunk(text: string, source: string, target: string, cache: Record<string, string>) {
  const key = `${source}:${target}:${text}`;
  if (cache[key]) return cache[key];

  const params = new URLSearchParams({ q: text, langpair: `${source}|${target}` });
  const response = await fetch(`${API_URL}?${params}`);
  if (!response.ok) throw new Error(`Translation service returned ${response.status}`);

  const data = (await response.json()) as TranslationResponse;
  if (data.quotaFinished || data.responseStatus !== 200 || !data.responseData?.translatedText) {
    throw new Error(data.responseDetails || 'Translation quota or service unavailable');
  }

  // The service may return HTML entities; use a detached element to decode them safely.
  const decoder = document.createElement('textarea');
  decoder.innerHTML = data.responseData.translatedText;
  const translated = decoder.value;
  cache[key] = translated;
  return translated;
}

function showTranslationNotice(target: string) {
  let notice = document.getElementById('translationNotice');
  if (!notice) {
    notice = document.createElement('p');
    notice.id = 'translationNotice';
    notice.setAttribute('role', 'status');
    notice.style.cssText = 'position:fixed;left:50%;bottom:1rem;transform:translateX(-50%);z-index:999;background:#161b22;color:#fff;padding:.7rem 1rem;border-radius:.65rem;box-shadow:0 4px 18px #0003;max-width:calc(100vw - 2rem);font:14px system-ui';
    document.body.append(notice);
  }
  notice.textContent = target === 'id'
    ? 'Terjemahan otomatis sedang tidak tersedia. Coba lagi nanti.'
    : 'Automatic translation is unavailable right now. Please try again later.';
}

export function setupAutomaticTranslation() {
  const target = document.documentElement.lang;
  const source = document.documentElement.dataset.translationSource || target;
  if (source === target || !['en', 'id'].includes(source) || !['en', 'id'].includes(target)) return;

  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || !node.textContent?.trim()) return NodeFilter.FILTER_REJECT;
      if (parent.closest('script, style, noscript, textarea, input, select, option, svg, [data-no-translate]')) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);

  void (async () => {
    const cache = readCache();
    let cursor = 0;
    let failed = false;

    async function worker() {
      while (cursor < nodes.length && !failed) {
        const node = nodes[cursor++];
        const original = node.textContent ?? '';
        const chunks = splitText(original);
        try {
          const translated = await Promise.all(chunks.map((chunk) => translateChunk(chunk, source, target, cache)));
          node.textContent = translated.join('');
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
          } catch {
            // Translation still works when browser storage is disabled or full.
          }
        } catch {
          failed = true;
        }
      }
    }

    await Promise.all(Array.from({ length: 3 }, worker));

    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!failed && description?.content) {
      try {
        description.content = await translateChunk(description.content, source, target, cache);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
        } catch {
          // Ignore unavailable browser storage.
        }
      } catch {
        failed = true;
      }
    }

    if (failed) showTranslationNotice(target);
  })();
}
