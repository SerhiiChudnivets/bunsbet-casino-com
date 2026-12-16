import Document, {
    Html,
    Head,
    Main,
    NextScript,
    DocumentContext,
    DocumentInitialProps,
} from 'next/document'
import fs from 'fs'
import path from 'path'

function faviconLinks() {
    const publicDir = path.join(process.cwd(), 'public')
    const sized = [
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180', file: 'apple-touch-icon.png' },
        { rel: 'icon', href: '/favicon-16.png', sizes: '16x16', type: 'image/png', file: 'favicon-16.png' },
        { rel: 'icon', href: '/favicon-32.png', sizes: '32x32', type: 'image/png', file: 'favicon-32.png' },
    ].filter((item) => fs.existsSync(path.join(publicDir, item.file)))

    if (sized.length > 0) {
        return sized.map((item) => (
            <link key={item.href} rel={item.rel} href={item.href} sizes={item.sizes} type={'type' in item ? item.type : undefined} />
        ))
    }

    const extensions = ['.ico', '.png', '.svg', '.jpg', '.jpeg', '.gif', '.webp']
    for (const ext of extensions) {
        if (fs.existsSync(path.join(publicDir, `favicon${ext}`))) {
            return <link rel="icon" href={`/favicon${ext}`} />
        }
    }
    return null
}

interface CustomDocumentProps extends DocumentInitialProps {
    lang: string
}

export default class MyDocument extends Document<CustomDocumentProps> {
    static async getInitialProps(
        ctx: DocumentContext
    ): Promise<CustomDocumentProps> {
        const initialProps = await Document.getInitialProps(ctx)
        const data = require('../data.json')

        const defaultLang = data?.language_code || 'en'
        let lang = defaultLang

        const slugParam = ctx.query?.slug
        // [...slug] дає масив: ['meisjesnamen', 'amira'] → 'meisjesnamen/amira'
        const normalizeSlug = (value: unknown) => String(value || '').replace(/^\/+|\/+$/g, '')
        const slug = normalizeSlug(Array.isArray(slugParam) ? slugParam.join('/') : slugParam)

        if (slug && Array.isArray(data?.pages)) {
            const currentPage = data.pages.find((page: any) => normalizeSlug(page?.slug) === slug)
            lang = currentPage?.lang || defaultLang || 'en'
        }

        return {
            ...initialProps,
            lang,
        }
    }

    render() {
        const { lang } = this.props

        return (
            <Html lang={lang}>
                <Head>
                    {faviconLinks()}
                </Head>
                <body>
                <Main />
                <NextScript />
                </body>
            </Html>
        )
    }
}