import assert from 'node:assert/strict'
import test from 'node:test'
import ar from '../src/locales/ar.json' with { type: 'json' }
import en from '../src/locales/en.json' with { type: 'json' }

function* messages(node, path = '') {
  for (const [key, value] of Object.entries(node)) {
    const id = path ? path + '.' + key : key
    if (typeof value === 'string') yield [id, value]
    else yield* messages(value, id)
  }
}

test('Arabic copy keeps Soar and Soar POS in Latin letters', () => {
  const arabic = Object.fromEntries(messages(ar))
  for (const [id, text] of messages(en)) {
    // "Ready to Soar?" uses the verb.
    if (id === 'cta.title_accent') continue
    const brand = text.match(/\bSoar(?: POS)?\b/)?.[0]
    if (brand) assert.ok(arabic[id]?.includes(brand), id)
  }
  for (const [id, text] of Object.entries(arabic)) {
    const plain = text.normalize('NFKC').replace(/[\u0640\u064b-\u065f\u0670]/gu, '')
    assert.doesNotMatch(plain, /(?<![ء-ي])[وف]?[بل]?(?:ال)?سوا?ر(?![ء-ي])/u, id)
  }
})
