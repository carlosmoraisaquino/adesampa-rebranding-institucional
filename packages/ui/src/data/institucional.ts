/*
 * ADE SAMPA — TODOS os textos e links do cabeçalho e do rodapé institucionais.
 *
 * ESTE É O ÚNICO LUGAR onde eles existem. Mudou aqui, o próximo deploy publica a mudança
 * nos sites de todos os subdomínios (ver docs/HEADER_FOOTER.md).
 *
 * Origem: adesampa-header-footer/config.php (extraído do TEIA), textos exatos do Figma.
 *
 * Como escrever um link:
 *   ''                          → pendente: o item aparece, mas não navega (data-link-pendente)
 *   'https://…', 'mailto:…'     → endereço fixo
 *   pagina('home', 'sobre/')    → página de um site deste monorepo; o endereço muda sozinho
 *                                 conforme o ambiente (teste/produção), pelo mapa SITES abaixo
 *
 * Use só sintaxe TypeScript "apagável" (sem enum/namespace): o Node também executa este arquivo
 * (testes e deploy).
 */

// ============================================================================
// 1. Mapa dos sites (subdomínios) e ambientes
// ============================================================================

export type Ambiente = 'teste' | 'producao';
export const AMBIENTES: readonly Ambiente[] = ['teste', 'producao'];
export const AMBIENTE_PADRAO: Ambiente = 'teste';

export interface Site {
  /** Nome legível (logs e documentação). */
  rotulo: string;
  /** Endereço público, terminado em "/". Vira o `site` (origem) e o `base` (caminho) do Astro. */
  url: Record<Ambiente, string>;
  /**
   * Pasta no FTP, RELATIVA à pasta onde o FTP abre (a pasta pública de adesampa.com.br).
   * Ex.: "intranet/homolog/sampa-tech". "." = a própria pasta onde o FTP abre (raiz do domínio).
   */
  pastaFtp: Record<Ambiente, string>;
  /** false = existe só para testes, nunca é publicado. */
  publicar: boolean;
}

/*
 * Cada ambiente corresponde a uma branch do repositório (ver .github/workflows/testes.yml):
 *   teste    → branch `homolog` → https://adesampa.com.br/intranet/homolog/…  (homologação)
 *   producao → branch `main`    → https://adesampa.com.br/…          (raiz do domínio)
 * A estrutura de pastas é a MESMA nos dois: a Home na raiz do ambiente e os outros sites em subpastas.
 */
/** Congela o objeto inteiro: nenhum site consegue alterar estes dados durante o build. */
function congelar<T>(obj: T): T {
  if (obj && typeof obj === 'object') {
    for (const v of Object.values(obj)) congelar(v);
    Object.freeze(obj);
  }
  return obj;
}

export const SITES = congelar({
  home: {
    rotulo: 'Home (ADE SAMPA)',
    url: {
      teste: 'https://adesampa.com.br/intranet/homolog/',
      producao: 'https://adesampa.com.br/',
    },
    pastaFtp: { teste: 'intranet/homolog', producao: '.' },
    publicar: true,
  },
  tech: {
    rotulo: 'Sampa Tech',
    url: {
      teste: 'https://adesampa.com.br/intranet/homolog/sampa-tech/',
      producao: 'https://adesampa.com.br/sampa-tech/',
    },
    pastaFtp: { teste: 'intranet/homolog/sampa-tech', producao: 'sampa-tech' },
    publicar: true,
  },
  empreende: {
    rotulo: 'Sampa Empreende',
    url: {
      teste: 'https://adesampa.com.br/intranet/homolog/sampa-empreende/',
      producao: 'https://adesampa.com.br/sampa-empreende/',
    },
    pastaFtp: { teste: 'intranet/homolog/sampa-empreende', producao: 'sampa-empreende' },
    publicar: true,
  },
  teia: {
    rotulo: 'Teia',
    url: {
      teste: 'https://adesampa.com.br/intranet/homolog/teia/',
      producao: 'https://adesampa.com.br/teia/',
    },
    pastaFtp: { teste: 'intranet/homolog/teia', producao: 'teia' },
    publicar: true,
  },
  exemplo: {
    rotulo: 'Exemplo (só cabeçalho e rodapé, usado nos testes)',
    url: {
      teste: 'https://adesampa.com.br/intranet/homolog/exemplo/',
      producao: 'https://adesampa.com.br/exemplo/',
    },
    pastaFtp: { teste: 'intranet/homolog/exemplo', producao: 'exemplo' },
    publicar: false,
  },
} as const satisfies Record<string, Site>);

