export const JIKAN_BASE = 'https://api.jikan.moe/v4';

/**
 * Search anime
 * - query: search term (empty string allowed)
 * - page: page number (1-based)
 * - signal: optional AbortSignal to allow cancellation
 */
export async function searchAnime(query: string, page = 1, signal?: AbortSignal) {
  const url = new URL(`${JIKAN_BASE}/anime`);
  if (query) url.searchParams.set('q', query);
  url.searchParams.set('page', String(page));
  url.searchParams.set('limit', '12'); // adjust page size if desired

  const res = await fetch(url.toString(), { signal });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Jikan API error ${res.status} ${text}`);
  }
  return res.json();
}

export async function getAnimeById(id: number, signal?: AbortSignal) {
  const res = await fetch(`${JIKAN_BASE}/anime/${id}`, { signal });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Jikan API error ${res.status} ${text}`);
  }
  return res.json();
}
