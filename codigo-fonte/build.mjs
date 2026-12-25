import fs from 'fs'; 
import * as D from './dados.mjs';
import { EXPCV } from './experiencia-curriculo.mjs';
const proj = i => D.PROJ.find(p => p.id === i);

const { CONTATO: C } = D, DIST = new URL('../dist/', import.meta.url).pathname;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const L = x => Array.isArray(x) ? x : [x, x];
/* elemento com os dois idiomas */
const t = (tag, x, at = '') => { const [p, e] = L(x); return `<${tag}${at ? ' ' + at : ''}${p !== e ? ` data-en="${esc(e)}"` : ''}>${p}</${tag}>`; };
const I = { // ícones de traço, desenhados para a página
  whats: '<path d="M4 20l1.2-4.1A8 8 0 1 1 8.3 19L4 20z"/><path d="M9 8.7c-.6 2.6 3.2 6.6 6 6.1l.7-1.6-2-1.1-.9.9c-1-.4-1.9-1.3-2.3-2.3l.9-.9-1-2z"/>', mail: '<path d="M3.5 6h17v12h-17z"/><path d="M3.5 7l8.5 6.5L20.5 7"/>', git: '<path d="M9 19c-4 1.3-4-2-5.5-2.5M15 21.5v-3.3c0-1 .1-1.4-.5-2 2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.6 3.5 5.6 3.8 5.6 3.8a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 4.2 10.2c0 4.7 2.8 5.7 5.5 6-.6.6-.6 1.2-.5 2v3.3"/>', link: '<path d="M4 4h16v16H4z"/><path d="M8 10.5V16M8 7.7v.1M12 16v-5.5M12 13c0-3 4-3.3 4 0v3"/>', insta: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.6 7.3v.1"/>', pdf: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M12 10.5v6.5M9 14.2l3 3 3-3"/>', abre: '<path d="M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', copia: '<path d="M8 8h12v12H8z"/><path d="M16 8V4H4v12h4"/>', mais: '<path d="M12 5v14M5 12h14"/>'
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const bt = (x, href, k = '', at = '') => `<a class="bt ${k}" href="${href}" ${at}>${t('span', x)}</a>`;
const fora = 'target="_blank" rel="noopener"';
/* a marca: o logo L do Levy */
const marca = `<img class="marca" src="logo-l.webp" width="254" height="260" alt="">`;
const icone = (n, r = 1) => D.ICO[n] ? `<img class="${['nextjs', 'vercel', 'github', 'railway', 'amazonwebservices'].includes(D.ICO[n]) ? 'esc' : ''}" src="ic/${D.ICO[n]}.svg" width="32" height="32" loading="lazy" alt="${r ? n : ''}"${r ? ` title="${n}"` : ''}>` : '';
const zap = m => `https://wa.me/${C.zap}?text=${encodeURIComponent(m)}`;


const NAV = [['sobre', ['Sobre', 'About']], ['projetos', ['Projetos', 'Projects']], ['habilidades', ['Habilidades', 'Skills']], ['certificados', ['Certificados', 'Certificates']], ['experiencia', ['Experiência', 'Experience']], ['contato', ['Contato', 'Contact']]];
const CAM = { tela: ['Tela', 'Interface'], serv: ['Servidor', 'Server'], dad: ['Dados', 'Data'], ia: ['IA', 'AI'], ent: ['Entrega', 'Delivery'] };
const en = x => x.replace('painel da cozinha', 'kitchen display').replace('APIs REST', 'REST APIs');
const ficha = p => `<dl class="cam">${Object.entries(p.c).map(([k, v]) => `<div>${t('dt', CAM[k])}${t('dd', [v, en(v)])}</div>`).join('')}</dl>`;
const foto = p => p.img ? `<img src="${p.img}.webp" width="1280" height="790" loading="lazy" decoding="async" alt="">` : `<span class="semfoto" aria-hidden="true"><i>{</i>${p.id === 'gestao' ? 'clientes: 1..n<br>pedidos: 1..n' : 'turno++<br>vida -= dano'}<i>}</i></span>`;


const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>Levy Andrade</title>
<meta name="claude:search" content="Portfólio de Levy Andrade, desenvolvedor de software full stack: projetos, habilidades, certificados, cursos em andamento e contato.">
<meta name="description" content="Levy Andrade, desenvolvedor de software full stack. Projetos no ar, tecnologias, certificados e contato.">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#050507">
<script>try{const t=localStorage.getItem("levy-tema");if(t==="claro")document.documentElement.className="claro"}catch(e){}</script>
<meta property="og:title" content="Levy Andrade, desenvolvedor full stack"><meta property="og:description" content="Projetos no ar, tecnologias, certificados e contato."><meta property="og:type" content="website"><meta property="og:image" content="capa.jpg">
<link rel="icon" href="icone.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..700&family=JetBrains+Mono:wght@400..700&family=Oxanium:wght@300..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="estilo.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: C.nome, alternateName: 'Levy Andrade', jobTitle: 'Desenvolvedor de Software Full Stack', email: 'mailto:' + C.email, address: { '@type': 'PostalAddress', addressLocality: 'Indianópolis', addressRegion: 'PR', addressCountry: 'BR' }, alumniOf: 'UNIPAR, Universidade Paranaense', sameAs: [C.linkedin, C.github, C.insta] })}</script>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/"}}</script>
</head>
<body>
<a class="pula" href="#sobre" data-en="Skip to content">Ir para o conteúdo</a>
<header class="topo" id="topo">
  <a class="logo" href="#inicio" aria-label="Levy Andrade, início">${marca}<b>Levy de Andrade</b></a>
  <nav id="menu" aria-label="Seções">${NAV.map(([k, x]) => t('a', x, `href="#${k}"`)).join('')}</nav>
  <div class="topo-d"><div class="idi" role="group" aria-label="Idioma / Language"><button type="button" data-idi="pt" aria-pressed="true">PT</button><button type="button" data-idi="en" aria-pressed="false">EN</button></div>
  <button class="tema" id="tema" type="button" aria-label="Mudar para o modo claro"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.6"/><path class="rai" d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/><path class="lua" d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/></svg></button>
  <button class="ham" id="ham" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menu"><i></i><i></i></button></div>
  <span class="lido" aria-hidden="true"><i id="lido"></i></span>
