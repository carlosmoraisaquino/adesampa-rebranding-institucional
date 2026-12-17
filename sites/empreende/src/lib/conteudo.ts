/* Funções de apoio das páginas do site Sampa Empreende (mesma lógica do site Home). */
import { caminho } from '@adesampa/ui/caminhos';
import { atributosLink } from '@adesampa/ui/links';

/**
 * Link escrito no conteúdo → endereço final.
 * '' continua '' (pendente); https://, mailto:, tel: e #ancora ficam como estão;
 * o resto é um caminho deste site ("cursos/") e ganha o base (/intranet/homolog/sampa-empreende/cursos/).
 */
export function resolverLink(link: string): string {
  const l = link.trim();
  if (l === '' || /^(https?:|mailto:|tel:|#|\/)/i.test(l)) return l;
  return caminho(l);
}

/** Atributos de <a> para um link do conteúdo (href ou data-link-pendente). */
export const attrs = (link: string) => atributosLink(resolverLink(link));

/**
 * Divide um texto em trechos normais, em negrito (**assim**) e em itálico (*assim*).
 * Ex.: 'a **b** *c*' → [{ texto: 'a ', estilo: 'normal' }, { texto: 'b', estilo: 'negrito' }, …].
 */
export function trechos(texto: string): { texto: string; estilo: 'normal' | 'negrito' | 'italico' }[] {
  return texto
    .split(/(\*\*.+?\*\*|\*.+?\*)/g)
    .filter((t) => t !== '')
    .map((t) => {
      if (t.startsWith('**') && t.endsWith('**') && t.length > 4) return { texto: t.slice(2, -2), estilo: 'negrito' as const };
      if (t.startsWith('*') && t.endsWith('*') && t.length > 2) return { texto: t.slice(1, -1), estilo: 'italico' as const };
      return { texto: t, estilo: 'normal' as const };
    });
}

/** Divide um texto em parágrafos (linha em branco entre eles). */
export const paragrafos = (texto: string): string[] =>
  texto.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
