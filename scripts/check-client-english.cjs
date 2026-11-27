#!/usr/bin/env node
/* Client English publishing audit.
 * Runs on pushes/PRs. If Supabase secrets are configured, audits current
 * customer-facing rows too. Never logs credentials or private row content.
 */
const fs = require('node:fs');
const source = fs.readFileSync('app.js', 'utf8');
const errors = [];
const requirements = [
  ["English client default", /var lang = 'en';/],
  ["No silent Spanish fallback", /return 'Translation pending';/],
  ["Client-only language control", /Client portal is English-only/],
  ["Runtime detail translation guard", /rich\(clientEnglish\(o\.note\)\)/],
  ["Public scope localization", /a\.title_en \|\| a\.title/],
  ["Daily work details localized", /d\.info\.tasks_en/],
  ["Daily owners localized", /d\.info\.owner_en/],
  ["Daily dependencies localized", /d\.info\.dependency_en/],
  ["Selections localized", /translateChoice\(s\.choice\)/],
  ["Client scope data does not use private points", /PUBLIC_PROGRESS_V1/]
];
for (const [title, pattern] of requirements)
  if (!pattern.test(source)) errors.push(title + ' is missing');
if (/String\(x\.notes \|\| ''\)\.indexOf\('POINTS_V1\|'\)/.test(source))
  errors.push('Client portal reads private point records');
const spanish = /(?:\b(?:pendiente|jornada|terminado|comprado|repisas|entrega|instalar|retirar|escombros|gabinetes|lijado|demolici[oó]n|lavamanos|cuarto|cerrar|preparaci[oó]n)\b|[áéíóúñ])/i;
function checkLabel(label, value) {
  const s = String(value || '').trim();
  if (!s || spanish.test(s)) errors.push(label + ' is empty or seems untranslated');
}
async function auditDb() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.warn('DATABASE AUDIT NOT CONFIGURED: set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY as GitHub Actions secrets. Static checks still run.');
    return;
  }
  const p='88656435-5990-5d55-b080-1ddd085ac55d';
  async function get(table, query) {
    const response=await fetch(url.replace(/\/$/,'')+'/rest/v1/'+table+'?'+query,{
      headers:{ apikey:key, Authorization:'Bearer '+key }
    });
    if (!response.ok) throw new Error(table+' audit request failed: HTTP '+response.status);
    return response.json();
  }
  const scope=await get('scope_items','select=title_en,notes,notes_en&project_id=eq.'+p);
  const selection=await get('selections','select=id,title_en,room_en&project_id=eq.'+p);
  for(const [i,row] of scope.entries()) {
    if(String(row.notes||'').startsWith('PUBLIC_PROGRESS_V1|')) {
      checkLabel('public package '+i,row.title_en);
      const json=JSON.parse(row.notes.slice('PUBLIC_PROGRESS_V1|'.length));
      for(const [j,sub] of (json.subscopes||[]).entries())checkLabel('public subscope '+i+'.'+j,sub.title_en);
    }
    if(String(row.notes||'').startsWith('SCHEDULE_V1|')) {
      const json=JSON.parse(row.notes.slice('SCHEDULE_V1|'.length));
      checkLabel('schedule tasks '+i,json.tasks_en);
      checkLabel('schedule owner '+i,json.owner_en);
      checkLabel('schedule dependency '+i,json.dependency_en);
    }
  }
  for(const [i,row] of selection.entries()) {
    checkLabel('selection title '+i,row.title_en);
    checkLabel('selection room '+i,row.room_en);
  }
  const options=await get('selection_options','select=selection_id,title_en,note,extra&limit=1000');
  const ids=new Set(selection.map(x=>x.id));
  for(const [i,row] of options.entries())if(ids.has(row.selection_id)) {
    checkLabel('option '+i,row.title_en);
    if(row.note) checkLabel('option note '+i,row.note);
    if(row.extra) checkLabel('option extra '+i,row.extra);
  }
  console.log('Live database language audit inspected '+scope.length+' scope rows, '+selection.length+' selections, and '+options.length+' options.');
}
auditDb().then(()=>{
  if(errors.length){
    console.error('CLIENT ENGLISH AUDIT FAILED:');
    for(const item of errors)console.error('- '+item);
    process.exitCode=1;
  }else console.log('Client English localization audit passed.');
}).catch(e=>{console.error('Localization audit error: '+e.message);process.exitCode=1;});
