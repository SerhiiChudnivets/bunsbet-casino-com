import React from 'react'

interface MediaFile {
  id?: number
  name?: string
  url?: string
  alt?: string
  alternativeText?: string
}

interface ContentSection {
  id?: number
  heading?: string
  text?: string
  image?: MediaFile
  cta_text?: string
  cta_link?: string
  layout?: string
}

interface PageData {
  title: string
  slug: string
  content?: string
  seo_title?: string
  seo_description?: string
  html_head?: string
  hero_title?: string
  hero_subtitle?: string
  hero_badge?: string
  hero_image?: MediaFile
  cta_text?: string
  cta_link?: string
  sections?: ContentSection[]
  template?: string
  faq_title?: string
  FAQ?: { id?: number; question: string; answer: string }[]
}

interface SiteData {
  name: string
  url: string
  site_name?: string
  accent_color?: string
  footer_text?: string
  allow_indexing?: boolean
  logo?: MediaFile
  login_text?: string
  register_text?: string
  redirect_link?: string
  pages?: PageData[]
  header_menu?: any[]
  footer_menu?: any[]
}

const getMediaAlt = (media?: MediaFile | null, fallback = '') => {
  if (!media) return fallback
  return media.alt || media.alternativeText || media.name || fallback
}

const styles = `
  .rfrfeww2xw3j {
    font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif;
    background: #1a1a2e;
    color: #f5f5f5;
    min-height: 100vh;
  }

  .mam7ubs0nmrl {
    background: rgba(26, 26, 46, 0.95);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid #2a2a4a;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .ryb9p0ra541f {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .wrabo5g68r75 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #ffd700;
    text-decoration: none;
  }

  .b8wvbhvtyy5j {
    display: flex;
    gap: 1.5rem;
  }

  .b8wvbhvtyy5j a {
    color: #a0a0a0;
    text-decoration: none;
    transition: color 0.3s;
  }

  .b8wvbhvtyy5j a:hover {
    color: #ffd700;
  }

  .c0io1u8yoxgt {
    padding: 4rem 1rem;
    text-align: center;
    background: linear-gradient(180deg, #2a2a4a 0%, #1a1a2e 100%);
    position: relative;
  }

  .fenud3z2yc6j {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center;
    opacity: 0.2;
  }

  .rowza2ybcvgj {
    position: relative;
    max-width: 800px;
    margin: 0 auto;
  }

  .c0io1u8yoxgt h1 {
    font-size: 3rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .c0io1u8yoxgt p {
    font-size: 1.25rem;
    color: #a0a0a0;
    margin-bottom: 2rem;
  }

  .prkzuricnkte {
    display: inline-block;
    background: #ffd700;
    color: #1a1a2e;
    padding: 0.75rem 2rem;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
    transition: transform 0.3s, opacity 0.3s;
  }

  .prkzuricnkte:hover {
    transform: translateY(-2px);
    opacity: 0.9;
  }

  .ggklcm3acnq4 {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .ggklcm3acnq4 h1, .ggklcm3acnq4 h2, .ggklcm3acnq4 h3 {
    color: #ffd700;
    margin: 2rem 0 1rem;
  }

  .ggklcm3acnq4 p {
    color: #c0c0c0;
    line-height: 1.8;
    margin-bottom: 1.5rem;
  }

  .ggklcm3acnq4 a {
    color: #ffd700;
  }

  .mup5fb2ywj5d {
    padding: 3rem 1rem;
    max-width: 1200px;
    margin: 0 auto;
  }

  .be248s3qig4g {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
  }

  .be248s3qig4g.zdxq630m4c8g {
    direction: rtl;
  }

  .be248s3qig4g.zdxq630m4c8g > * {
    direction: ltr;
  }

  .mup5fb2ywj5d h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 1rem;
  }

  .mup5fb2ywj5d p {
    color: #a0a0a0;
    line-height: 1.8;
  }

  .mup5fb2ywj5d img {
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.3);
  }

  .qb15jbb6c8cj {
    background: #0f0f1a;
    border-top: 1px solid #2a2a4a;
    padding: 2rem 1rem;
    text-align: center;
    color: #606060;
  }

  .v2upy0pe5g2s {
    max-width: 900px;
    margin: 0 auto;
    padding: 3rem 1rem;
  }

  .v2upy0pe5g2s h2 {
    font-size: 2rem;
    color: #ffd700;
    margin-bottom: 2rem;
    text-align: center;
  }

  .kl1dlaz4lpia {
    background: #1e1e3a;
    border: 1px solid #2a2a4a;
    border-radius: 8px;
    margin-bottom: 1rem;
    padding: 1.25rem 1.5rem;
  }

  .ndw20vzu6njz {
    font-size: 1.125rem;
    font-weight: 600;
    color: #ffd700;
    margin-bottom: 0.75rem;
  }

  .ncbz8c87jrut {
    color: #a0a0a0;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .c0io1u8yoxgt h1 { font-size: 2rem; }
    .be248s3qig4g { grid-template-columns: 1fr; }
    .b8wvbhvtyy5j { display: none; }
  }
`

export default function DefaultTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="rfrfeww2xw3j">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="mam7ubs0nmrl">
        <div className="ryb9p0ra541f">
          <a href="/" className="wrabo5g68r75">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '40px'}} /> : siteName}
          </a>
          <nav className="b8wvbhvtyy5j">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <section className="c0io1u8yoxgt">
        {page.hero_image?.url && (
          <div className="fenud3z2yc6j" style={{ backgroundImage: `url(${page.hero_image.url})` }} />
        )}
        <div className="rowza2ybcvgj">
          {page.hero_badge && <span style={{background: 'rgba(255,215,0,0.2)', color: '#ffd700', padding: '0.25rem 1rem', borderRadius: '20px', fontSize: '0.875rem'}}>{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p>{page.hero_subtitle}</p>}
          {page.cta_text && page.cta_link && (
            <a href={page.cta_link} className="prkzuricnkte">{page.cta_text}</a>
          )}
        </div>
      </section>

      {page.content && (
        <div className="ggklcm3acnq4" dangerouslySetInnerHTML={{ __html: page.content }} />
      )}

      {page.sections?.map((section, index) => (
        <section key={section.id || index} className="mup5fb2ywj5d">
          <div className={`be248s3qig4g ${section.layout === 'text-right' ? 'zdxq630m4c8g' : ''}`}>
            <div>
              {section.heading && <h2>{section.heading}</h2>}
              {section.text && <div dangerouslySetInnerHTML={{ __html: section.text }} />}
              {section.cta_text && section.cta_link && (
                <a href={section.cta_link} className="prkzuricnkte" style={{marginTop: '1rem'}}>{section.cta_text}</a>
              )}
            </div>
            {section.image?.url && (
              <div>
                <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />
              </div>
            )}
          </div>
        </section>
      ))}

      {page.FAQ && page.FAQ.length > 0 && (
        <div className="v2upy0pe5g2s">
          {page.faq_title && <h2>{page.faq_title}</h2>}
          {page.FAQ.map((item, index) => (
            <div key={item.id || index} className="kl1dlaz4lpia">
              <div className="ndw20vzu6njz">{item.question}</div>
              <div className="ncbz8c87jrut">{item.answer}</div>
            </div>
          ))}
        </div>
      )}

      <footer className="qb15jbb6c8cj">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`}
      </footer>
    </div>
  )
}
