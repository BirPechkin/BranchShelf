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
const document={createElement:()=>new Element(),getElementById(id){
 if(!elements.has(id))elements.set(id,new Element());
 return elements.get(id);
}};
class Option{constructor(label,value){this.value=value}}
const {parse,$}=new Function('document','Option',script+';return {parse,$}')(document,Option);
$('sample').click();
const body=()=>$('view').children[2].children.at(-1).textContent;
assert.match(body(),/tea/);
$('search').value='MEMORY';$('search').oninput();
assert.match(body(),/map/);
assert.equal(parse({mapping:{a:{parent:'a'}}}),null);
assert.equal(parse(null),null);
const message={author:{role:'assistant'},content:{parts:['Привет',{},'мир']}};
const c=parse({mapping:{a:{message},b:{parent:'a',message:{...message,metadata:{is_visually_hidden_from_conversation:true}}}}});
assert.deepEqual(c.path('b'),[{role:'assistant',body:'Привет\nмир'}]);
console.log('Demo, search, malformed input, Unicode and hidden message checks passed');
