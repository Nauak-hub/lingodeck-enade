/** Teste funcional da lógica sem navegador; simula DOM e localStorage básicos. */
const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/../index.html', 'utf8');
const src = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const els = {};
function el(sel) {if (!els[sel]) els[sel] = { innerHTML: '', textContent:'', attrs: {},classList:{toggle(){},add(){},remove(){}},setAttribute(k,v){this.attrs[k]=v;}};return els[sel];}
const store = {};
const context = vm.createContext({
  document:{querySelector:el,querySelectorAll:()=>[]},
  window:{scrollTo(){},__tt:undefined},
  localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},
  setTimeout:()=>1,clearTimeout:()=>{},confirm:()=>true,
  console,Date,Math,Array,Object,JSON,String,Set
});
vm.runInContext(src,context);
const run = code => vm.runInContext(code,context);
assert(el('#conteudo').innerHTML.includes('Seu próximo passo'));
run("navigate('modulos')");assert(el('#conteudo').innerHTML.includes('Redes de Computadores'));
run("startReview('redes')");assert(el('#conteudo').innerHTML.includes('Qual é a função principal do DNS?'));
run('toggleCard()');assert(el('#studyControls').innerHTML.includes('Errei'));
run('rateCard(2)');assert(el('#conteudo').innerHTML.includes('Cartão 2'));
run("startQuiz('todos')");assert(el('#conteudo').innerHTML.includes('Qual serviço'));
run('chooseAnswer(0)');
for(let i=1;i<5;i++){run('nextQuestion()');run('chooseAnswer(0)');}
run('nextQuestion()');assert(el('#conteudo').innerHTML.includes('Correção comentada'));
const before=run('state.errors.length');assert(before>0);
run('reviewQuizErrors()');assert(el('#conteudo').innerHTML.includes('Flashcards'));
run("navigate('desempenho')");assert(el('#conteudo').innerHTML.includes('Histórico de simulados'));
run("navigate('biblioteca')");assert(el('#conteudo').innerHTML.includes('Fundamentos de Redes'));
console.log('OK: 11 verificações lógicas de navegação, flashcards, simulado, feedback e progresso.');
