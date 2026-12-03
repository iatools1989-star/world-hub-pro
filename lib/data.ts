/**
 * Configuracao do AdSense.
 *
 * O script do Google (`adsbygoogle.js` + `show_ads_impl.js`) pesa cerca de
 * 800 KB — mais da metade do peso das nossas paginas. Ele so faz sentido
 * quando existe um bloco real para preencher.
 *
 * Enquanto a conta nao esta aprovada, os IDs abaixo sao os de exemplo e o
 * layout NAO carrega o script: pagina leve, sem requisicao a googlesyndication.
 * No dia em que o AdSense aprovar, basta colar o ID de bloco real gerado no
 * painel (Anuncios > Por bloco de anuncio) — o script volta sozinho, porque a
 * checagem e feita em ADSENSE_ATIVO.
 */
export const ADSENSE_CONFIG = {
  client: 'ca-pub-3588158822524146',
  // Trocar pelos IDs reais do painel quando a conta for aprovada.
  slotTools: '8910111213',
  slotDirectory: '9876543210',
  slotInArticle: '5432167890',
};

/**
 * Um bloco do AdSense tem ID numerico longo. O valor '8910111213' e um
 * placeholder; qualquer coisa assim e tratada como "ainda nao configurado".
 * Basta substituir por um ID real para o script voltar a carregar.
 */
export const ADSENSE_ATIVO =
  ADSENSE_CONFIG.slotTools !== '8910111213' &&
  /^\d{6,}$/.test(ADSENSE_CONFIG.slotTools);

// Etapa 1: site publico em ingles apenas.
// O conteudo das paginas e 100% ingles (as paginas tem o idioma fixo),
// entao servir 6 locales gerava 5 copias identicas = conteudo duplicado.
// Reativar um idioma exige traduzir o conteudo de verdade, nao so a lista.
export const LOCALES = [
  { code: 'en', flag: '🇺🇸', name: 'English' },
];

export interface ToolItem {
  slug: string;
  name: string;
  desc: string;
  icon: string;
  category: string;
  featured?: string;
}

export const TOOLS: ToolItem[] = [
  { slug: 'qr-generator', name: 'QR Code Generator', desc: 'Create QR codes for URLs, WiFi credentials and plain text instantly.', icon: '🔳', category: 'Utility' },
  { slug: 'password-generator', name: 'Password Generator', desc: 'Generate high-entropy, cryptographically safe passwords.', icon: '🔐', category: 'Security' },
  { slug: 'word-counter', name: 'Word & Character Counter', desc: 'Real-time text analysis, word count, reading time & stats.', icon: '📝', category: 'Writing' },
  { slug: 'unit-converter', name: 'Unit Converter', desc: 'Convert length, weight, area, and temperature values.', icon: '📐', category: 'Math' },
  { slug: 'color-picker', name: 'Color Palette & Picker', desc: 'Inspect colors, generate HEX, RGB, HSL and palettes.', icon: '🎨', category: 'Design' },
  { slug: 'pdf-to-jpg', name: 'PDF to JPG', desc: 'Convert PDF pages into clear JPEG images in browser.', icon: '📄', category: 'PDF', featured: 'Adobe Acrobat' },
  { slug: 'jpg-to-pdf', name: 'JPG to PDF', desc: 'Combine multiple image files into an organized PDF document.', icon: '🖼️', category: 'PDF' },
  { slug: 'compress-pdf', name: 'Compress PDF', desc: 'Optimize PDF file size maintaining high fidelity.', icon: '🗜️', category: 'PDF', featured: 'Smallpdf' },
  { slug: 'remove-bg', name: 'Remove Background', desc: 'Client-side transparent background extractor.', icon: '✂️', category: 'Image', featured: 'Remove.bg' },
  { slug: 'image-compressor', name: 'Image Compressor', desc: 'Lossless compression for JPG, PNG and WebP files.', icon: '🖼️', category: 'Image' },
  { slug: 'age-calculator', name: 'Age & Date Calculator', desc: 'Calculate exact age, time difference and days elapsed.', icon: '🎂', category: 'Calculator' },
  { slug: 'resume-builder', name: 'Quick Resume Builder', desc: 'Build and format clean printable resumes.', icon: '📄', category: 'Career', featured: 'Rezi Pro' },
  { slug: 'text-to-speech', name: 'Text to Speech (TTS)', desc: 'Natural speech synthesizer using native browser Web Speech API.', icon: '🔊', category: 'Audio', featured: 'ElevenLabs' },
  { slug: 'url-shortener', name: 'Link Cleaner — Remove Tracking Parameters', desc: 'Strip UTM, fbclid, gclid and other tracking parameters before you share a link.', icon: '🔗', category: 'Utility' },
  { slug: 'merge-pdf', name: 'Merge PDF Documents', desc: 'Join multiple PDF documents in exact order.', icon: '📚', category: 'PDF' },
  { slug: 'bulk-studio', name: 'Bulk Studio', desc: 'Process 100 images at once, 100% offline, ZIP download.', icon: '📦', category: 'Image' },
];


