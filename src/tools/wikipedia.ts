export async function searchWikipedia(query: string) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    throw new Error('Please provide a Wikipedia topic to search.');
  }

  const articleSlug = encodeURIComponent(trimmedQuery.replace(/\s+/g, '_'));
  const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${articleSlug}`);

  if (!response.ok) {
    throw new Error(`No Wikipedia summary was found for "${trimmedQuery}".`);
  }

  const data: {
    title?: string;
    extract?: string;
    content_urls?: {
      desktop?: {
        page?: string;
      };
    };
  } = await response.json();

  const title = data.title ?? trimmedQuery;
  const summary = data.extract ?? 'No summary text was returned.';
  const url = data.content_urls?.desktop?.page;

  return [`Wikipedia summary for ${title}:`, summary, url ? `Source: ${url}` : '']
    .filter(Boolean)
    .join('\n\n');
}