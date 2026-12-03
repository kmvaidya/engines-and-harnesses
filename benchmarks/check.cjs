/* Browser audit. Start Chromium with a local debugging port; see README.
   A new browser context isolates test receipts from the presenter's picks. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const port = Number(process.argv[2] || 9222);
const ledger = fs.readFileSync(path.join(__dirname,'../research/round7-verification.md'),'utf8');
const expected = ledger.split('## Published measurements for the phone game')[1].split('## Historical')[0]
  .split(/^### /m).slice(1).map(part=>part.split('\n').filter(line=>/^\| [^|]+ \| (standard|low|medium|high|xhigh|max) \|/.test(line)).map(line=>{
    const [model,effort,rate,price]=line.slice(1,-1).split('|').map(s=>s.trim());
    return {model,effort,score:Number(rate),usd:Number(price)};
  }));
assert.deepEqual(expected.map(rows=>rows.length),[37,37,25]);
const capture = fs.readFileSync(path.join(__dirname,'../research/round7-github-copilot-benchmarks.md'),'utf8');
const playableModels = new Set([
  'Claude Sonnet 5.5','Claude Opus 5.5','Claude Haiku 5.5','GPT-6.1 Sol',
  'GPT-6 Astra','GPT-6.1 Terra','GPT-6 Luna','Copilot Fusion'
]);
const published = capture.split(/^## (?:DeepSWE|Terminal-Bench)/m).slice(1).map(section =>
  section.split('\n').filter(line => /^\| [^|]+ \| (standard|low|medium|high|xhigh|max) \|/.test(line)).map(line => {
    const [model,effort,rate,price] = line.slice(1,-1).split('|').map(cell => cell.trim());
    return {model,effort,score:Number(rate),usd:Number(price)};
  })
);
const playable = published.map(rows => rows.filter(row => playableModels.has(row.model)));
assert.deepEqual(expected,playable,'Game ledger differs from the playable rows in the reviewer’s capture');
const bars = [65,60,50];
const clearing = expected.map((rows,i) => rows.filter(row => row.score >= bars[i]).sort((a,b) => a.usd-b.usd));
assert.deepEqual(clearing.map(rows=>rows.length),[25,4,8]);
assert.deepEqual(clearing.map(rows=>[rows[0].model,rows[0].effort,rows[0].usd]),[
  ['GPT-6.1 Terra','medium',0.28], ['Copilot Fusion','max',7.27], ['GPT-6.1 Sol','medium',1.94]
]);
async function main(){
  const version=await (await fetch('http://127.0.0.1:'+port+'/json/version')).json();
  const ws=new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((ok,fail)=>{ws.onopen=ok;ws.onerror=fail;});
  let id=0,sessionId,contextId;
  const pending=new Map(),errors=[];
  ws.onmessage=({data})=>{
    const m=JSON.parse(data);
    if(m.id){const {ok,fail}=pending.get(m.id);pending.delete(m.id);if(m.error)fail(Error(m.error.message));else ok(m.result);}
    if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);
    if(m.method==='Runtime.consoleAPICalled' && m.params.type==='error')errors.push(JSON.stringify(m.params.args));
    if(m.method==='Log.entryAdded' && m.params.entry.level==='error')errors.push(m.params.entry.text);
  };
  const call=(method,params={},session=sessionId)=>new Promise((ok,fail)=>{
    pending.set(++id,{ok,fail});ws.send(JSON.stringify({id,method,params,sessionId:session}));
  });
  async function run(expression){
    const r=await call('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  }
  async function until(expr){
    for(let i=0;i<120;i++){if(await run(expr))return;await new Promise(r=>setTimeout(r,50));}
    throw Error('Timed out: '+expr);
  }
  try{
    ({browserContextId:contextId}=await call('Target.createBrowserContext'));
    const {targetId}=await call('Target.createTarget',{url:'about:blank',browserContextId:contextId});
    ({sessionId}=await call('Target.attachToTarget',{targetId,flatten:true}));
    await call('Runtime.enable');await call('Log.enable');
    const viewport=(width,height,mobile)=>call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
    await viewport(1280,720,false);
    await call('Page.navigate',{url:pathToFileURL(path.join(__dirname,'index.html')).href});
    await until('window.Reveal && Reveal.isReady()');
    const info=await run(`(async()=>{
      await document.fonts.ready;
      const all=Reveal.getSlides(),out=[];
      for(const el of all){
        const {h,v}=Reveal.getIndices(el);
        Reveal.slide(h,v,99);Reveal.layout();
        await new Promise(r=>requestAnimationFrame(r));
        const nodes=[...el.querySelectorAll('h2,.src,p:not(.notes p),td,dd,dt,img,.watch,.plot-layout,.budget,.big,.qr,li')].filter(x=>!x.closest('aside'));
        for(const node of nodes){const r=node.getBoundingClientRect();if(r.width&&(r.top<-.5||r.left<-.5||r.bottom>innerHeight+.5||r.right>innerWidth+.5))out.push(el.id+' '+node.tagName);}
        if(!el.id || !el.querySelector('aside.notes') || (!el.querySelector('.src') && !el.matches('.part,.gameq,.title-slide,#anatomy')))out.push('Missing slide metadata '+el.id);
      }
      const mainPath = all.filter(el => !Reveal.getIndices(el).v).map(el => el.id);
      return {count:all.length,overflow:out,mainPath};
    })()`);
    assert.deepEqual(info.overflow,[]);
    const timed = info.mainPath.slice(0,info.mainPath.indexOf('appendix'));
    assert.equal(timed.length,48);
    assert.deepEqual(timed.slice(0,7),['title','picker','join','r1-job-1','r1-job-2','r1-job-3','part-1']);
    assert.deepEqual(timed.slice(7,14),['b-hle','b-swe','b-tb','b-fc','b-gdp','b-vend','b-arc']);
    assert.deepEqual(timed.filter(id=>id.startsWith('s-')),['s-aa','s-arena','s-epoch','s-vals','s-github']);
    assert.deepEqual(timed.filter(id=>id.startsWith('part-')).length,7);
    assert.deepEqual(timed.slice(-10),['unlock','r2-job-1','r2-job-2','r2-job-3','answer-1','answer-2','answer-3','picker-answer','kahoot','debrief']);
    // Every benchmark and scoreboard slide builds one line per key press and ends on "What to watch for".
    for(const id of timed.filter(id=>/^(b|s)-/.test(id))){
      await run(`{const {h,v}=Reveal.getIndices(document.getElementById('${id}'));Reveal.slide(h,v,-1);}`);
      assert.equal(await run(`document.querySelectorAll('#${id} .fragment.visible').length`),0,id);
      const total=await run(`document.querySelectorAll('#${id} .fragment').length`);
      assert(total>=3,id);
      for(let i=0;i<total;i++)await run('Reveal.nextFragment()');
      assert(await run(`document.querySelector('#${id} .watch').classList.contains('visible')`),id);
      assert.equal(await run(`Reveal.availableFragments().next`),false,id);
    }
    // Guess slides hide the number until the next key press.
    for(const [id,sel] of [['b-vend','.reveal-num'],['guess-effort','.big'],['guess-fix','.big']]){
      await run(`{const {h,v}=Reveal.getIndices(document.getElementById('${id}'));Reveal.slide(h,v,-1);}`);
      assert.equal(await run(`!!document.querySelector('#${id} ${sel}').closest('.fragment.visible')`),false,id);
      const steps=await run(`[...document.querySelectorAll('#${id} .fragment')].indexOf(document.querySelector('#${id} ${sel}').closest('.fragment'))+1`);
      for(let i=0;i<steps;i++)await run('Reveal.nextFragment()');
      assert(await run(`!!document.querySelector('#${id} ${sel}').closest('.fragment.visible')`),id);
    }
    await run(`{const {h,v}=Reveal.getIndices(document.getElementById('front'));Reveal.slide(h,v);}`);
    const point=await run(`(()=>{const b=document.querySelector('[data-interactive] svg').getBoundingClientRect();return {x:b.x+b.width*.8,y:b.y+b.height*.5};})()`);
    await call('Input.dispatchMouseEvent',{type:'mousePressed',...point,button:'left',clickCount:1});
    await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:point.x-80,y:point.y,buttons:1});
    await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:point.x-80,y:point.y,button:'left',clickCount:1});
    assert(await run(`(()=>{const r=document.querySelector('[data-interactive] input');return +r.value>+r.min && +r.value<+r.max})()`));
    await run(`(()=>{const c=document.querySelector('[data-interactive]'),r=c.querySelector('input');r.value=r.min;r.dispatchEvent(new Event('input'));})()`);
    assert(await run(`[...document.querySelectorAll("[data-interactive] circle")].some(el=>el.getAttribute("opacity")==="0.28")`));
    assert.deepEqual(await run('scenarios.map(s=>s.rows)'),expected);
    assert.deepEqual(await run('scenarios.map(s=>s.bar)'),bars);
    for(let i=0;i<expected.length;i++){
      await run(`(()=>{const c=document.querySelector('[data-interactive] select');c.value='${i}';c.onchange();})()`);
      assert.equal(await run("document.querySelectorAll('[data-interactive] select')[1].options.length"),expected[i].length);
    }
    await viewport(390,844,true);
    await call('Page.navigate',{url:pathToFileURL(path.join(__dirname,'play/index.html')).href});
    await until("document.querySelector('#model')");
    assert.deepEqual(await run('games.map(g=>g.bar)'),bars);
    const menus=await run('games.map(g=>g.rows)');
    for(const [i,rows] of menus.entries()){
      assert.deepEqual(rows,expected[i]);
    }
    const sizes=[100,100,100];
    let picks=0;
    const tests=Math.max(...expected.map(s=>s.length));
    for(let pass=0;pass<tests;pass++){
      await run("localStorage.clear();resume()");
      const first=[];
      for(let round=1;round<=2;round++){
        for(let i=0;i<expected.length;i++){
          const options=expected[i],p=options[(pass+(round-1))%options.length];
          await run(`(()=>{const m=document.querySelector('#model'),e=document.querySelector('#effort');m.value=${JSON.stringify(p.model)};m.onchange();const opt=[...e.options].find(o=>o.text===${JSON.stringify(p.effort)});e.value=opt.value;e.onchange();document.querySelector('#screen button').click();})()`);
          await until("document.querySelector('.bill')");
          const clear=p.score>=bars[i],bill=p.usd*sizes[i];
          assert.equal(await run("document.querySelector('.bill').textContent"),'$'+bill.toFixed(2)+(clear?'':' spent, bar missed'));
          assert.equal(await run("document.querySelector('.pick').textContent"),'You picked: '+p.model+' · '+p.effort);
          assert.equal(await run("document.querySelector('.receipt b').textContent"),clear?'CLEARED THE BAR':'FAILED');
          if(round===1)first.push({clear,bill});
          else{
            const a=first[i],label=clear&&(!a.clear||bill<a.bill)?'Beat round 1':clear&&a.clear&&bill===a.bill?'Matched round 1':'Did not beat round 1';
            assert.equal(await run("document.querySelector('.receipt p').textContent"),label);
          }
          assert(await run("document.documentElement.scrollWidth<=innerWidth"));
          await run("document.querySelector('#screen button').click()");
          picks++;
          if(i===0){
            await call('Page.reload');await until("document.querySelector('#model')");
            assert.equal(await run('scenario'),1);
            assert.equal(await run('read(round,0).choice'),options.indexOf(p));
          }
        }
        if(round===1){
          await run("document.querySelector('#code').value='wrong';document.querySelector('form').requestSubmit()");
          assert.equal(await run('round'),1);
          await run("document.querySelector('#code').value='EDGE';document.querySelector('form').requestSubmit()");
          assert.equal(await run('round'),2);
        }
      }
      await call('Page.reload');await until("document.querySelectorAll('.receipt').length===3");
      await run("document.querySelector('button.back').click()");
      assert.equal(await run("document.querySelector('h1').textContent"),'Round 1 receipts');
      await run("document.querySelector('button.back').click()");
      assert.equal(await run("document.querySelector('h1').textContent"),'Round 2 receipts');
    }
    assert.deepEqual(errors,[]);
    console.log(info.count+' slides fit at 1280x720; fragments and chart passed. '+picks+' phone receipts checked at 390x844, both rounds, persistence, code and comparison passed.');
  }finally{
    if(contextId)await call('Target.disposeBrowserContext',{browserContextId:contextId},null).catch(()=>{});
    ws.close();
  }
}
main().catch(e=>{console.error(e);process.exitCode=1;});
