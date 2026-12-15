// Node.js, no dependencies. Three agents collect jobs on an unobstructed grid.
// This models assignment; agents may share cells and no physics is simulated.
import { writeFileSync } from 'node:fs';

const SIZE = 11, JOBS = 12, AGENTS = 3;
const key = (x, y) => y * SIZE + x;
const xy = p => [p % SIZE, Math.floor(p / SIZE)];
const dist = (a, b) => {const [x,y]=xy(a), [u,v]=xy(b); return Math.abs(x-u)+Math.abs(y-v);};
function instance(seed) {
  let rng = seed >>> 0;
  const rand = n => { rng = (Math.imul(1664525,rng)+1013904223)>>>0; return Math.floor(rng / 4294967296 * n); };
  const home = rand(2) ? 1 : SIZE-2;
  const starts = [key(home,4),key(home,5),key(home,6)];
  const chosen = new Set(starts), jobs = [];
  while(jobs.length<JOBS) {const p=rand(SIZE*SIZE);if(!chosen.has(p)){jobs.push(p);chosen.add(p);}}
  return {starts,jobs:jobs.sort((a,b)=>a-b)};
}
function step(p, q) {
  const [x,y]=xy(p), [u,v]=xy(q);
  return x!==u ? key(x+Math.sign(u-x),y) : key(x,y+Math.sign(v-y));
}
function run(scene, mode, budget=35) {
  if (!['independent','coordinated'].includes(mode)) throw new Error('Unknown mode');
  const pos=[...scene.starts], open=new Set(scene.jobs), targets=Array(AGENTS).fill(null), frames=[];
  let ticks=0, moves=0, duplicate=0;
  const snap=()=>frames.push({pos:[...pos],open:[...open],done:scene.jobs.length-open.size});
  snap();
  while(ticks<budget && open.size) {
    for(let i=0;i<AGENTS;i++) if(!open.has(targets[i])) targets[i]=null;
    const rank=(a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2];
    if(mode==='coordinated'){
      const reserved=new Set(targets.filter(x=>x!==null));
      const pairs=targets.flatMap((t,i)=>t!==null?[]:[...open].filter(p=>!reserved.has(p)).map(p=>[dist(pos[i],p),i,p])).sort(rank);
      for(const [,i,p] of pairs) if(targets[i]===null&&!reserved.has(p)){targets[i]=p;reserved.add(p);}
    } else {
      for(let i=0;i<AGENTS;i++) if(targets[i]===null) targets[i]=[...open].map(p=>[dist(pos[i],p),i,p]).sort(rank)[0][2];
    }
    const active=targets.filter(t=>t!==null);
    if(new Set(active).size<active.length) duplicate++;
    for(let i=0;i<AGENTS;i++) if(targets[i]!==null) {
      const next=step(pos[i],targets[i]);if(next!==pos[i])moves++;pos[i]=next;
    }
    for(let i=0;i<AGENTS;i++) if(pos[i]===targets[i]) open.delete(pos[i]);
    ticks++;snap();
  }
  return {completed:scene.jobs.length-open.size,ticks,moves,duplicate,frames};
}
function summary(runs) {
  const n=runs.length;
  const avg=k=>+(runs.reduce((sum,r)=>sum+r[k],0)/n).toFixed(2);
  return {complete:runs.filter(r=>r.completed===JOBS).length, meanJobs:avg('completed'),meanTicks:avg('ticks'),meanMoves:avg('moves'),meanDuplicate:avg('duplicate')};
}

