// Roda depois do ng build: coloca a política de segurança no HTML e confere o resultado.
// Se algo falhar, a publicação para.
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

// Só arquivos deste site carregam. Nada de script de fora, conexão com servidores ou envio de formulário.
const CSP = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  "require-trusted-types-for 'script'",
  'trusted-types angular',
].join('; ');

const pasta = 'dist/site-bt/browser/';
rmSync(pasta + 'index.csr.html', { force: true }); // versão vazia, sem uso no GitHub Pages
let html = readFileSync(pasta + 'index.html', 'utf8');
if (!html.includes('Content-Security-Policy')) {
  html = html.replace(/<meta charset="utf-8">/, `$&\n  <meta http-equiv="Content-Security-Policy" content="${CSP}">`);
  writeFileSync(pasta + 'index.html', html);
}
const js = readdirSync(pasta).filter((f) => f.endsWith('.js')).map((f) => readFileSync(pasta + f, 'utf8')).join('');
const politica = html.match(/Content-Security-Policy" content="([^"]+)"/)?.[1] ?? '';
const tags = [...html.matchAll(/<script\b([^>]*)>/g)].map((m) => m[1]);
const recursos = [...html.matchAll(/<(?:script|img|link|iframe|source)\b[^>]*?\s(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
const links = [...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map((m) => m[1]);

const testes = [
  ['tem política de segurança (CSP) sem unsafe', politica.includes("default-src 'none'") && !politica.includes('unsafe')],
  ['nenhum script embutido no HTML', tags.every((t) => t.includes('src=') || t.includes('application/json'))],
  ['scripts e estilos com verificação de integridade', [...html.matchAll(/<(?:script[^>]*\ssrc=|link rel="stylesheet")[^>]*>/g)].every((m) => m[0].includes('integrity='))],
  ['nenhum evento ou estilo embutido em atributo', !/<[^>]+\s(?:on\w+|style)="/.test(html)],
  ['nenhum recurso carregado de fora', recursos.every((r) => !/^(?:https?:)?\/\//.test(r))],
  ['links só com https ou dentro da página', links.every((l) => l.startsWith('https://') || l.startsWith('#'))],
  ['nenhum formulário de envio', !/<form\b/.test(html)],
  ['aviso de proposta não oficial e noindex', html.includes('Proposta não oficial') && html.includes('noindex')],
  ['nenhuma chave ou senha no código', !/(ghp_|github_pat_|AKIA[0-9A-Z]{16}|AIza[\w-]{30}|-----BEGIN)/.test(html + js)],
];

for (const [nome, ok] of testes) console.log(`${ok ? 'ok   ' : 'FALHA'} ${nome}`);
if (testes.some(([, ok]) => !ok)) process.exit(1);
