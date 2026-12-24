/* 뮤트 스튜디오 — 가벼운 app-shell Service Worker
   전략: 네트워크 우선(network-first) → 실패하면 캐시 폴백(offline cache fallback).
   앱 셸(HTML · 매니페스트 · 아이콘 · 예시 사진)만 캐시하고, 그 밖의 요청(광고 등)은 건드리지 않습니다.
   새 배포를 즉시 반영하려면 아래 CACHE_VERSION을 올려 주세요. */
const CACHE_VERSION = 'mute-studio-shell-v8';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/apple-touch-icon.png',
  '/sample.jpg'
];
const SHELL_PATHS = new Set(APP_SHELL);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(APP_SHELL.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isNavigate = req.mode === 'navigate';
  const isShell = SHELL_PATHS.has(url.pathname) || isNavigate;
  if (!isShell) return; // 앱 셸 외 요청은 브라우저 기본 처리

  event.respondWith((async () => {
    try {
      const res = await fetch(req);
      if (res && res.ok) {
        const copy = res.clone();
        const key = isNavigate ? '/index.html' : url.pathname;
        caches.open(CACHE_VERSION).then(cache => cache.put(key, copy)).catch(() => {});
      }
      return res;
    } catch (_) {
      const cache = await caches.open(CACHE_VERSION);
      if (isNavigate) {
        return (await cache.match('/index.html')) || (await cache.match('/')) || Response.error();
      }
      return (await cache.match(url.pathname)) || Response.error();
    }
  })());
});
