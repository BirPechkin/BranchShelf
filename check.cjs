const assert=require('node:assert/strict');
const script=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
class Element{
 setAttribute(){}
 constructor(){this.children=[]}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 add(node){this.append(node);this.value??=node.value}
 querySelector(){return null}
 click(){this.onclick?.()}
}
const elements=new Map();
const document={documentElement:{},createElement:()=>new Element(),getElementById(id){
 if(!elements.has(id))elements.set(id,new Element());
 return elements.get(id);
}};
class Option{constructor(label,value){this.value=value}}
const {parse,$}=new Function('document','Option',script+';return {parse,$}')(document,Option);
$('sample').click();
const body=()=>$('view').children[2].children[0].children.at(-1).textContent;
assert.match(body(),/tea/);
$('search').value='MEMORY';$('search').oninput();
assert.match(body(),/map/);
assert.equal(parse({mapping:{a:{parent:'a'}}}),null);
assert.equal(parse(null),null);
const message={author:{role:'assistant'},content:{parts:['Привет',{},'мир']}};
const c=parse({mapping:{a:{message},b:{parent:'a',message:{...message,metadata:{is_visually_hidden_from_conversation:true}}}}});
assert.deepEqual(c.path('b'),[{role:'assistant',body:'Привет\nмир'}]);
console.log('Demo, search, malformed input, Unicode and hidden message checks passed');
$('search').value='';$('search').oninput();
const panels=()=>$('view').children[2].children;
const compare=$('view').children[1].children[1];
compare.value='c';compare.onchange();
assert.equal(panels().length,2);
assert.match(panels()[1].children.at(-1).textContent,/tea/);
for(const option of $('lang').children){
 $('lang').value=option.value;$('lang').onchange();
 assert.ok($('headline').textContent);
 assert.equal($('steps').children.length,3);
 if(option.value!=='en')assert.notEqual($('view').children[0].textContent,'A rainy afternoon');
 if(option.value==='ru')assert.match(body(),/карту/);
 assert.equal(panels().length,2);
}
assert.equal($('lang').children.length,12);
$('code').checked=true;$('search').value='console.log';$('code').onchange();
assert.match(body(),/console.log/);
$('search').value='memory';$('search').oninput();assert.equal($('list').children.length,0);
console.log('12 locales, comparison and fenced code search passed');
elements.clear();
new Function('document','Option','location',script)(document,Option,{hash:'#demo'});
assert.equal(panels().length,2);
const invalidJson = $('file').onchange({target:{files:[{text:async()=>'{'}]}}).then(()=>{
 assert.equal($('status').textContent,'Cannot read this JSON');
 assert.equal(panels().length,2);
 console.log('Demo link and invalid import recovery passed');
});

{
 const nav=$('view').children[1], pair=$('view').children[2];
 const [toggle,caption]=nav.children[2].children;
 assert.equal(caption,' Hide shared messages (1)');
 pair.classList={toggle(name,on){assert.equal(name,'trim');assert.equal(on,true)}};
 toggle.checked=true;toggle.onchange();
 for(const col of pair.children){
  assert.match(col.children[2].className,/shared/);
  assert.doesNotMatch(col.children[4].className,/shared/);
 }
 $('search').value='console.log';$('code').checked=true;$('search').oninput();
 const other=$('view').children[1].children[1];
 other.value='c';other.onchange();
 assert.match(panels()[1].children.at(-1).textContent,/console.info/);
 console.log('Shared prefix and JavaScript comparison passed');
}
const counts=$('stats').children.map(card=>card.children[0].textContent);
assert.deepEqual([counts[0],counts[1],counts[3]],['2','6','4']);
assert.equal(counts[2],'39');
;(async()=>{
 await invalidJson;
 const before=$('stats').children;
 await $('file').onchange({target:{files:[new File(['bad'],'invalid.zip')]}});
 assert.equal($('stats').children,before);
 assert.match($('status').textContent,/ZIP/);
 console.log('Invalid ZIP preserves previous totals');
})();
invalidJson.then(()=>{ /* scenarios use a separate page */
 const nodes=new Map();
 const page={...document,getElementById(id){if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id)}};
 const find=new Function('document','Option',script+';return $')(page,Option);
 for(const opt of find('lang').children){
  find('lang').value=opt.value;find('lang').onchange();
  assert.equal(find('cards').children.length,3);
  for(let i=0;i<3;i++){
   const card=find('cards').children[i];
   assert.ok(card.children.every(e=>e.textContent));
   card.click();
   assert.equal(find('examples').hidden,true);
   const cols=find('view').children[2].children;
   assert.equal(cols.length,i===0?2:1);
   if(i===1)assert.match(cols[0].children.at(-1).textContent,/console.log/);
   if(i===2)assert.equal(find('view').children[1].children[0].value,'b');
   find('close').click();
   assert.equal(find('examples').hidden,false);
  }
 }
 console.log('Three interactive examples passed in all 12 languages');
});
