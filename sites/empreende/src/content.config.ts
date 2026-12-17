/*
 * Coleções de conteúdo do site Sampa Empreende. TODO o texto editável fica em src/content/paginas/:
 *
 *   inicio.md  → página Sampa Empreende (raiz do site)
 *
 * O build falha com uma mensagem clara se faltar um campo.
 * As seções da página entram aqui uma a uma, conforme forem montadas (Figma: frame 412:24382).
 */
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** Link: '' (pendente), https://…, mailto:, #ancora ou caminho do site (sem barra inicial). */
const link = z.string().default('');
const botao = z.object({ texto: z.string(), link });
/** Ícones disponíveis nas listas com ícone (arquivos em src/assets/icones/). */
const icone = z.enum([
  'atendimento-personalizado', 'acompanhamento-periodico', 'visitas-no-local',
  'profissionais-cfp', 'encontros-mensais', 'gestao-na-pratica', 'planilhas',
]);
/** Faixa azul com título e texto (Figma: "Apoio ao empreendedor", "Cursos", "Finanças"). */
const faixa = z.object({ titulo: z.string(), texto: z.string() });

const inicio = defineCollection({
  loader: glob({ pattern: 'inicio.md', base: './src/content/paginas' }),
  schema: ({ image }) => z.object({
    titulo: z.string(),
    descricao: z.string(),
    hero: z.object({ etiqueta: z.string(), titulo: z.string(), texto: z.string() }),
    /** Links do submenu (Figma: duas linhas abaixo do menu). Link vazio = pendente. */
    submenu: z.array(z.object({ rotulo: z.string(), link })).min(1),
    apoio: faixa,
    atendimento: z.object({
      etiqueta: z.string(),
      titulo: z.string(),
      texto: z.string(),
      cards: z.array(z.object({
        titulo: z.string(),
        texto: z.string(),
        imagem: image(),
        imagemAlt: z.string(),
        /** Cada cartão termina com um botão OU com um texto em destaque (ex.: e-mail, só texto, sem link). */
        botao: botao.optional(),
        email: z.string().optional(),
      }).refine((c) => Boolean(c.botao) !== Boolean(c.email), 'Cada cartão precisa de "botao" ou de "email" (só um dos dois).')).min(1),
      aviso: z.object({ destaque: z.string(), texto: z.string() }),
    }),
    orientacao: z.object({
      etiqueta: z.string(),
      titulo: z.string(),
      /** Trechos entre **asteriscos duplos** saem em negrito. */
      texto: z.string(),
      botao,
      itens: z.array(z.object({
        icone,
        titulo: z.string(),
        texto: z.string(),
      })).min(1),
    }),
    cursosFaixa: faixa,
    cursos: z.array(z.object({
      /** Âncora do curso na página (ex.: 'curso-fabrica' → #curso-fabrica). */
      id: z.string().regex(/^[a-z0-9-]+$/, 'Use só letras minúsculas, números e hífen.'),
      /** verde = inscrições abertas; amarelo = em breve. */
      status: z.object({ texto: z.string(), cor: z.enum(['verde', 'amarelo']) }),
      titulo: z.string(),
      texto: z.string(),
      /** Itens com check. *Asteriscos* = itálico. */
      itens: z.array(z.string()).min(1),
      botao,
      imagem: image(),
      imagemAlt: z.string(),
      imagemFoco: z.enum(['centro', 'baixo']).default('centro'),
    })).min(1),
    financasFaixa: faixa,
    credito: z.object({
      etiqueta: z.string(),
      titulo: z.string(),
      texto: z.string(),
      botao,
      imagem: image(),
      imagemAlt: z.string(),
    }),
    consultoria: z.object({
      etiqueta: z.string(),
      /** Quebra de linha no título: \n (o Figma quebra depois de "Consultoria em"). */
      titulo: z.string(),
      texto: z.string(),
      botao,
      itens: z.array(z.object({ icone, titulo: z.string() })).min(1),
    }),
    educacao: z.object({
      etiqueta: z.string(),
      titulo: z.string(),
      texto: z.string(),
      /** Cartões azuis à direita (hoje só o Meu Bolso em Dia). */
      plataformas: z.array(z.object({ nome: z.string(), texto: z.string(), botao })).min(1),
    }),
  }),
});

export const collections = { inicio };
