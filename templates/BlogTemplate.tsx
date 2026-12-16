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
  .eaih3hypdc9p {
    font-family: 'Georgia', 'Times New Roman', serif;
    background: #fafafa;
    color: #333;
    min-height: 100vh;
  }

  .g6topltipcn5 {
    background: #fff;
    border-bottom: 1px solid #eee;
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .bx80lxdk652k {
    max-width: 700px;
    margin: 0 auto;
    padding: 0 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .fka08hasm3od {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.25rem;
    font-weight: 700;
    color: #1a1a1a;
    text-decoration: none;
  }

  .okslrl9rf6i1 {
    display: flex;
    gap: 1.5rem;
  }

  .okslrl9rf6i1 a {
    color: #666;
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s;
  }

  .okslrl9rf6i1 a:hover {
    color: #1a1a1a;
  }

  .xj8xmv8n847r {
    max-width: 700px;
    margin: 0 auto;
    padding: 3rem 1.5rem;
  }

  .v3yim2wmugva {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #eee;
  }

  .vmfp95dvwm64 {
    display: inline-block;
    background: #f0f0f0;
    color: #666;
    padding: 0.25rem 0.75rem;
    border-radius: 4px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 1rem;
  }

  .xj8xmv8n847r h1 {
    font-size: 2.5rem;
    line-height: 1.2;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 400;
  }

  .myf5mq2vqtjj {
    font-size: 1.25rem;
    color: #666;
    line-height: 1.6;
    font-style: italic;
  }

  .p4dtavtfz4jj {
    width: 100%;
    margin: 2rem 0;
    border-radius: 8px;
  }

  .rb84qtybt2b0 {
    font-size: 1.125rem;
    line-height: 1.9;
    color: #444;
  }

  .rb84qtybt2b0 h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin: 3rem 0 1.5rem;
    font-weight: 400;
  }

  .rb84qtybt2b0 h3 {
    font-size: 1.375rem;
    color: #1a1a1a;
    margin: 2.5rem 0 1rem;
    font-weight: 600;
  }

  .rb84qtybt2b0 p {
    margin-bottom: 1.75rem;
  }

  .rb84qtybt2b0 a {
    color: #0066cc;
    text-decoration: underline;
  }

  .rb84qtybt2b0 blockquote {
    border-left: 3px solid #ddd;
    padding-left: 1.5rem;
    margin: 2rem 0;
    font-style: italic;
    color: #666;
  }

  .rb84qtybt2b0 ul, .rb84qtybt2b0 ol {
    margin: 1.5rem 0;
    padding-left: 1.5rem;
  }

  .rb84qtybt2b0 li {
    margin-bottom: 0.75rem;
  }

  .rb84qtybt2b0 img {
    max-width: 100%;
    border-radius: 8px;
    margin: 2rem 0;
  }

  .j8s8u3jiann3 {
    margin: 3rem 0;
    padding: 2rem;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  }

  .j8s8u3jiann3 h2 {
    font-size: 1.5rem;
    color: #1a1a1a;
    margin-bottom: 1rem;
    font-weight: 600;
    font-family: 'Space Grotesk', sans-serif;
  }

  .bhkey0p0trr2 {
    color: #555;
    line-height: 1.8;
  }

  .j8s8u3jiann3 img {
    width: 100%;
    border-radius: 8px;
    margin-top: 1.5rem;
  }

  .vm6ajnq9wqov {
    display: inline-block;
    background: #1a1a1a;
    color: #fff;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 0.9rem;
    text-decoration: none;
    margin-top: 1rem;
    transition: background 0.3s;
  }

  .vm6ajnq9wqov:hover {
    background: #333;
  }

  .las6orum5e6y {
    background: #fff;
    border-top: 1px solid #eee;
    padding: 2rem;
    text-align: center;
    color: #999;
    font-size: 0.875rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .gx0zhgsbcvsg {
    margin: 3rem 0;
  }

  .gx0zhgsbcvsg h2 {
    font-size: 1.75rem;
    color: #1a1a1a;
    margin-bottom: 1.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .sjgxpd7qyynx {
    padding: 1.5rem 0;
    border-bottom: 1px solid #eee;
  }

  .oaatgtw65pa7 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 0.5rem;
    font-family: 'Space Grotesk', sans-serif;
  }

  .ns2v9wkvrjxv {
    color: #555;
    line-height: 1.7;
  }

  @media (max-width: 768px) {
    .xj8xmv8n847r h1 { font-size: 1.75rem; }
    .rb84qtybt2b0 { font-size: 1rem; }
    .okslrl9rf6i1 { display: none; }
  }
`

export default function BlogTemplate({ page, site }: { page: PageData; site: SiteData }) {
  const siteName = site.site_name || site.name

  return (
    <div className="eaih3hypdc9p">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <header className="g6topltipcn5">
        <div className="bx80lxdk652k">
          <a href="/" className="fka08hasm3od">
            {site.logo?.url ? <img src={site.logo.url} alt={getMediaAlt(site.logo, siteName)} style={{height: '32px'}} /> : siteName}
          </a>
          <nav className="okslrl9rf6i1">
            <a href="/">Home</a>
            {site.pages?.map((p, i) => (
              <a key={i} href={`/${p.slug}`}>{p.title}</a>
            ))}
          </nav>
        </div>
      </header>

      <article className="xj8xmv8n847r">
        <header className="v3yim2wmugva">
          {page.hero_badge && <span className="vmfp95dvwm64">{page.hero_badge}</span>}
          <h1>{page.hero_title || page.title}</h1>
          {page.hero_subtitle && <p className="myf5mq2vqtjj">{page.hero_subtitle}</p>}
        </header>

        {page.hero_image?.url && (
          <img src={page.hero_image.url} alt={getMediaAlt(page.hero_image, page.title)} className="p4dtavtfz4jj" />
        )}

        {page.content && (
          <div className="rb84qtybt2b0" dangerouslySetInnerHTML={{ __html: page.content }} />
        )}

        {page.sections?.map((section, index) => (
          <div key={section.id || index} className="j8s8u3jiann3">
            {section.heading && <h2>{section.heading}</h2>}
            {section.text && <div className="bhkey0p0trr2" dangerouslySetInnerHTML={{ __html: section.text }} />}
            {section.image?.url && <img src={section.image.url} alt={getMediaAlt(section.image, section.heading || '')} />}
            {section.cta_text && section.cta_link && (
              <a href={section.cta_link} className="vm6ajnq9wqov">{section.cta_text}</a>
            )}
          </div>
        ))}

        {page.cta_text && page.cta_link && (
          <div style={{textAlign: 'center', marginTop: '3rem'}}>
            <a href={page.cta_link} className="vm6ajnq9wqov">{page.cta_text}</a>
          </div>
        )}
        {page.FAQ && page.FAQ.length > 0 && (
          <div className="gx0zhgsbcvsg">
            {page.faq_title && <h2>{page.faq_title}</h2>}
            {page.FAQ.map((item, index) => (
              <div key={item.id || index} className="sjgxpd7qyynx">
                <div className="oaatgtw65pa7">{item.question}</div>
                <div className="ns2v9wkvrjxv">{item.answer}</div>
              </div>
            ))}
          </div>
        )}
      </article>

      <footer className="las6orum5e6y">
        {site.footer_text || `© ${new Date().getFullYear()} ${siteName}`}
      </footer>
    </div>
  )
}
