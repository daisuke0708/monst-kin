const CACHE_NAME = 'monst-kin-app-v22';
const APP_CACHE_PREFIX = 'monst-kin-app-';

const CORE_ASSETS = [
  './index.html',
  './chars.js',
  './events.js',
  './skills.js',
  './manifest.webmanifest'
];
const CORE_PATHS = new Set(
  CORE_ASSETS.map(p => new URL(p, self.location).pathname)
);
const FALLBACK_URL = new URL('./index.html', self.location).href;
const SCOPE_PATH = new URL('./', self.location).pathname;
const INDEX_PATH = new URL('./index.html', self.location).pathname;

// オフライン表示に必須のファイル。取得失敗時はインストールを失敗させる
const REQUIRED_ASSET = './index.html';

// リダイレクト経由のレスポンスは、ページ遷移に返すとブラウザに拒否されるため、本文から作り直して保存する
async function toCacheable(response) {
  if (!response.redirected) return response;
  const body = await response.clone().blob();
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  });
}

// 1件ずつ取得して保存する。失敗した場合は例外を投げる
async function precache(cache, path) {
  const url = new URL(path, self.location).href;
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error('取得失敗: ' + path + ' (' + response.status + ')');
  }
  const key = (path === REQUIRED_ASSET) ? FALLBACK_URL : url;
  await cache.put(key, await toCacheable(response));
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async cache => {
      const results = await Promise.allSettled(
        CORE_ASSETS.map(path => precache(cache, path))
      );
      // index.html が保存できなかった場合のみインストールを失敗させる
      const required = results[CORE_ASSETS.indexOf(REQUIRED_ASSET)];
      if (required.status === 'rejected') {
        throw required.reason;
      }
      // manifest の失敗は無視してインストールを続行する
      // ホーム画面PWAはアプリを閉じずに中断されることが多く、待機のままだと
      // 新版がいつまでも有効化されないため、旧版の終了を待たずに切り替える
      await self.skipWaiting();
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys =>
        Promise.all(
          keys
            .filter(key =>
              key.startsWith(APP_CACHE_PREFIX) &&
              key !== CACHE_NAME
            )
            .map(key => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // 外部オリジン（Supabase・CDN等）は一切介入せず、キャッシュもしない
  if (url.origin !== self.location.origin) return;

  const isNav = request.mode === 'navigate';

  // ページ遷移は、アプリのルートと index.html だけを扱う（他のパスは素通し）
  if (isNav && url.pathname !== SCOPE_PATH && url.pathname !== INDEX_PATH) return;

  // このアプリの基本ファイル（HTML・chars.js・manifest）以外は介入しない
  if (!isNav && !CORE_PATHS.has(url.pathname)) return;

  // 保存先キー：ページ遷移は ?code= 等のクエリを含めず index.html に統一
  const cacheKey = isNav ? FALLBACK_URL : request;

  event.respondWith((async () => {
    // 1. ネットワーク優先。HTTPキャッシュも再検証させ、古い版が残り続けないようにする
    let response;
    try {
      response = await fetch(request, { cache: 'no-cache' });
    } catch (_) {
      // 5. ネットワーク取得に失敗した場合だけキャッシュを返す
      const cached = await caches.match(cacheKey, { cacheName: CACHE_NAME });
      if (cached) return cached;
      return new Response('オフラインです', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }

    // 2〜3. 正常（2xx）かつ同一オリジンの応答だけ保存する。500などのエラー応答は保存しない。失敗は握りつぶす
    if (response.ok && response.type === 'basic') {
      try {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(cacheKey, await toCacheable(response.clone()));
      } catch (_) {}
    }

    // 4. ネットワークのレスポンスを返す
    return response;
  })());
});