</header>
<canvas id="mundo" aria-hidden="true"></canvas><i class="luzm" id="luzm" aria-hidden="true"></i>
<main>

<section class="palco" id="inicio" aria-label="Apresentação">
  <div class="fixo">
    <div class="falas">
      <div class="fala on" data-f>
        <p class="ola" id="ola"></p>
        <h1>Levy <br>de Andrade</h1>
        ${t('p', ['Desenvolvedor de software full stack. Crio sites, sistemas e assistentes com inteligência artificial.', 'Full stack software developer. I build websites, systems and AI assistants.'], 'class="lede"')}
        <div class="bts">${bt(['Ver projetos', 'View projects'], '#tunel', 'cheio')}${bt(['Falar comigo', 'Talk to me'], '#contato')}</div>
      </div>
      ${D.CENAS.map((e, i) => `<div class="fala" data-f>${t('h2', e.n)}${t('p', e.t, 'class="lede"')}<ul class="fs">${e.s.map(s => `<li>${icone(s, 0)}${s}</li>`).join('')}</ul><button class="bt mat" type="button" data-mat="${i + 1}" aria-pressed="false">${t('span', ['Ver funcionando', 'See it working'])}</button></div>`).join('\n      ')}
    </div>
    <div class="reais" id="reais">
      <div class="real" data-real="1" inert><div class="jan"><div class="jan-b"><i></i><i></i><i></i><span>nebula.cafe</span></div><div class="neb" id="neb">
        <div class="neb-n"><b>Nébula</b><span data-en="Coffee">Cafés</span><span data-en="Our roast">Nossa torra</span><button type="button" id="nsac"><span data-en="Bag">Sacola</span> <em id="nq">0</em></button></div>
        <div class="neb-h"><div>${t('strong', ['Café de outra galáxia', 'Coffee from another galaxy'])}${t('p', ['Torrado hoje, na sua mesa amanhã.', 'Roasted today, on your table tomorrow.'])}<button type="button" class="neb-b" id="nped">${t('span', ['Pedir agora', 'Order now'])}</button><div class="neb-c" role="group" aria-label="Cor do site">${['#ff9d5c', '#5ce1c6', '#ff6bb5'].map((c, i) => `<button type="button" data-cor="${c}" style="background:${c}" aria-label="Cor ${i + 1}" aria-pressed="${!i}"></button>`).join('')}</div></div><div class="xic" aria-hidden="true"><i></i><i></i><i></i><b></b></div></div>
        <div class="neb-g">${[['Órbita', 'R$ 32'], ['Eclipse', 'R$ 38'], ['Cometa', 'R$ 29']].map(([a, b]) => `<button type="button" data-cafe><span class="grao" aria-hidden="true"></span><b>${a}</b><span>${b}</span></button>`).join('')}</div>
      </div></div></div>
      <div class="real" data-real="2" inert><div class="jan"><div class="jan-b"><i></i><i></i><i></i><span>api / pedidos</span></div><div class="api">
        <div class="api-r">${[['GET', '/projetos'], ['POST', '/pedidos'], ['GET', '/pedidos/42'], ['DELETE', '/pedidos/42']].map(([m, r], i) => `<button type="button" data-rota="${i}"><b class="m-${m}">${m}</b>${r}</button>`).join('')}</div>
        <ol class="api-f" id="apif">${[['Cliente', 'Client'], ['Login', 'Auth'], ['Regras', 'Rules'], ['Banco', 'Database']].map(x => t('li', x)).join('')}</ol>
        <pre id="apis" aria-live="polite"></pre>
      </div></div></div>
      <div class="real" data-real="3" inert><div class="jan"><div class="jan-b"><i></i><i></i><i></i><span>portfolio.projetos</span></div><div class="bd">
        <div class="bd-q"><code id="bdq"></code><div>${[['', ['Tudo', 'All']], ['React', 'React'], ['Java', 'Java'], ['Python', 'Python']].map(([v, x], i) => t('button', x, `type="button" data-bd="${v}" aria-pressed="${!i}"`)).join('')}</div></div>
        <div class="bd-t"><table><thead><tr>${[['nome', 'name'], ['tipo', 'type'], ['stack', 'stack']].map((x, i) => `<th>${t('button', x, `type="button" data-ord="${i}"`)}</th>`).join('')}</tr></thead><tbody id="bdt"></tbody></table></div>
      </div></div></div>
      <div class="real" data-real="4" inert><div class="jan"><div class="jan-b"><i></i><i></i><i></i><span>zynk</span></div><div class="ia">
        <canvas id="iav" width="640" height="120" aria-hidden="true"></canvas><div class="ia-c" id="iac" aria-live="polite"></div><div class="ia-p" id="iap"></div>
      </div></div></div>
    </div>
    ${t('p', ['Passe o mouse no desenho: ele vira de verdade', 'Hover the drawing: it becomes real'], 'class="dicam" id="dicam"')}
    <ol class="trilho" id="trilho" aria-label="Camadas">${[['Levy', 'Levy'], ...D.CENAS.map(e => e.n)].map((n, i) => `<li><button type="button" data-ir="${i}"><i></i>${t('span', n)}</button></li>`).join('')}</ol>
  </div>
