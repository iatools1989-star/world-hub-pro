'use client';

import { useState } from 'react';
import { ADSENSE_CONFIG } from '@/lib/data';

/**
 * Sobreposicao de desenvolvimento.
 *
 * POR QUE ESTE COMPONENTE SUBSTITUIU O "GenericToolRunner"
 *
 * O componente anterior fingia executar a ferramenta: recebia um arquivo,
 * esperava 1,2 s e escrevia "Done! Client-side task finished successfully."
 * Nenhum byte era processado. Hoje ele nao esta em uso (as 16 ferramentas do
 * catalogo tem implementacao real), mas continuava importado no roteador como
 * `default` — a primeira ferramenta nova criada sem componente cairia nele e
 * seria publicada uma pagina que mente sobre o proprio funcionamento.
 *
 * Para o AdSense, uma ferramenta que promete processar arquivo e nao processa
 * e o exemplo mais claro de "conteudo de baixo valor": a pagina existe, tem
 * titulo e H1, e nao entrega nada. Um revisor que clicar em duas ou tres
 * ferramentas encontra isso e reprova o site inteiro.
 *
 * Regra nova: sem implementacao, nao ha ferramenta. Em producao o roteador
 * devolve 404 (a ferramenta nao existe no catalogo publico); em
 * desenvolvimento, este aviso aparece para quem esta construindo.
 */
export default function FerramentaEmConstrucao({ name, slug }: { name: string; slug: string }) {
  const [detalhe, setDetalhe] = useState(false);

  if (process.env.NODE_ENV !== 'development') {
    // Em producao este componente nao deveria ser alcancado: o roteador faz
    // notFound() antes. Se chegar aqui, e melhor dizer a verdade do que
    // simular sucesso.
    return (
      <div className="rounded-[12px] border border-[var(--color-line)] bg-[var(--color-surface-2)] p-6 text-center">
        <p className="text-sm font-bold text-[var(--color-ink)]">
          {name} is not available yet.
        </p>
        <p className="text-xs text-[var(--color-ink-muted)] mt-1">
          This page is being written. The tool will appear here when it works, not before.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-[12px] border border-dashed border-[var(--color-line-strong)] bg-[var(--color-surface-2)] p-6">
      <p className="text-sm font-bold text-[var(--color-ink)]">
        {name} has no implementation yet.
      </p>
      <p className="text-xs text-[var(--color-ink-muted)] mt-1 leading-relaxed">
        Add a component in <code className="bg-[var(--color-line)] px-1 rounded">components/tools/</code> and a
        case in the router. Until then this route returns 404 in production — a page that pretends to process
        a file is exactly the &ldquo;low value content&rdquo; pattern that gets a site rejected.
      </p>
      <button
        type="button"
        onClick={() => setDetalhe((v) => !v)}
        className="mt-3 text-[11px] font-bold underline text-[var(--color-ink-soft)]"
      >
        {detalhe ? 'Hide details' : 'Show details'}
      </button>
      {detalhe && (
        <pre className="mt-2 text-[10px] leading-relaxed text-[var(--color-ink-muted)] whitespace-pre-wrap">
{`slug: ${slug}
adSenseSlot: ${ADSENSE_CONFIG.slotTools}
status: not implemented`}
        </pre>
      )}
    </div>
  );
}
