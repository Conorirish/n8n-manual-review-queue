import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const w = JSON.parse(fs.readFileSync(new URL('../src/workflow.json', import.meta.url)));
const node = name => w.nodes.find(n => n.name===name);
function run(name, items=[], summary={}) {
  const input = {all:()=>items, first:()=>items[0]};
  const lookup = name => {assert.equal(name,'Review summary');return {first:()=>({json:summary})}};
  return new Function('$input','$',node(name).parameters.jsCode)(input,lookup)[0].json;
}
const job=run('Sample job');
const route=x=>run('Review summary',[{json:x}]);
const summary=route(job);
test('only the allowlisted summary reaches review',()=>{
  assert.deepEqual(summary,{job:'QA-042',state:'verification_required',queue:'qa-review'});
  assert.equal(route({...job,state:'failed'}).queue,'qa-review');
  assert.equal(route({...job,state:'clear'}).queue,'complete');
});
test('invalid inputs stop before the wait',()=>{
  for(const x of [{},{...job,job:'private'},{...job,state:'unexpected'}]) assert.throws(()=>route(x));
  assert.throws(()=>run('Review summary',[{json:job},{json:job}]));
});
test('both decisions retain the original task and state',()=>{
  for (const [decision,result] of [['Acknowledge','acknowledged'],['Escalate','escalated']])
    assert.deepEqual(run('Record outcome',[{json:{job:'other',decision}}],summary),{job:job.job,state:job.state,result});
});
test('absent or unknown decisions stay unresolved',()=>{
  for (const decision of [undefined,'yes',null]) assert.equal(run('Record outcome',[{json:{decision}}],summary).result,'unresolved');
});
test('workflow wiring and timeout',()=>{
  assert.equal(w.active,false);
  for (const [source,c] of Object.entries(w.connections)) {
    assert.ok(node(source));
    for(const link of c.main.flat()) assert.ok(node(link.node));
  }
  const gate = node('Needs review').parameters.conditions.conditions[0];
  assert.equal(gate.rightValue,summary.queue);
  assert.equal(gate.leftValue,'={{ $json.queue }}');
  assert.deepEqual(w.connections['Needs review'].main.flat().map(e=>e.node),['QA review','No review']);
  const wait=node('QA review').parameters;
  assert.equal(wait.resume,'form');
  assert.equal(wait.limitWaitTime,true);
  assert.equal(wait.resumeAmount,10);
  assert.equal(wait.resumeUnit,'minutes');
  assert.equal(wait.formFields.values[0].fieldLabel,'decision');
});