</section>

<section class="faixa" id="sobre" data-k="5">
  <div class="cx sobre">
    <div class="cartao inc" id="cartao"><i class="aura" aria-hidden="true"></i><div class="cartao-i"><div class="cod" aria-hidden="true"><pre>${esc(`class Levy implements Dev {\n  String cidade = "Indianópolis";\n  String empresa = "Zyntek";\n  List<String> front = of("React", "Next.js");\n  List<String> back = of("Java", "Spring");\n\n  void aprender() {\n    while (true) {\n      estudar("cloud");\n      estudar("ia");\n      publicar(projeto);\n    }\n  }\n}\n\nconst site = await criar({\n  ideia: "sua",\n  codigo: "meu",\n});\n`.repeat(2)).replace(/</g, '&lt;')}</pre></div><div class="tracos" aria-hidden="true"></div><img src="levy.webp" width="900" height="900" alt="Levy Andrade, de camisa preta, olhando para a câmera" loading="lazy"><i class="feixe" aria-hidden="true"></i><i class="cantos" aria-hidden="true"></i><div class="cartao-p">${marca}<div><b>Levy de Andrade da Silva</b>${t('span', ['Full stack, Indianópolis, PR', 'Full stack, Indianópolis, Brazil'])}</div></div></div></div>
    <div class="sobre-t">
      ${t('h2', ['Quem programa', 'Who writes the code'], 'data-dec')}
      ${t('p', ['Sou o Levy, desenvolvedor full stack do interior do Paraná. Me formei em Análise e Desenvolvimento de Sistemas em 2026 e, no mesmo ano, co-fundei a <b>Zyntek</b>, uma empresa de software.', 'I am Levy, a full stack developer from Paraná, Brazil. I graduated in Systems Analysis and Development in 2026 and co-founded <b>Zyntek</b>, a software company, in the same year.'])}
      ${t('p', ['Gosto de cuidar do caminho inteiro: desenho a tela, programo a interface, escrevo a API, modelo o banco e coloco no ar.', 'I like taking care of the whole path: I design the screen, code the interface, write the API, model the database and ship it.'])}
      <div class="bts"><a class="bt cheio baixa" id="baixa" data-cv href="curriculo-levy-andrade.pdf" download target="_blank" rel="noopener"><svg class="ic sb" viewBox="0 0 24 24" aria-hidden="true"><g class="seta"><path d="M12 3v11M7.5 10l4.5 4.5 4.5-4.5"/></g><path class="caixa" d="M4 16v4.5h16V16"/><path class="certo-c" d="M5 12.5l4.8 5L19.5 6.5"/></svg><span class="b1" data-en="Download résumé">Baixar currículo</span><span class="b2" aria-live="polite"></span></a><a class="bt" href="${C.github}" ${fora}>${ic('git')}<span>GitHub</span></a><a class="bt" href="${C.linkedin}" ${fora}>${ic('link')}<span>LinkedIn</span></a></div>
    </div>
  </div>
  <div class="cx ide-w">
    <div class="cab">${t('h2', ['Programe este site', 'Code this website'], 'data-dec')}${t('p', ['Siga os comandos no terminal. Cada linha que você digita muda a página de verdade.', 'Follow the commands in the terminal. Each line you type really changes the page.'])}</div>
    <div class="ide moldura escuro" id="ide">
      <div class="ide-b"><i></i><i></i><i></i><span>levy-andrade</span><button type="button" id="roda">${t('span', ['Executar', 'Run'])}</button></div>
      <div class="ide-l" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 4h8l4 4v12H8zM4 8v14h12"/></svg><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/></svg><svg viewBox="0 0 24 24"><circle cx="7" cy="5" r="2.5"/><circle cx="7" cy="19" r="2.5"/><circle cx="17" cy="8" r="2.5"/><path d="M7 8v8M17 11c0 4-10 2-10 6"/></svg><svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zM4 13h7v7H4zM13 13h7v7h-7zM15 3l6 3-3 6-6-3z"/></svg></div>
      <div class="ide-a" role="tablist" aria-label="Arquivos" aria-orientation="vertical" id="abas">${[['sobre.tsx', 'react'], ['projetos.ts', 'typescript'], ['stack.js', 'javascript'], ['estudos.py', 'python'], ['contato.java', 'java']].map(([a, i], k) => `<button type="button" role="tab" id="aba-${k}" aria-controls="editor" aria-selected="${!k}" tabindex="${k ? -1 : 0}" data-aba="${k}"><img src="ic/${i}.svg" width="18" height="18" alt="">${a}</button>`).join('')}</div>
      <div class="ide-e" id="editor" role="tabpanel" aria-labelledby="aba-0" tabindex="0"></div>
      <div class="ide-v" id="vista" aria-live="polite"></div>
      <div class="ide-t"><div class="mis"><p id="misp"></p><div class="misb" aria-hidden="true">${'<i></i>'.repeat(4)}</div></div>
        <div class="ide-o" id="saida" role="log" aria-live="polite"></div>
        <form id="tf"><label for="ti">levy@site:~$</label><span class="tiw"><span class="gho" id="gho" aria-hidden="true"></span><input id="ti" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"></span><button type="button" id="auto">${t('span', ['Digitar para mim', 'Type it for me'])}</button></form></div>
      <div class="ide-s"><span id="ides"></span></div>
    </div>
  </div>
