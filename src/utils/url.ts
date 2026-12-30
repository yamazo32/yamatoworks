// src/utils/url.ts
export function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function withBase(urlPath: string): string {
  const basePath = getBasePath();
  if (!urlPath) return basePath;
  if (/^(https?:)?\/\//i.test(urlPath)) return urlPath;
  if (urlPath.startsWith('#') || urlPath.startsWith('?')) {
    return `${basePath}${urlPath}`;
  }

  const cleanRelative = urlPath.replace(/^\/+/, '');
  if (cleanRelative === '') return basePath;

  if (basePath !== '/') {
    const prefix = basePath.slice(1, -1); // 例: '/app/' -> 'app'
    if (cleanRelative === prefix || cleanRelative.startsWith(`${prefix}/`)) {
      return `/${cleanRelative}`;
    }
  }

  return `${basePath}${cleanRelative}`;
}