function verify() {
  const assert=(condition,message)=>{if(!condition)throw Error(message);};
  const fixed={starts:[key(0,0),key(0,1),key(0,2)],jobs:[key(1,1)]};
  for(const mode of ['independent','coordinated'])assert(run(fixed,mode,1).completed===1,'collect a reached task exactly once');
  const rows=[];
  for(let seed=1;seed<=100;seed++){
    const s=instance(seed);
    assert(new Set([...s.starts,...s.jobs]).size===JOBS+AGENTS,'distinct start and job cells');
    assert(JSON.stringify(s)===JSON.stringify(instance(seed)),'seed reproducibility');
    const a=run(s,'independent'),b=run(s,'coordinated');
    assert(b.duplicate===0,'reservations are unique');
    for(const r of [a,b]){
      assert(r.ticks<=35&&r.frames.length===r.ticks+1,'budget and replay length');
      assert(r.frames.every((f,k)=>k===0||f.done>=r.frames[k-1].done),'tasks never reappear');
      assert(r.frames.every((f,k)=>k===0||f.pos.every((p,i)=>dist(p,r.frames[k-1].pos[i])<=1)),'at most one cell per step');
    }
    rows.push([a,b]);
  }
  const both=rows.filter(([a,b])=>a.completed===JOBS&&b.completed===JOBS);
  return {independent:summary(rows.map(r=>r[0])),coordinated:summary(rows.map(r=>r[1])),pairedComplete:both.length,moveOutcomes:{fewer:rows.filter(([a,b])=>b.moves<a.moves).length,tied:rows.filter(([a,b])=>b.moves===a.moves).length,more:rows.filter(([a,b])=>b.moves>a.moves).length},replay:rows[0]};
}
function renderReplay([a,b]) {
  const count=Math.max(a.ticks,b.ticks)+7, interval=0.28;
  const animate=(attribute,values)=>'<animate attributeName="'+attribute+'" dur="'+(count*interval).toFixed(2)+'s" values="'+values.join(';')+'" calcMode="discrete" repeatCount="indefinite"/>';
  const C=22, offsetY=82, size=SIZE*C;
  const pos=(p,j)=>xy(p)[j]*C+C/2;
  const panel=(r,off,label)=> {
    const view=Array.from({length:count},(_,i)=>r.frames[Math.min(i,r.frames.length-1)]);
    const jobs=instance(1).jobs.map(p=>'<rect x="'+(pos(p,0)-5)+'" y="'+(pos(p,1)-5)+'" width="10" height="10" rx="2" fill="#ffcc72">'+animate('opacity',view.map(frame=>+frame.open.includes(p)))+'</rect>').join('');
    const agents=instance(1).starts.map((p,j)=>'<circle cx="'+pos(p,0)+'" cy="'+pos(p,1)+'" r="7" stroke="#111a28" stroke-width="2" fill="'+['#60d4fb','#aeb6ff','#f99fcd'][j]+'">'+animate('cx',view.map(frame=>pos(frame.pos[j],0)))+animate('cy',view.map(frame=>pos(frame.pos[j],1)))+'</circle>').join('');
    return '<text x="'+off+'" y="67" font-weight="650">'+label+'</text><g transform="translate('+off+' '+offsetY+')"><rect width="'+size+'" height="'+size+'" rx="6" fill="url(#grid)" stroke="#3b4b61"/>'+jobs+agents+'</g><text x="'+off+'" y="347" font-size="13">'+r.completed+'/12 jobs · '+r.moves+' moves · '+r.ticks+' ticks</text>';
  };
  return '<svg xmlns="http://www.w3.org/2000/svg" width="560" height="389" viewBox="0 0 560 389" role="img" aria-labelledby="title description"><title id="title">Same grid, two coordination policies</title><desc id="description">Seed-one simulator replay. After reservations, fewer moves were needed. The yellow squares represent jobs; colored circles represent agents. Totals appear under each panel.</desc><defs><pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#1c293b"/><path d="M22 0H0V22" fill="none" stroke="#334359"/></pattern></defs><rect width="560" height="389" rx="14" fill="#111a28"/><g fill="#eaf1fa" font-family="system-ui, sans-serif" font-size="14"><text x="24" y="33" font-weight="700" font-size="18">Task allocation · seed 1</text>'+panel(a,24,'Independent nearest-goal')+panel(b,294,'Coordinated reservations')+'<text x="24" y="372" font-size="12" fill="#aebed0">Yellow squares are jobs. Colored circles are agents. Both start from the same layout.</text></g></svg>\n';
}
const { replay, ...results } = verify();
const json = JSON.stringify({seeds:100,budget:35,...results},null,2) + '\n';
process.stdout.write(json);
if (process.argv.includes('--write-artifacts')) {
  writeFileSync(new URL('./replay.svg', import.meta.url), renderReplay(replay));
  writeFileSync(new URL('./results.json', import.meta.url), json);
}