</section>

<section class="tunel" id="tunel" data-k="6" aria-label="Entrada dos projetos"><div class="tunel-f">
  ${[['Cada tela aqui começou numa linha de código', 'Every screen here started as a line of code'], [`São ${D.PROJ.length} projetos`, `${D.PROJ.length} projects`], ['Entre e use', 'Step in and use them']].map(x => t('p', x, 'data-tu')).join('')}
</div></section>

<section class="proj" id="projetos" data-k="7">
  <div class="pj-f"><div class="cx pj-g">
    <div class="pj-l"><div class="cab">${t('h2', ['Projetos', 'Projects'], 'data-dec')}</div>
      <ol class="guia" id="guia">${D.PROJ.map((p, i) => `<li><button type="button" data-pj="${i}"><img src="${p.img}.webp" width="1280" height="790" loading="lazy" alt=""><span>${t('b', p.nome)}${t('small', p.tipo)}</span></button></li>`).join('')}</ol></div>
    <ul class="leque" id="leque">
    ${D.PROJ.map((p, i) => `<li style="--c:${['#ff7a2f', '#22d3ee', '#a855f7', '#e14bff', '#8a5bff', '#3b82f6', '#ff3b4e', '#ff3b4e', '#ffb020', '#ff6a2b', '#6c8cff', '#b07bff'][i]}"><article class="pc moldura inc"><div class="pc-i"><img src="${p.img}.webp" width="1280" height="790" loading="lazy" decoding="async" alt="${L(p.nome)[0]}"></div>
      <div class="pc-b">${t('p', p.tipo, 'class="tp"')}${t('h3', p.nome)}<div class="icos">${p.s.filter(x => D.ICO[x]).map(x => icone(x)).join('')}</div><button type="button" class="pc-m" aria-expanded="false" aria-label="${L(p.nome)[0]}, mostrar resumo">${ic('mais')}</button></div>
      <div class="pc-d">${t('b', p.nome, 'class="pn"')}${t('p', p.r, 'class="rs"')}${ficha(p)}<div class="bts">${p.url ? `<a class="bt cheio" href="${p.url}" ${fora}>${ic('abre')}${t('span', ['Abrir', 'Open'])}</a>` : ''}<button class="bt" type="button" data-p="${p.id}">${t('span', ['Ver detalhes', 'View details'])}</button></div></div></article></li>`).join('\n    ')}
  </ul></div>
    <div class="pj-b" aria-hidden="true"><i id="pjb"></i></div></div>
</section>