export type NomeSite = keyof typeof SITES;

export function ehNomeSite(nome: string): nome is NomeSite {
  return Object.hasOwn(SITES, nome);
}

/** Ambiente do build, pela variável ADESAMPA_AMBIENTE ("teste" se vazia). Valor inválido = erro. */
export function ambienteAtual(valor: string | undefined = process.env.ADESAMPA_AMBIENTE): Ambiente {
  const v = (valor ?? '').trim();
  if (v === '') return AMBIENTE_PADRAO;
  if ((AMBIENTES as readonly string[]).includes(v)) return v as Ambiente;
  throw new Error(`ADESAMPA_AMBIENTE inválido: "${v}". Use ${AMBIENTES.join(' ou ')}.`);
}

// ============================================================================
// 2. Links
// ============================================================================

/** Página de um site deste monorepo (o endereço é resolvido por ambiente). */
export interface LinkPagina {
  site: NomeSite;
  /** Caminho dentro do site, sem barra inicial. '' = página inicial. Ex.: 'sobre/'. */
  caminho: string;
}

/** '' (pendente), endereço fixo ou página de um site do monorepo. */
export type Destino = string | LinkPagina;

export const pagina = (site: NomeSite, caminho = ''): LinkPagina => ({ site, caminho });

/** Endereço público de uma página de um site do monorepo. */
export function urlDoSite(site: NomeSite, ambiente: Ambiente, caminho = ''): string {
  return new URL(caminho.replace(/^\/+/, ''), SITES[site].url[ambiente]).href;
}

/** Transforma um Destino em texto ('' continua '' = pendente). */
export function resolverDestino(destino: Destino, ambiente: Ambiente): string {
  return typeof destino === 'string' ? destino : urlDoSite(destino.site, ambiente, destino.caminho);
}

export interface Link {
  rotulo: string;
  link: Destino;
}

const link = (rotulo: string, destino: Destino = ''): Link => ({ rotulo, link: destino });

// ============================================================================
// 3. Cabeçalho
// ============================================================================

/** Chaves do menu principal. É o valor da prop `ativo` do Header/BaseLayout. */
export type ChaveMenu = 'home' | 'sobre' | 'programas' | 'comunicacao' | 'transparencia' | 'governamental';

export interface ItemMenu extends Link {
  chave: ChaveMenu;
  /** Mostra a setinha de menu suspenso. */
  seta: boolean;
  /**
   * Menu suspenso simples (lista de links), como o de "Comunicação" (Figma 1117:22696). Com submenu, o item
   * vira um botão que abre a lista (igual a "Programas"), e o `link` do item deixa de ser usado no cabeçalho.
   */
  submenu?: Link[];
}

export interface Cabecalho {
  logoLink: Destino;
  logoRotulo: string;
  menu: ItemMenu[];
  botaoTexto: string;
  botaoLink: Destino;
}