export interface DirectoryItem {
  slug: string;
  name: string;
  desc: string;
  category: string;
  pricing: 'Free' | 'Freemium' | 'Paid';
  badge?: string;
  icon: string;
  affiliateUrl: string;
  /**
   * Chave do programa em `content/afiliados.json`. Vazio quando a ferramenta nao
   * tem programa de afiliado aberto.
   *
   * Antes havia aqui um campo `commission` com valores inventados ("30%",
   * "Tier 1", "Partner") — nenhum era real e nenhum vinha de fonte oficial.
   * Como o campo nao era renderizado em lugar nenhum, o risco era o proximo
   * editor acreditar nele. Trocado pela chave do registro verdadeiro.
   */
  programa: string;
}

export const DIRECTORY_ITEMS: DirectoryItem[] = [
  { slug: 'jasper', name: 'Jasper AI', desc: 'Enterprise AI copywriter and content generator.', category: 'AI Writing', pricing: 'Paid', badge: 'Featured', icon: '✍️', affiliateUrl: 'https://jasper.ai', programa: 'jasper' },
  { slug: 'runway', name: 'Runway', desc: 'Next-gen video generation and AI VFX suite.', category: 'AI Video', pricing: 'Freemium', badge: 'Featured', icon: '🎬', affiliateUrl: 'https://runwayml.com', programa: '' },
  { slug: 'midjourney', name: 'Midjourney', desc: 'Ultra-photorealistic AI imagery generation model.', category: 'AI Image', pricing: 'Paid', icon: '🎨', affiliateUrl: 'https://midjourney.com', programa: '' },
  { slug: 'elevenlabs', name: 'ElevenLabs', desc: 'Most realistic AI voice cloning & multilingual TTS.', category: 'AI Voice', pricing: 'Freemium', badge: 'Featured', icon: '🔊', affiliateUrl: 'https://elevenlabs.io', programa: 'elevenlabs' },
  { slug: 'notion-ai', name: 'Notion AI', desc: 'Seamless AI assistant integrated inside Notion docs.', category: 'Productivity', pricing: 'Freemium', icon: '📝', affiliateUrl: 'https://notion.so', programa: '' },
  { slug: 'github-copilot', name: 'GitHub Copilot', desc: 'The world standard AI developer companion.', category: 'AI Code', pricing: 'Paid', icon: '💻', affiliateUrl: 'https://github.com/features/copilot', programa: '' },
  { slug: 'copy-ai', name: 'Copy.ai', desc: 'GTM AI workflows and automated sales copywriting.', category: 'AI Writing', pricing: 'Free', icon: '📋', affiliateUrl: 'https://copy.ai', programa: 'copy-ai' },
  { slug: 'pika', name: 'Pika Labs', desc: 'Ideate and generate fluid 3D & cinematic video clips.', category: 'AI Video', pricing: 'Freemium', icon: '🎥', affiliateUrl: 'https://pika.art', programa: '' },
  { slug: 'canva-magic', name: 'Canva Magic Studio', desc: 'Design, presentation, and image AI utilities.', category: 'AI Image', pricing: 'Freemium', icon: '🎨', affiliateUrl: 'https://canva.com', programa: '' },
  { slug: 'otter-ai', name: 'Otter.ai', desc: 'Automated meeting notes, summary and live transcription.', category: 'Productivity', pricing: 'Freemium', icon: '🎙️', affiliateUrl: 'https://otter.ai', programa: '' },
];
