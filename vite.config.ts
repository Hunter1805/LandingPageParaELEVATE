import { defineConfig, type Plugin } from 'vite'
import path from 'path'
import fs from 'fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { ROUTES_SEO, canonicalFor } from './src/seo/routes'


function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Depois do build:
 * 1) Falha o build se aparecer "noindex"/"nofollow" no index.html (evita que volte por engano).
 * 2) Gera sobre.html, servicos.html e contato.html com título, descrição, canonical,
 *    Open Graph e Twitter próprios (para Google e pré-visualização no WhatsApp/redes).
 *    O vercel.json reescreve /sobre -> /sobre.html etc.
 */
function seoPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'elevate-seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html')
      const html = fs.readFileSync(indexPath, 'utf-8')

      if (/noindex|nofollow/i.test(html)) {
        throw new Error('[elevate-seo-pages] index.html contém "noindex/nofollow". Remova antes de publicar.')
      }

      for (const route of ROUTES_SEO) {
        if (route.path === '/') continue
        const url = canonicalFor(route.path)
        const title = escapeAttr(route.title)
        const desc = escapeAttr(route.description)
        const page = html
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${desc}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${desc}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${desc}$2`)
        fs.writeFileSync(path.join(outDir, `${route.path.slice(1)}.html`), page)
      }
    },
  }
}

export default defineConfig({
  plugins: [
    figmaAssetResolver(),
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    seoPages(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
})
