/*
 * Planilhas (CSV) mostradas como tabela nas páginas de Transparência.
 * Os arquivos ficam em src/content/planilhas/<nome>.csv, do jeito que o Google Planilhas exporta
 * (Arquivo > Fazer download > CSV). A página indica o arquivo no campo planilha.arquivo.
 */

const textos = import.meta.glob<string>('../content/planilhas/*.csv', { query: '?raw', import: 'default', eager: true });
const enderecos = import.meta.glob<string>('../content/planilhas/*.csv', { query: '?url', import: 'default', eager: true });

/** Lê um CSV (vírgula, aspas duplas, quebras de linha dentro de aspas). */
export function lerCsv(texto: string): string[][] {
  const linhas: string[][] = [];
  let linha: string[] = [];
  let campo = '';
  let aspas = false;
  const t = texto.replace(/^﻿/, '');
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) {
      if (c === '"' && t[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') aspas = false;
      else campo += c;
    } else if (c === '"') aspas = true;
    else if (c === ',') { linha.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i++;
      linha.push(campo); linhas.push(linha); linha = []; campo = '';
    } else campo += c;
  }
  if (campo !== '' || linha.length) { linha.push(campo); linhas.push(linha); }
  return linhas;
}

export interface Planilha { colunas: string[]; linhas: string[][]; url: string }

/**
 * Planilha pronta para a tabela: 1ª linha = cabeçalho; tira espaços das pontas,
 * linhas vazias e colunas sem título e sem nenhum valor (o Google costuma deixar uma coluna A vazia).
 */
export function carregarPlanilha(arquivo: string): Planilha {
  const chave = `../content/planilhas/${arquivo}`;
  const texto = textos[chave];
  if (texto === undefined) {
    throw new Error(`Planilha "${arquivo}" não encontrada em src/content/planilhas/.`);
  }
  const todas = lerCsv(texto)
    .map((l) => l.map((v) => v.trim()))
    .filter((l) => l.some((v) => v !== ''));
  const [cabecalho = [], ...corpo] = todas;
  const manter = cabecalho
    .map((_, i) => i)
    .filter((i) => cabecalho[i] !== '' || corpo.some((l) => (l[i] ?? '') !== ''));
  return {
    colunas: manter.map((i) => cabecalho[i]),
    linhas: corpo.map((l) => manter.map((i) => l[i] ?? '')),
    url: enderecos[chave],
  };
}