<section class="fusao" id="habilidades"><div class="fus-f">
  <div class="cx fus-h">${t('h2', ['Habilidades', 'Skills'], 'data-dec')}${t('p', ['Tudo o que eu uso, junto, vira um sistema só.', 'Everything I use, together, becomes one system.'], 'id="fusp"')}<div class="abas5" id="abas5" role="group" aria-label="Partes do sistema">${[['Front-end', 'Front end'], ['Back-end', 'Back end'], ['Banco', 'Database'], ['IA', 'AI'], ['Deploy', 'Deploy']].map((x, i) => `<button type="button" data-ar="${i}" aria-pressed="false">${t('span', x)}<i></i></button>`).join('')}</div></div>
  <div class="fus-p" id="fusp2"><canvas id="fio" aria-hidden="true"></canvas><div class="nuc" id="nuc" aria-hidden="true"><img src="logo-l.webp" width="254" height="260" alt=""></div>
    <div class="orb" id="orb">${['React', 'Java', 'TypeScript', 'Python', 'C#', 'Spring Boot', 'Next.js', 'MySQL', 'JavaScript', 'Docker', 'Node.js', 'HTML5', 'FastAPI', 'CSS3', 'SQL Server', 'Tailwind CSS', 'Git', 'AWS', 'Vite', 'Figma', 'JPA/Hibernate', 'Google Cloud', 'Postman', 'ASP.NET Core', 'GitHub', 'Microsoft Azure', 'Vercel', 'SQLite (FTS5)'].map(n => `<span title="${n}">${icone(n)}</span>`).join('')}</div>
    <div class="app escuro" id="app"><div class="note"><div class="tela" id="tela">
      <button type="button" data-ar="0" class="z-front"><span class="z-t">Front-end</span><span class="loja"><span class="lj-n"><i></i><u></u><u></u><b id="ljq">0</b></span><span class="lj-c"><em></em><em></em><em></em></span><span class="lj-b"><span class="so-pt">Comprar</span><span class="so-en">Buy</span></span></span><svg class="mao" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2l15 11-7 1-4 7z"/></svg></button>
      <button type="button" data-ar="1" class="z-back"><span class="z-t">Back-end</span><span class="log" id="zlog"></span></button>
      <button type="button" data-ar="2" class="z-dados"><span class="z-t"><span class="so-pt">Banco de dados</span><span class="so-en">Database</span></span><span class="lins" id="zlin"></span></button>
      <button type="button" data-ar="3" class="z-ia"><span class="z-t"><span class="so-pt">IA</span><span class="so-en">AI</span></span><span class="papo" id="zpapo"></span></button>
      <button type="button" data-ar="4" class="z-nuvem"><span class="z-t">Deploy</span><span class="tubo" id="ztubo">${[['código', 'code'], ['testes', 'tests'], ['build', 'build'], ['no ar', 'live']].map(([a, b]) => `<span><i></i><span class="so-pt">${a}</span><span class="so-en">${b}</span></span>`).join('')}</span></button></div></div></div>
    <aside class="uso moldura" id="uso" aria-live="polite"></aside>
  </div>
</div></section>

<section class="faixa" id="certificados" data-k="8">
  <div class="cx">
    <div class="cab">${t('h2', ['Certificados e andamento', 'Certificates and progress'], 'data-dec')}${t('p', ['O que estou estudando agora e tudo o que já fiz.', 'What I am studying now and everything I have done.'])}</div>
    <div class="agora">${D.CERT.map(([a, b, c, k, v, d]) => `<article data-cert="${esc(L(a)[0])}" class="inc surge ${v === 1 ? 'vivo' : v === 2 ? 'feito' : ''}"><span class="anel" aria-hidden="true"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="35"/><circle class="r2" cx="40" cy="40" r="35"/>${d ? `<path d="${d}"/>` : ''}</svg>${k ? `<img class="${k === 'amazonwebservices' ? 'esc' : ''}" src="ic/${k}.svg" width="34" height="34" loading="lazy" alt="">` : ''}</span>${t('span', c, 'class="est"')}${t('h3', a)}${t('p', b)}</article>`).join('')}</div>
  </div>
</section>

<section class="faixa estrada-s" id="experiencia"><div class="cx">
  <div class="cab">${t('h2', ['Experiência', 'Experience'], 'data-dec')}</div>
  <ol class="xps" id="xps">${D.EXP.map(x => `<li class="${x.z ? 'xz' : ''}">${t('span', x.d, 'class="xd"')}<b class="xe">${x.e}</b>${t('p', x.c, 'class="xc"')}${t('p', x.t, 'class="xt"')}</li>`).join('')}</ol></div>
  <div class="estrada" id="estrada" aria-hidden="true">${D.EXP.map(x => `<span class="marco"><b>${x.a}</b></span>`).join('')}<div class="carro" id="carro"><i class="farol"></i><img src="carro.webp" width="1200" height="409" loading="lazy" alt=""><i class="rd r1"></i><i class="rd r2"></i></div></div>
</section>

<section class="jogo-s" id="jogo-s">
  <div class="cx jg-h"><div class="cab">${t('h2', ['Bug em produção', 'Bug in production'], 'data-dec')}${t('p', ['Faça uma pausa: ajude o Zynk a pular os bugs. O café dá um escudo.', 'Take a break: help Zynk jump over the bugs. Coffee gives you a shield.'])}</div></div>
  <div class="arena escuro" id="arena"><canvas id="jogo" tabindex="0" role="img" aria-label="Jogo: o Zynk corre, pula os bugs e pega café"></canvas>
    <button type="button" class="jx" id="jx" aria-pressed="false" aria-label="Expandir o jogo"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>
    <div class="jg" id="jg"><img src="zynk-bug.webp" width="800" height="414" loading="lazy" alt=""><div><h3 id="jgt"></h3><p id="jgp"></p><button class="bt cheio" type="button" id="jgb"><span></span></button></div></div></div>
