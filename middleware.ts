import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Etapa 1: site em ingles apenas.
// Nao ha deteccao de Accept-Language nem troca de idioma:
// todas as paginas sao escritas em ingles, entao redirecionar
// um visitante brasileiro para /pt nao mudava nada (era a mesma pagina).
//
// URLs antigas em outros idiomas sao redirecionadas 301 para /en,
// preservando qualquer link ou indexacao que ja exista.
export const DEFAULT_LOCALE = 'en';
export const RETIRED_LOCALES = ['es', 'pt', 'de', 'fr', 'ja'] as const;

/**
 * Host canonico e protocolo.
 *
 * POR QUE ISSO ESTA AQUI E NAO SO NO CLOUDFLARE
 *
 * O site responde 200 em http://iatools.online/en — sem redirect para https.
 * HSTS resolve para quem ja visitou, mas o Googlebot faz a primeira visita em
 * http e registra a pagina em duas versoes. O Next nao tem como forcar o
 * protocolo (ele nao ve o esquema atras do proxy), entao a decisao fica aqui:
 * o cabecalho `x-forwarded-proto` diz qual foi o esquema usado.
 *
 * Regra: http -> https (301) e www -> apex (301), sempre na mesma origem,
 * antes de qualquer outra coisa, para nao encadear com os redirects de locale.
 */
function origemCanonica(req: NextRequest): URL | null {
  // O host vem do cabecalho, nao de req.nextUrl: atras do Worker/proxy o
  // nextUrl pode carregar o endereco interno (localhost:3000) e o visitante
  // seria mandado para um lugar que nao existe. Mesmo cuidado do /go.
  const hostBruto = (req.headers.get('x-forwarded-host') || req.headers.get('host') || '').toLowerCase();
  const host = hostBruto.replace(/^www\./, '');
  const proto = (req.headers.get('x-forwarded-proto') || '').toLowerCase();
  const precisaHttps = proto === 'http';
  const precisaApex = hostBruto.startsWith('www.');
  if (!precisaHttps && !precisaApex) return null;
  if (!host) return null;

  const { pathname, search } = req.nextUrl;
  return new URL(`https://${host}${pathname}${search}`);
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Fora do matcher de conteudo: arquivos e APIs nao devem ser redirecionados.
  if (pathname.startsWith('/_next') || pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  const canonica = origemCanonica(req);
  if (canonica) {
    return NextResponse.redirect(canonica, 301);
  }

  if (pathname.startsWith('/_next') || pathname.startsWith('/api') || pathname.startsWith('/go')) {
    return NextResponse.next();
  }

  // O painel antigo em /painel foi removido: servia arquivos estaticos sem
  // autenticacao e editava lib/*.ts direto no GitHub. O editor agora vive em
  // /en/admin, atras do login.
  if (pathname === '/painel' || pathname.startsWith('/painel/')) {
    req.nextUrl.pathname = `/${DEFAULT_LOCALE}/admin`;
    return NextResponse.redirect(req.nextUrl, 308);
  }

  // Sitemap sem extensao -> sitemap.xml.
  //
  // Antes, /sitemap caia na regra generica e virava 301 para /en/sitemap,
  // que nao existe. O Search Console mostrava exatamente isso: "Nao foi
  // possivel buscar o sitemap" na entrada /sitemap. Quem digita o endereco
  // sem extensao merece chegar no arquivo certo.
  if (pathname === '/sitemap' || pathname === '/sitemap.xml/') {
    req.nextUrl.pathname = '/sitemap.xml';
    return NextResponse.redirect(req.nextUrl, 301);
  }

  // Arquivos que o Next/Cloudflare servem direto e que nao tem locale.
  const ESTATICOS = ['/robots.txt', '/sitemap.xml', '/ads.txt', '/favicon.ico'];
  const ARQUIVOS_PUBLICOS = /^\/(pdf\.worker\.min\.js|file\.svg|globe\.svg|next\.svg|vercel\.svg|window\.svg|videos\/[\w-]+\.(mp4|jpg)|demo\/[\w-]+\.(jpg|png))$/;
  if (ESTATICOS.includes(pathname) || ARQUIVOS_PUBLICOS.test(pathname)) {
    return NextResponse.next();
  }

  // Caminho com extensao de arquivo que nao existe de verdade: 404 seco.
  //
  // Sem isto, /index.html virava 301 para /en/index.html, que por sua vez
  // carregava a home. O correto e dizer "nao existe" de uma vez: redirect em
  // URL inexistente gasta rastreamento do Googlebot e ainda cria o par
  // duplicado. O Next serve o proprio 404 do site.
  if (/\.[a-z0-9]{2,}$/i.test(pathname)) {
    return new NextResponse('Not Found', { status: 404, headers: { 'content-type': 'text/plain' } });
  }

  // /es/algo -> /en/algo  (301)
  for (const loc of RETIRED_LOCALES) {
    if (pathname === `/${loc}` || pathname.startsWith(`/${loc}/`)) {
      const resto = pathname.slice(loc.length + 1);
      req.nextUrl.pathname = `/${DEFAULT_LOCALE}${resto}`;
      return NextResponse.redirect(req.nextUrl, 301);
    }
  }

  // Ja esta em /en... : segue
  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    return NextResponse.next();
  }

  // Qualquer outra coisa -> /en...
  req.nextUrl.pathname = `/${DEFAULT_LOCALE}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(req.nextUrl, pathname === '/' ? 307 : 301);
}

/**
 * O matcher antigo era `/((?!_next|.*\..*).*)` — ou seja, o middleware nem
 * era executado em caminhos com ponto no nome. Era por isso que /index.html,
 * /app.js e /bases.js nunca chegavam aqui para serem barrados: o Next
 * respondia com a home e status 200, criando paginas duplicadas em URLs
 * infinitas. Agora so /_next (arquivos do proprio framework) fica de fora;
 * todo o resto passa pela checagem acima.
 */
export const config = { matcher: ['/((?!_next/).*)'] };
