import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { HubLink, HUB_URL } from './HubLink.tsx'

describe('HubLink', () => {
  it('fuehrt mit einem echten Link zur Startseite des Dumble Hub', () => {
    const html = renderToStaticMarkup(createElement(HubLink))
    expect(HUB_URL).toBe('https://dumblehub.duckdns.org/')
    expect(html).toContain(`<a href="${HUB_URL}"`)
    expect(html).not.toContain('target=')
  })

  it('liest "Dumble Hub" vor, der Pfeil ist versteckt', () => {
    const html = renderToStaticMarkup(createElement(HubLink, { className: 'etikett' }))
    expect(html).toContain('class="etikett"')
    expect(html).toContain('<span aria-hidden="true">← </span>Dumble Hub</a>')
  })
})