export const CABECALHO: Cabecalho = congelar({
  logoLink: pagina('home'),
  logoRotulo: 'ADE SAMPA — página inicial',
  menu: [
    { chave: 'home', rotulo: 'Home', link: pagina('home'), seta: false },
    { chave: 'sobre', rotulo: 'Sobre', link: pagina('home', 'sobre/'), seta: false },
    // Abre o "Menu de projetos" (MENU_PROJETOS, abaixo); por isso não tem link próprio.
    { chave: 'programas', rotulo: 'Programas', link: '', seta: true },
    {
      chave: 'comunicacao',
      rotulo: 'Comunicação',
      link: pagina('home', 'comunicacao/'),
      seta: true,
      // Menu Comunicação (Figma 1117:22696). "Central de conteúdo" = a página Comunicação (decisão H-13).
      submenu: [
        link('Notícias', pagina('home', 'comunicacao/noticias/')),
        link('Publicações', pagina('home', 'comunicacao/publicacoes/')),
        link('Central de conteúdo', pagina('home', 'comunicacao/')),
        link('Manual de marcas', pagina('home', 'comunicacao/#manual-de-marca')),
        link('Manual de redação', pagina('home', 'comunicacao/#manual-de-redacao')),
        link('Contato', pagina('home', 'comunicacao/#contato')),
      ],
    },
    {
      chave: 'transparencia',
      rotulo: 'Transparência',
      // O item abre um menu suspenso com itens e ordem iguais ao site antigo; a página principal é transparencia/ (Figma 689:58711).
      // Institucional, Competências, Organograma, RICCAP e Normas internas ficam no Acesso à informação; Audiências e Conferências, na Participação social.
      link: pagina('home', 'transparencia/'),
      seta: true,
      submenu: [
        link('Acesso à Informação', pagina('home', 'transparencia/acesso-a-informacao/')),
        link('Participação social', pagina('home', 'transparencia/participacao-social/')),
        link('Carta de serviços', 'https://prefeitura.sp.gov.br/web/desenvolvimento/w/ade-sampa'), // Carta de serviços da ADE SAMPA no site da Prefeitura ("Quadro de serviços" no site antigo)
        link('Proteção de dados pessoais', pagina('home', 'transparencia/acesso-a-informacao/lgpd/')),
        link('Editais', 'https://adesampa.com.br/adeeditais/'),
        link('Observatório MEI', pagina('home', 'transparencia/acesso-a-informacao/observatorio-mei/')),
        link('Comunicados'), // TODO-LINK: página ainda não existe
        link('Política de privacidade', pagina('home', 'transparencia/acesso-a-informacao/politica-de-privacidade/')),
        link('Política de segurança', pagina('home', 'transparencia/acesso-a-informacao/politica-de-seguranca-da-informacao/')),
        link('Estágios', pagina('home', 'transparencia/acesso-a-informacao/estagios/')),
        link('Canal de denúncia', pagina('home', 'transparencia/acesso-a-informacao/canal-de-denuncia/')),
      ],
    },
    // Página provisória (em produção): parcerias-governamentais/ no site Home. Figma: frame "Parcerias Governamentais" (966:21749).
    { chave: 'governamental', rotulo: 'Governamental', link: pagina('home', 'parcerias-governamentais/'), seta: false },
  ],
  botaoTexto: 'Agendamentos',
  botaoLink: 'https://app.adesampa.com.br/welcome',
});

// ============================================================================
// 3b. Menu de projetos (menu suspenso do item "Programas")
// Figma: frame "Menu de projetos" (656:19254), 1008 × 476. Links vazios = TODO-LINK.
// Nos EIXOS, item sem destino NÃO aparece no site (só o logo); preencha o destino para exibi-lo (H-15).
// ============================================================================

export interface EixoMenu {
  cor: CorPrograma;
  /** Nome do programa (texto alternativo do logo). */
  nome: string;
  /** Para onde o logo leva (página do programa). '' = pendente (o logo aparece, mas não clica). */
  link: Destino;
  links: Link[];
}

export interface GrupoMenu {
  titulo: string;
  /** Para onde o título do grupo leva. '' = pendente (o título aparece, mas não clica). */
  link: Destino;
  links: Link[];
}

export interface MenuProjetos {
  eixosTitulo: string;
  eixos: EixoMenu[];
  espacosTitulo: string;
  espacos: GrupoMenu[];
}