</section>

<!-- Fotos pessoais: aparece quando o arquivo pessoal.js tiver fotos -->
<section class="faixa" id="pessoal" hidden><div class="cx"><div class="cab">${t('h2', ['Fora do código', 'Outside the code'])}<p id="px"></p></div><div class="fotos" id="pf"></div></div></section>

<div class="mar escuro" id="mar"><div class="band-w" aria-hidden="true"><div class="boias">${['java', 'react', 'typescript', 'python', 'spring', 'csharp', 'docker', 'mysql', 'nodejs', 'javascript'].map((x, i) => `<img src="ic/${x}.svg" width="46" height="46" loading="lazy" alt="" style="--n:${i};--x:${[5, 14, 24, 8, 19, 90, 80, 70, 86, 76][i]}%;--y:${[18, 44, 14, 70, 84, 20, 46, 12, 72, 86][i]}vh">`).join('')}</div><canvas id="band" width="900" height="760"></canvas></div>
<section class="golpe" id="golpe" aria-label="Convite"><div class="gol-f">
  ${[0, 1].map(i => `<div class="met m${i}"${i ? ' aria-hidden="true"' : ''}>${t('p', ['Gostou do que viu?', 'Like what you saw?'])}</div>`).join('')}
  <i class="risco" aria-hidden="true"></i>
  <svg class="kata" id="kata" viewBox="0 0 900 110" aria-hidden="true"><defs><linearGradient id="lg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#cfc7e6"/><stop offset=".52" stop-color="#7a2cff"/><stop offset="1" stop-color="#f1eaff"/></linearGradient></defs><path d="M250 50Q560 44 846 14q24 2 38 14Q600 74 250 74z" fill="url(#lg)"/><path d="M252 60Q560 54 866 22" stroke="#fff" stroke-width="2" fill="none"/><path d="M34 52Q150 48 236 48v28Q150 74 34 78q-12-13 0-26z" fill="#17131f" stroke="#a97bff" stroke-width="2.5"/>${[58, 90, 122, 154, 186, 216].map(x => `<path d="M${x} 50l12 12.5-12 12.5-12-12.5z" fill="#c9a6ff"/>`).join('')}<path d="M234 34h17v56h-17z" fill="#d9b25c"/></svg>
