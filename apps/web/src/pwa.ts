/**
 * Install-only PWA wiring for the thin web entry. Registers the network-only
 * service worker so a supporting browser can offer Add to Home Screen. No
 * offline cache.
 */

/**
 * Resolve the service-worker script and scope from the manifest's location, so
 * a deployment under a path prefix registers inside that prefix instead of the
 * origin root. The manifest sits at the application base in every build; the
 * document URL is the fallback when the page carries no manifest link.
 * @param documentHref - the document's base URI.
 * @param manifestHref - the manifest link's href, or null when absent.
 * @returns the absolute script URL and its scope path.
 */
export function pwaRegistrationTargets(
  documentHref: string,
  manifestHref: string | null,
): { scriptURL: URL; scope: string } {
  const manifestUrl = new URL(manifestHref ?? './manifest.webmanifest', documentHref)
  const base = new URL('.', manifestUrl)
  return { scriptURL: new URL('sw.js', base), scope: base.pathname }
}

/**
 * Register the service worker when the browser supports it. Registration
 * failure is non-fatal: the page still works as a tab.
 */
export function registerPwa(): void {
  if (!('serviceWorker' in navigator)) return
  const manifestHref = document.querySelector('link[rel="manifest"]')?.getAttribute('href') ?? null
  const { scriptURL, scope } = pwaRegistrationTargets(document.baseURI, manifestHref)
  void navigator.serviceWorker.register(scriptURL, { scope }).catch(() => {
    // Registration failure is non-fatal: the page still works as a tab.
  })
}