export const MENU_PROJETOS: MenuProjetos = congelar({
  eixosTitulo: 'Eixos de atuação',
  eixos: [
    {
      cor: 'empreende',
      nome: 'Sampa Empreende',
      link: pagina('empreende'),
      // Âncoras das seções do site Sampa Empreende (sites/empreende/src/pages/index.astro).
      links: [
        link('Atendimento ao empreendedor', pagina('empreende', '#atendimento')),
        link('Orientação empresarial', pagina('empreende', '#orientacao')),
        link('Curso fábrica de negócios', pagina('empreende', '#curso-fabrica')),
        link('Curso de gestão de negócios', pagina('empreende', '#curso-gestao')),
        link('Linhas de crédito', pagina('empreende', '#credito')),
        link('Consultoria em gestão financeira', pagina('empreende', '#consultoria')),
        link('Educação financeira', pagina('empreende', '#educacao-financeira')),
      ],
    },
    {
      cor: 'tech',
      nome: 'Sampa Tech',
      link: pagina('tech'),
      links: [
        link('Aceleração Vai Tec', pagina('tech', 'vaitec/'))
      ]
    },
    {
      cor: 'games',
      nome: 'Sampa Games',
      link: '',
      links: [
        link('Aceleração de estúdios'),
        link('Curso de game dev'),
        link('Hub de educação')]
    },
    {
      cor: 'verde',
      nome: 'Sampa Verde',
      link: '', // TODO-LINK: página do Sampa Verde
      links: [
        link('Aceleração de negócios rurais'),
        link('Aceleração de hortas'),
        link('Aceleração de negócios verdes'),
        link('Hub de inovação'),
      ],
    },
    { cor: 'criativa', nome: 'Sampa Criativa', link: '', links: [link('Aceleração de audiovisual'), link('Aceleração de moda')] },
  ],
  espacosTitulo: 'Espaços e plataformas',
  espacos: [
    {
      titulo: 'Teia',
      link: pagina('teia'),
      links: [
        link('Coworkings públicos', pagina('teia', '#coworking')),
        link('Estúdios de podcast', pagina('teia', '#podcast')),
        link('Estúdios de fotografia', pagina('teia', '#fotografia')),
        link('Estúdios de música', pagina('teia', '#musica')),
      ],
    },
    {
      titulo: 'Produtos digitais',
      link: pagina('home', 'comunicacao/produtos-digitais/'),
      links: [
        link('Sampa Ensina', pagina('home', 'comunicacao/produtos-digitais/#sampa-ensina')),
        link('Gestão Sampa', pagina('home', 'comunicacao/produtos-digitais/#gestao-sampa')),
        link('Data Sampa', pagina('home', 'comunicacao/produtos-digitais/#data-sampa')),
      ],
    },
    { titulo: 'Praça Victor Civita', link: '', links: [link('Conheça os equipamentos')] },
  ],
});

// ============================================================================
// 4. Rodapé
// ============================================================================

/** Cor da barrinha ao lado do título de cada coluna (identidade visual dos programas). */
export type CorPrograma = 'empreende' | 'tech' | 'games' | 'verde' | 'criativa';

export interface ColunaRodape {
  titulo: string;
  cor: CorPrograma;
  links: Link[];
}

export type RedeSocial = 'instagram' | 'linkedin' | 'youtube' | 'facebook';

export interface Rodape {
  logoLink: Destino;
  texto: string;
  redesTitulo: string;
  redes: { rede: RedeSocial; nome: string; link: Destino }[];
  colunas: ColunaRodape[];
  legais: Link[];
  empresa: string;
  cnpj: string;
  endereco: string;
  copyright: string;
}

