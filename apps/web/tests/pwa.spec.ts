import { describe, expect, it } from 'vitest'
import { pwaRegistrationTargets } from '../src/pwa.ts'

describe('pwa registration targets', () => {
  it('registers at the origin root for a root deployment', () => {
    const { scriptURL, scope } = pwaRegistrationTargets('https://dsh.example/', './manifest.webmanifest')
    expect(scriptURL.href).toBe('https://dsh.example/sw.js')
    expect(scope).toBe('/')
  })

  it('keeps the path prefix of a sub-path deployment', () => {
    const { scriptURL, scope } = pwaRegistrationTargets('https://dsh.example/dsh/', './manifest.webmanifest')
    expect(scriptURL.href).toBe('https://dsh.example/dsh/sw.js')
    expect(scope).toBe('/dsh/')
  })

  it('uses an absolute manifest link as the base', () => {
    const { scriptURL, scope } = pwaRegistrationTargets('https://dsh.example/dsh/', '/manifest.webmanifest')
    expect(scriptURL.href).toBe('https://dsh.example/sw.js')
    expect(scope).toBe('/')
  })

  it('falls back to the document base without a manifest', () => {
    const { scriptURL, scope } = pwaRegistrationTargets('https://dsh.example/app/', null)
    expect(scriptURL.href).toBe('https://dsh.example/app/sw.js')
    expect(scope).toBe('/app/')
  })
})
