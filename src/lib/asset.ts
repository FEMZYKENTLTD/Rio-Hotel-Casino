/**
 * Resolve a public asset path against the deployment base.
 *
 * Image references are stored as plain relative paths so the
 * data stays portable, but they must be resolved to base-absolute URLs at the
 * point of use — otherwise they break on sub-path deployments (GitHub Pages
 * serves under /Rio-Hotel-Casino/) depending on the current browser URL.
 *
 *   asset('images/hero-exterior.jpg')  →  '/images/hero-exterior.jpg'        (base '/')
 *   asset('images/hero-exterior.jpg')  →  '/Rio-Hotel-Casino/images/…' (GH Pages)
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\/+/, '')}`;
}