export const RODAPE: Rodape = congelar({
  logoLink: pagina('home'),
  texto:
    'Entidade vinculada à Prefeitura de São Paulo, por meio da Secretaria Municipal de Desenvolvimento Econômico e Trabalho (SMDET), dedicada à aceleração de negócios, inclusão produtiva e redução das desigualdades regionais.',
  redesTitulo: 'Redes sociais',
  /** A ordem aqui é a ordem dos botões. */
  redes: [
    { rede: 'instagram', nome: 'Instagram', link: 'https://www.instagram.com/adesampa/' },
    { rede: 'linkedin', nome: 'LinkedIn', link: 'https://br.linkedin.com/company/adesampa' },
    { rede: 'youtube', nome: 'YouTube', link: 'https://www.youtube.com/@Adesampa' },
    { rede: 'facebook', nome: 'Facebook', link: 'https://www.facebook.com/adesampaoficial/?locale=pt_BR' },
  ],
  /** Colunas do mapa do site (links vazios = TODO-LINK). Textos copiados exatamente do Figma. */
  colunas: [
    { titulo: 'ADE SAMPA', cor: 'empreende', links: [link('Início', pagina('home')), link('Sobre nós', pagina('home', 'sobre/')), link('Transparência', pagina('home', 'transparencia/'))] },
    {
      titulo: 'Sampa Empreende',
      cor: 'empreende',
      links: [
        // No Figma está "Atendimenro" (erro de digitação, corrigido a pedido em 23/11/2026).
        link('Atendimento ao empreendedor', pagina('empreende', '#atendimento')),
        link('Orientação empresarial', pagina('empreende', '#orientacao')),
        link('Curso fábrica de negócios', pagina('empreende', '#curso-fabrica')),
        link('Curso de gestão de negócios', pagina('empreende', '#curso-gestao')),
        link('Linhas de crédito', pagina('empreende', '#credito')),
        link('Consultoria em gestão financeira', pagina('empreende', '#consultoria')),
        link('Educação financeira', pagina('empreende', '#educacao-financeira')),
      ],
    },
    { titulo: 'Sampa Tech', cor: 'tech', links: [link('Aceleração Vai Tec', pagina('tech', 'vaitec/'))] },
    {
      titulo: 'Sampa Games',
      cor: 'games',
      links: [link('Aceleração de estúdios'), link('Curso de game dev'), link('Hub de educação')],
    },
    {
      titulo: 'Sampa Verde',
      cor: 'verde',
      links: [
        link('Aceleração de negócios rurais'),
        link('Aceleração de hortas'),
        link('Aceleração de negócios verdes'),
        link('Hub de inovação'),
      ],
    },
    { titulo: 'Sampa Criativa', cor: 'criativa', links: [link('Aceleração de audiovisual'), link('Aceleração de moda')] },
    {
      titulo: 'Outros programas',
      cor: 'empreende',
      links: [
        link('Teia: coworkings e estúdios públicos', pagina('teia')),
        link('Sampa Ensina', pagina('home', 'comunicacao/produtos-digitais/#sampa-ensina')),
        link('Gestão Sampa', pagina('home', 'comunicacao/produtos-digitais/#gestao-sampa')),
        link('Data Sampa', pagina('home', 'comunicacao/produtos-digitais/#data-sampa')),
        link('Praça Victor Civita'),
      ],
    },
    {
      titulo: 'Comunicação',
      cor: 'empreende',
      links: [
        link('Notícias', pagina('home', 'comunicacao/noticias/')),
        link('Publicações', pagina('home', 'comunicacao/publicacoes/')),
        link('Manual de marca', pagina('home', 'comunicacao/#manual-de-marca')),
        link('Manual de redação', pagina('home', 'comunicacao/#manual-de-redacao')),
        link('Contato', pagina('home', 'comunicacao/#contato')),
      ],
    },
  ],
  legais: [link('Termos de uso'), link('Privacidade (LGPD)', pagina('home', 'transparencia/acesso-a-informacao/politica-de-privacidade/')), link('Acessibilidade')], // TODO-LINK: Termos de uso e Acessibilidade
  empresa: 'ADE SAMPA – Agência São Paulo de Desenvolvimento',
  cnpj: 'CNPJ: 21.154.061/0001-83',
  endereco:
    'Sede Administrativa: Rua Líbero Badaró, 425 - 11º andar - Centro Histórico, São Paulo - SP, CEP 01009-000',
  copyright: '© 2026 ADE SAMPA • Prefeitura de São Paulo. Todos os direitos reservados.',
});

/** Todos os destinos do cabeçalho e do rodapé (usado pelos testes). */
export function todosOsDestinos(): Destino[] {
  return [
    CABECALHO.logoLink,
    ...CABECALHO.menu.flatMap((i) => [i.link, ...(i.submenu ?? []).map((l) => l.link)]),
    CABECALHO.botaoLink,
    ...MENU_PROJETOS.eixos.flatMap((e) => e.links.map((l) => l.link)),
    ...MENU_PROJETOS.eixos.map((e) => e.link),
    ...MENU_PROJETOS.espacos.flatMap((g) => [g.link, ...g.links.map((l) => l.link)]),
    RODAPE.logoLink,
    ...RODAPE.redes.map((r) => r.link),
    ...RODAPE.colunas.flatMap((c) => c.links.map((l) => l.link)),
    ...RODAPE.legais.map((l) => l.link),
  ];
}
