// Confere um instalador do mesmo jeito que o Soma confere antes de se atualizar: assinatura e conteúdo.
// node conferir.js pasta
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const PUBLICA = '-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEAvrhNY4MONf5G+/e5KabAJyd0aw6zJikwlShFyYHUOGw=\n-----END PUBLIC KEY-----\n';
const pasta = process.argv[2] || '.', t = fs.readFileSync(path.join(pasta, 'latest.yml'), 'utf8'), um = (re) => { const l = [...t.matchAll(re)]; if (l.length !== 1) throw new Error('latest.yml em formato desconhecido.'); return l[0][1].trim(); };
const versao = um(/^version: (\d+\.\d+\.\d+)$/gm), url = um(/^ {2}- url: (.+)$/gm), sha = um(/^ {4}sha512: (.+)$/gm), assinatura = um(/^assinatura: (.+)$/gm);
if (url !== `Instalar-Soma-${versao}.exe`) throw new Error('Nome do instalador diferente do esperado.');
if (!crypto.verify(null, Buffer.from(['separa-atualizacao', versao, `${url} ${sha}`].join('\n')), PUBLICA, Buffer.from(assinatura, 'base64'))) throw new Error('A assinatura não confere.');
if (crypto.createHash('sha512').update(fs.readFileSync(path.join(pasta, url))).digest('base64') !== sha) throw new Error('O instalador não é o que foi assinado.');
if (!fs.existsSync(path.join(pasta, `${url}.blockmap`))) throw new Error('Falta o blockmap.');
console.log(versao);