</div></section>
<section class="cont-s" id="contato" data-k="9">
  <div class="cx cont">
    <div class="cab">${t('h2', ['Vamos criar algo juntos?', 'Shall we build something?'], 'data-dec')}${t('p', ['Vaga, projeto ou só uma conversa. Responda três passos e a mensagem sai pronta.', 'A role, a project or just a chat. Answer three steps and your message is ready.'])}
      <button type="button" class="cop" id="cop">${ic('copia')}<span>${C.email}</span></button>
      <ul class="redes">${[['whats', 'WhatsApp', zap('Olá, Levy! Vi o seu portfólio.')], ['link', 'LinkedIn', C.linkedin], ['git', 'GitHub', C.github], ['insta', 'Instagram', C.insta]].map(([k, n, u]) => `<li><a href="${u}" ${fora} aria-label="${n}">${ic(k)}<span>${n}</span></a></li>`).join('')}</ul></div>
    <form class="envio moldura" id="envio" novalidate>
      <ol class="pas" id="pas">${[['Assunto', 'Subject'], ['Você', 'You'], ['Mensagem', 'Message']].map((x, i) => `<li><button type="button" data-ps="${i}"><i><b>${i + 1}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 5L19 6.5"/></svg></i>${t('span', x)}</button></li>`).join('')}</ol>
      <div class="etapas" id="etapas">
        <fieldset data-et="0">${t('legend', ['Sobre o que vamos falar?', 'What is it about?'])}<div class="opc">${[['vaga', ['Vaga', 'Job opening'], ['Quero o Levy no meu time', 'I want Levy on my team'], 'M4 8h16v11H4zM9 8V5h6v3M4 13h16'], ['projeto', ['Projeto', 'Project'], ['Preciso de um site ou sistema', 'I need a website or system'], 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14'], ['outro', ['Conversa', 'Chat'], ['Dúvida, parceria ou só um oi', 'A question, a partnership or just hi'], 'M4 5h16v11h-9l-5 4v-4H4z']].map(([v, a, b, d]) => `<label><input type="radio" name="ass" value="${v}"><span><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${t('b', a)}${t('small', b)}</span></label>`).join('')}</div><p class="erro" id="e-ass" role="alert"></p></fieldset>
        <fieldset data-et="1">${t('legend', ['Quem está falando?', 'Who is this?'])}
          <div class="campo"><label for="nome">${t('span', ['Seu nome', 'Your name'])} <em data-ob></em></label><input id="nome" name="nome" autocomplete="name" aria-required="true" aria-describedby="e-nome"><p class="erro" id="e-nome" role="alert"></p></div>
          <div class="campo"><label for="emp">${t('span', ['Empresa', 'Company'])} <em id="empo"></em></label><input id="emp" name="emp" autocomplete="organization" aria-describedby="e-emp"><p class="erro" id="e-emp" role="alert"></p></div></fieldset>
        <fieldset data-et="2">${t('legend', ['Me conte os detalhes', 'Tell me the details'])}<div id="extra"></div>
          <div class="campo"><label for="msg">${t('span', ['Mensagem', 'Message'])} <em data-ob></em></label><textarea id="msg" name="msg" rows="3" aria-required="true" aria-describedby="e-msg"></textarea><p class="erro" id="e-msg" role="alert"></p></div>
          <div class="previa"><small id="prt"></small><p id="prv"></p></div></fieldset>
        <div class="feito-e" data-et="3" tabindex="-1"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="35"/><path d="M24 41l11 12 22-26"/></svg><h3 id="fet"></h3><p id="fep"></p><button type="button" class="bt" id="denovo">${t('span', ['Escrever outra', 'Write another'])}</button></div>
      </div>
      <div class="bts env-b"><button class="bt" type="button" id="volta">${t('span', ['Voltar', 'Back'])}</button><button class="bt cheio" type="button" id="segue">${t('span', ['Continuar', 'Continue'])}</button><button class="bt cheio" type="submit" data-v="zap" hidden>${ic('whats')}${t('span', ['Enviar pelo WhatsApp', 'Send on WhatsApp'])}</button><button class="bt" type="submit" data-v="mail" hidden>${ic('mail')}${t('span', ['Enviar por e-mail', 'Send by e-mail'])}</button></div>
    </form>
  </div>
</section></div>
</main>
<footer class="pe"><div class="cx"><a class="logo" href="#inicio">${marca}<b>Levy de Andrade</b></a>${t('p', ['Desenhado e programado do zero, em 2026.', 'Designed and coded from scratch in 2026.'])}<a class="pz" href="https://www.zyntekconnect.com.br/" ${fora}><img src="zyntek.webp" width="900" height="230" loading="lazy" alt="Zyntek"></a><nav aria-label="Rodapé">${t('a', ['Currículo em português', 'Résumé in Portuguese'], `href="curriculo-levy-andrade.pdf" ${fora}`)}${t('a', ['Currículo em inglês', 'Résumé in English'], `href="resume-levy-andrade-en.pdf" ${fora}`)}</nav></div></footer>

<dialog class="ver" id="ver" aria-label="Certificado"><button class="fx" id="verx" type="button" aria-label="Fechar">${ic('x')}</button><img id="veri" alt=""></dialog>
<dialog class="det" id="det" aria-labelledby="dn"><button class="fx" id="fx" type="button" aria-label="Fechar">${ic('x')}</button><div id="dc"></div></dialog>
<div class="aviso" id="aviso" role="status"></div>
<script>window.DADOS=${JSON.stringify({ C, PROJ: D.PROJ, CAM, CERT: D.CERT.map(c => [c[0], c[2], c[4]]), ICO: D.ICO, AREAS: D.AREAS, SK: D.SKILLS.map(s => [s.g, s.i.map(i => i.n)]) }).replace(/</g, '\\u003c')}</script>
<script src="pessoal.js"></script>
<script type="module" src="site.js"></script>
</body>
</html>
`;
fs.writeFileSync(DIST + 'index.html', html);

/* currículo em PDF, com texto selecionável para os sistemas de triagem */
for (const [n, out] of [[0, 'cv'], [1, 'cv-en']]) {
  const x = a => L(a)[n], T = (p, e) => n ? e : p;
  fs.writeFileSync(new URL(`../arte/${out}.html`, import.meta.url).pathname, `<!doctype html><html lang="${n ? 'en' : 'pt-BR'}"><meta charset="utf-8"><title>${T('Currículo', 'Résumé')} Levy de Andrade da Silva</title><link href="https://fonts.googleapis.com/css2?family=Instrument+Sans" rel="stylesheet"><style>
@page{size:A4;margin:11mm 14mm}*{box-sizing:border-box}body{font:10pt/1.4 "Instrument Sans",Arial;color:#0a1726;margin:0}h1{font-size:25pt;font-weight:800;font-stretch:120%;margin:0;line-height:1.05}a{color:#5414e0;text-decoration:none}.s{font-weight:650;margin:3pt 0 5pt;font-size:11.4pt}.c{font-size:9.8pt;margin:0;line-height:1.5}h2{font-size:13pt;font-weight:750;font-stretch:112%;margin:7pt 0 3pt;padding-bottom:2pt;border-bottom:1.6pt solid #6d28ff;break-after:avoid}p{margin:0 0 5pt}ul{margin:2pt 0 0;padding-left:12pt}li{margin:0 0 1pt}.e{margin:0 0 6pt}.e h3,.j h3{font-size:11pt;margin:0;font-weight:700;break-after:avoid}.e .m{display:flex;justify-content:space-between;font-size:10pt;color:#3a4b61;margin:0 0 3pt;break-after:avoid}.j{margin:0 0 4pt;break-inside:avoid}.j p{margin:1pt 0}.k{font-size:9.8pt;color:#3a4b61}li,p{orphans:2;widows:2}</style>
<h1>${C.nome}</h1><p class="s">${T('Desenvolvedor Full Stack Júnior', 'Junior Full Stack Developer')}</p>
<p class="c">Indianópolis, PR${n ? ', Brazil' : ''} | ${C.fone} | <a href="mailto:${C.email}">${C.email}</a><br><a href="${C.linkedin}">linkedin.com/in/levy-andrade</a> | <a href="${C.github}">github.com/Levy-Andrade</a> | <a href="https://portif-lio-levy-andrade.vercel.app">portif-lio-levy-andrade.vercel.app</a><br>${T('Disponível para trabalho remoto | Inglês intermediário (leitura técnica)', 'Available for remote work | Intermediate English (technical reading)')}</p>
<h2>${T('Resumo', 'Summary')}</h2>
<p>${T('Desenvolvedor Full Stack Júnior formado em Análise e Desenvolvimento de Sistemas (UNIPAR). Co-fundador da Zyntek, onde construo aplicações web completas para clientes reais, do levantamento de requisitos ao deploy e à manutenção: mais de 10 projetos publicados, entre sites institucionais, e-commerce, gestão de clientes e pedidos, painel de cozinha em tempo real e assistentes com inteligência artificial.', 'Junior Full Stack Developer with a degree in Systems Analysis and Development (UNIPAR). Co-founder of Zyntek, where I build complete web applications for real clients, from requirements to deployment and maintenance: more than 10 published projects, including corporate sites, e-commerce, customer and order management, a real-time kitchen display and AI assistants.')}</p>
<p>${T('Trabalho com Java e Spring Boot em APIs REST organizadas em camadas, autenticação com JWT e Spring Security e bancos MySQL e SQL Server. No front-end, uso React, Next.js, TypeScript e Tailwind CSS, com foco em celular, desempenho, SEO e acessibilidade. Estudo nuvem e integração de inteligência artificial em aplicações.', 'I work with Java and Spring Boot on layered REST APIs, authentication with JWT and Spring Security, and MySQL and SQL Server databases. On the front end I use React, Next.js, TypeScript and Tailwind CSS, focused on mobile, performance, SEO and accessibility. I study cloud and the integration of artificial intelligence into applications.')}</p>
<p><b>${T('Busco:', 'Looking for:')}</b> ${T('Desenvolvedor Full Stack Júnior, Front-End Júnior ou estágio em desenvolvimento, em modelo remoto.', 'Junior Full Stack Developer, Junior Front-End Developer or development internship, remote.')}</p>
<h2>${T('Projetos em destaque', 'Selected projects')}</h2>
${['gestao', 'gym', 'ia', 'burger', 'nucleo', 'finance', 'zyntek'].map(k => proj(k)).map(p => `<div class="j"><h3>${x(p.nome)}${p.url ? ` <a style="font-weight:400;font-size:9.6pt" href="${p.url}">${p.url.replace(/https:\/\/(www\.)?|\/$/g, '')}</a>` : ''}</h3><p>${x(p.r)}</p><p class="k">${p.s.join(', ')}</p></div>`).join('')}
<h2>${T('Experiência profissional', 'Work experience')}</h2>
${EXPCV.map(e => `<div class="e"><h3>${x(e.cargo)}</h3><div class="m"><span>${e.casa}${false ? ', ' + x(e.vinc) : ''}</span><span>${x(e.data)}</span></div><ul>${e.b.map(b => `<li>${x(b)}</li>`).join('')}</ul></div>`).join('')}
<h2>${T('Formação', 'Education')}</h2><p><b>${T('Análise e Desenvolvimento de Sistemas (Tecnólogo)', 'Systems Analysis and Development (Associate degree)')}</b>, UNIPAR, Universidade Paranaense, 02/2023 ${T('a', 'to')} 04/2026</p>
<h2>${T('Habilidades técnicas', 'Technical skills')}</h2>${D.SKILLS.map(s => `<p style="margin-bottom:2.5pt"><b>${x(s.g)}:</b> ${s.i.map(i => i.n[n]).join(', ')}</p>`).join('')}<p><b>${T('Comportamentais', 'Soft skills')}:</b> ${T('organização, análise e resolução de problemas, comunicação, atendimento ao cliente, aprendizado rápido, autonomia para trabalho remoto, atenção a detalhes', 'organisation, problem analysis and solving, communication, customer service, fast learning, autonomy for remote work, attention to detail')}</p>
<h2>${T('Cursos e certificados', 'Courses and certificates')}</h2><ul>${D.AGORA.map(([a, , c]) => `<li>${x(a)}, ${x(c).toLowerCase()}</li>`).join('')}</ul><ul>${D.CURSOS.map(([a, o, s]) => `<li>${x(a)}, ${o}, ${x(s).toLowerCase()}</li>`).join('')}</ul>
<h2>${T('Idiomas', 'Languages')}</h2><p>${T('Português nativo. Inglês intermediário, com leitura técnica de documentação.', 'Native Portuguese. Intermediate English, with technical documentation reading.')}</p></html>`);
}
