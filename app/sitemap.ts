import { MetadataRoute } from 'next';
import { LOCALES, TOOLS, DIRECTORY_ITEMS } from '@/lib/data';
import { GUIDES } from '@/lib/guidesContent';
import { guiasCriados } from '@/lib/cms/criados';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://iatools.online';

  // Data fixa de revisao, nao `new Date()`.
  //
  // `new Date()` fazia TODAS as 39 URLs dizerem "modifiquei hoje" em cada
  // build, mesmo quando nada mudou. O Google usa o lastmod para decidir o que
  // rastrear de novo; um sitemap que jura mudanca diaria em tudo e um sitemap
  // que ele aprende a ignorar. Atualizar esta data a mao quando o conteudo
  // mudar de verdade e mais honesto e mais eficaz.
  const ULTIMA_REVISAO = new Date('2026-11-10');

  /**
   * URLs-suprimidas: o Google rastreou e decidiu nao indexar.
   *
   * Nao e para esconder problema — e o contrario. Cada URL no sitemap e um
   * convite para o Googlebot gastar rastreamento; repetir o convite para uma
   * pagina que ele ja recusou tres vezes ("Rastreada, mas nao indexada") faz o
   * site inteiro parecer menos confiavel. A pagina continua no ar e linkada,
   * so deixa de ser anunciada aqui ate ser reescrita de verdade.
   *
   * Regra para entrar nesta lista: o Search Console mostrou "Rastreada, mas
   * nao indexada" por mais de 30 dias E a pagina e curta/genérica o bastante
   * para o Google ter razao. Se o conteudo for reescrito, sair daqui.
   */
  const SUPRIMIDAS = new Set<string>([
    // preencher com caminhos como '/en/privacy' quando houver dado do GSC
  ]);
  const entries: MetadataRoute.Sitemap = [];

  // Home por locale
  for (const loc of LOCALES) {
    entries.push({
      url: `${baseUrl}/${loc.code}`,
      lastModified: ULTIMA_REVISAO,
      changeFrequency: 'daily',
      priority: 1.0,
    });

    // Ferramentas
    for (const tool of TOOLS) {
      entries.push({
        url: `${baseUrl}/${loc.code}/tools/${tool.slug}`,
        lastModified: ULTIMA_REVISAO,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }

    // Páginas de confiança
    for (const path of ['about', 'contact', 'privacy', 'terms', 'affiliate-disclosure']) {
      entries.push({
        url: `${baseUrl}/${loc.code}/${path}`,
        lastModified: ULTIMA_REVISAO,
        changeFrequency: 'monthly',
        priority: 0.4,
      });
    }

    // Índice do diretório (faltava: existia a página, não a entrada)
    entries.push({
      url: `${baseUrl}/${loc.code}/directory`,
      lastModified: ULTIMA_REVISAO,
      changeFrequency: 'weekly',
      priority: 0.7,
    });

    // Diretório
    for (const item of DIRECTORY_ITEMS) {
      entries.push({
        url: `${baseUrl}/${loc.code}/directory/${item.slug}`,
        lastModified: ULTIMA_REVISAO,
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
    // Guias e o índice deles
    entries.push({
      url: `${baseUrl}/${loc.code}/guides`,
      lastModified: ULTIMA_REVISAO,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
    for (const guide of [...guiasCriados(), ...Object.values(GUIDES)]) {
      entries.push({
        url: `${baseUrl}/${loc.code}/guides/${guide.slug}`,
        lastModified: new Date(guide.updated),
        changeFrequency: 'monthly',
        priority: 0.8,
      });
    }

    // Índice de ferramentas
    entries.push({
      url: `${baseUrl}/${loc.code}/tools`,
      lastModified: ULTIMA_REVISAO,
      changeFrequency: 'weekly',
      priority: 0.8,
    });
  }

  return entries.filter((e) => {
    try {
      const caminho = new URL(e.url).pathname;
      return !SUPRIMIDAS.has(caminho);
    } catch {
      return true;
    }
  });
}
