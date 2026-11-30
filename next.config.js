/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  /**
   * pdf.js e pdf-lib sao usados no navegador (PDF to JPG, Compress PDF,
   * Merge PDF, JPG to PDF, Resume Builder) e vem do proprio bundle — antes
   * eram baixados de cdnjs em tempo de execucao, o que quebrava a promessa
   * de processamento sem chamadas externas.
   *
   * O build legado do pdf.js faz `require('canvas')` num trecho que so roda
   * em Node (renderizacao no servidor). No navegador esse trecho nunca e
   * executado, mas o webpack tenta resolver o modulo e falha. O alias abaixo
   * resolve para `false`, que e o jeito padrao de dizer "isso nao existe no
   * cliente".
   */
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
    };
    return config;
  },
  async redirects() {
    return [
      /**
       * Raiz -> /en, 301 e nao 307.
       *
       * Era 307 (temporario). O Search Console reportou "Erro de redirecionamento"
       * e o motivo e este: 307 diz ao Google "nao guarde, isso muda". Somado a
       * http -> https, www -> apex e o middleware que tambem redireciona, o
       * Googlebot precisava encadear 2 saltos diferentes toda vez que revisitava
       * a raiz. 301 + HSTS (abaixo) transformam isso num salto unico, definitivo.
       */
      {
        source: '/',
        destination: '/en',
        permanent: true,
      },
      // www -> apex: um endereco canonico so (evita conteudo duplicado)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.iatools.online' }],
        destination: 'https://iatools.online/:path*',
        permanent: true,
      },
      // /tools e /directory existem em /en/tools e /en/directory
      { source: '/tools', destination: '/en/tools', permanent: true },
      { source: '/tools/:path*', destination: '/en/tools/:path*', permanent: true },
      { source: '/directory', destination: '/en/directory', permanent: true },
      { source: '/directory/:path*', destination: '/en/directory/:path*', permanent: true },
      { source: '/about', destination: '/en/about', permanent: true },
      { source: '/privacy', destination: '/en/privacy', permanent: true },
      { source: '/terms', destination: '/en/terms', permanent: true },
      { source: '/contact', destination: '/en/contact', permanent: true },
      { source: '/affiliate-disclosure', destination: '/en/affiliate-disclosure', permanent: true },
    ];
  },

  /**
   * HSTS: o navegador passa a ir direto para https, sem pedir http primeiro.
   *
   * Sem isto, todo acesso digitado ou vindo de link antigo fazia
   * http -> https (301) -> /en (redirect). Para o Googlebot, a cadeia
   * http://iatools.online/ -> https://iatools.online/en era a origem do
   * "Erro de redirecionamento". Com HSTS + a raiz em 301, sobra um salto so.
   *
   * 1 ano, sem preload (preload e praticamente irreversivel; nao vale a pena
   * para um dominio que ainda esta estabilizando).
   */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
