// Regression coverage for the actual calculator code and HTML input constraints.
// Uses a minimal DOM harness; not a substitute for browser layout testing.
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const M=JSON.parse(html.match(/<script id="model-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const elements={},buttons=Array.from({length:4},()=>element());
function element(attrs={}){let classes=new Set(),value=String(attrs.value||'');return {get value(){return value},set value(v){value=String(v)},defaultValue:attrs.value||'',min:attrs.min||'',max:attrs.max||'',step:attrs.step||'1',innerHTML:'',textContent:'',hidden:false,attrs:{},listeners:{},classList:{add(...a){a.forEach(x=>classes.add(x))},remove(...a){a.forEach(x=>classes.delete(x))},contains(x){return classes.has(x)}},setAttribute(k,v){this.attrs[k]=v},addEventListener(k,fn){this.listeners[k]=fn},focus(){},reportValidity(){return this.checkValidity()},scrollIntoView(){},closest(){return {textContent:attrs.id||'field'}},checkValidity(){const n=Number(this.value);if(this.value===''||!Number.isFinite(n)||n<Number(this.min)||n>Number(this.max))return false;if(this.step==='any')return true;const ticks=(n-Number(this.min||0))/Number(this.step);return Math.abs(ticks-Math.round(ticks))<1e-7;}}}
for(const match of html.matchAll(/<input class="calc"([^>]+)>/g)){const a=Object.fromEntries([...match[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(x=>[x[1],x[2]]));elements[a.id]=element(a);}
for(const id of ['scenarioSummary','calculationStatus','calculationErrors','scenarioMetrics','energyResult','conversionResult','standbyResult'])elements[id]=element();
const $=id=>{assert(elements[id],id);return elements[id]};
const ctx={M,$,window:{},document:{querySelectorAll(selector){assert.equal(selector,'.calculateScenario');return buttons}},console};vm.createContext(ctx);
vm.runInContext(html.match(/<script id="eps-math">([\s\S]*?)<\/script>/)[1],ctx);
const from=html.indexOf('const calcIds='),to=html.indexOf('\nrenderLists();draw();drawOverview()',from);
vm.runInContext(html.slice(from,to),ctx);
assert.equal($('calculationErrors').hidden,true);assert($('energyResult').innerHTML.includes('288.00 Wh'));
assert($('energyResult').innerHTML.includes('63.14 Wh'));
for(const id of ['eHeater','eOther','eLoad'])assert.equal($(id).attrs['aria-invalid'],'false');
// Reproduce original bug using the old half-watt restrictions, then restore fixed HTML settings.
for(const id of ['eHeater','eOther','eLoad']){const el=$(id),step=el.step;el.step='.5';assert.equal(el.checkValidity(),false);el.step=step;assert.equal(el.checkValidity(),true);}
function input(id,v){$(id).value=String(v);$(id).listeners.input();}
input('eCapacity',500);assert($('calculationStatus').textContent.includes('Values changed'));assert.equal(M.analysis.eCapacity,450);assert($('energyResult').innerHTML.includes('288.00 Wh'));
buttons[0].listeners.click();assert.equal(M.analysis.eCapacity,500);assert($('energyResult').innerHTML.includes('320.00 Wh'));assert($('scenarioMetrics').innerHTML.includes('+32.00 Wh'));assert($('calculationStatus').textContent.includes('Calculation 2 complete'));
const good=$('energyResult').innerHTML;input('eCapacity',-1);buttons[1].listeners.click();assert.equal($('calculationErrors').hidden,false);assert.equal($('eCapacity').attrs['aria-invalid'],'true');assert.equal($('energyResult').innerHTML,good);assert.equal(M.analysis.eCapacity,500);
input('eCapacity',500);input('qCount',1.5);buttons[2].listeners.click();assert.equal($('qCount').attrs['aria-invalid'],'true');assert($('calculationErrors').textContent.includes('whole number'));
input('qCount',6);input('eSolar',0);buttons[3].listeners.click();assert($('scenarioMetrics').innerHTML.includes('No solar surplus'));assert.equal($('calculationErrors').hidden,true);
input('eOther','');buttons[0].listeners.click();assert.equal($('eOther').attrs['aria-invalid'],'true');
input('eOther',.31415);buttons[0].listeners.click();assert.equal(M.analysis.eOther,.31415);
// Saved model reload resets fields/results to saved values rather than stale DOM values.
$('eCapacity').value='900';vm.runInContext('loadAnalysis()',ctx);assert.equal(Number($('eCapacity').value),500);
assert(html.includes('if(analysisPending&&!calc())'));assert(html.includes('Export paused:'));
console.log('PASS: decimal default regression, button calculation, pending state, deltas, invalid/empty values, integer count, no-surplus result, saved-model reload and export guards.');
