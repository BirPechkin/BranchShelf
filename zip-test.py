"""Run from the repository root with Python 3 and Node.js 24."""
import io, json, zipfile, subprocess, base64

def archive(entries, compression=zipfile.ZIP_DEFLATED):
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, 'w', compression) as z:
        for name, value in entries.items():
            z.writestr(name, value)
    return buf.getvalue()

def msg(parent,text):
    return dict(parent=parent,message=dict(author=dict(role='user' if parent is None else 'assistant'),content=dict(parts=[text])))

sample=json.dumps([dict(mapping=dict(a=msg(None,'two words'),b=msg('a','ответ'),c=msg('a','another')))])
one=archive({'conversations.json':sample},zipfile.ZIP_STORED)
split=archive({'media.jpg':'ignored','dir/conversations-001.json':sample,'dir/conversations-002.json':sample})
huge=bytearray(one)
i=huge.index(b'PK\x01\x02')+24
huge[i:i+4]=(65*1024**2).to_bytes(4,'little')
cases=[one,split,one.replace(b'words',b'wrong'),split[:-5],archive({'other.json':sample}),huge,archive({'conversations.json':'{'})]
subprocess.run(['node','-e',"""
const assert=require('node:assert/strict');
const script=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const {readZip,summarize,parse}=new Function(script.split('for(const [lang,row]')[0]+';return {readZip,summarize,parse}')();
(async()=>{
 const items=JSON.parse(require('fs').readFileSync(0,'utf8')).map(b=>new Blob([Buffer.from(b,'base64')]));
 for(const n of [1,2]){
  const data=await readZip(items.shift());
  assert.deepEqual(summarize(data.map(parse)),[n,3*n,4*n,2*n]);
 }
 for(const item of items)await assert.rejects(readZip(item));
 console.log('ZIP and statistics checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
"""],input=json.dumps([base64.b64encode(x).decode() for x in cases]),text=True,check=True)
