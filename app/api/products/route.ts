import { NextResponse } from 'next/server';

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000;
const FETCH_TIMEOUT_MS = 10000;

async function fetchWithRetry(url: string, retries = MAX_RETRIES): Promise<Response> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; TechSurvi/1.0)',
          'Accept': 'application/json',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: Failed to fetch from external API`);
      }

      return res;
    } catch (error) {
      clearTimeout(undefined as any);
      console.warn(`Fetch attempt ${attempt}/${retries} failed:`, error);

      if (attempt === retries) {
        throw error;
      }

      // Exponential backoff
      const delay = RETRY_DELAY_MS * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error('Max retries exceeded');
}

export async function GET() {
  try {
    const res = await fetchWithRetry('https://fakestoreapi.com/products');
    const data = await res.json();
    
    // Cache response for 5 minutes in production
    const response = NextResponse.json(data);
    response.headers.set('Cache-Control', 'public, max-age=300, s-maxage=300');
    
    return response;
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to load products. Please try again later.' },
      { status: 503 }
    );
  }
}
