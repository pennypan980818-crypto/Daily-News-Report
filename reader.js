'use strict';

const research = [
  {id:'peem', num:'05', name:'光发射电子显微镜 · PEEM', en:'PEEM'},
  {id:'solar', num:'06', name:'钙钛矿光伏', en:'PEROVSKITE PV'}
];
const solarTopics = [
  {id:'space',name:'太空光伏'},
  {id:'devices',name:'器件与模组',scope:'单结、叠层、大面积模组等'}
];
function solarTopic(row) {
  return row.topic||(row.tags.includes('太空光伏')?'space':'devices');
}
const researchNotes = {
  peem:'本期选读关注 PEEM 怎样分辨细胞器、金纳米阵列近场、反铁磁畴和工作态晶体管中的电荷分布。',
  solar:'本期选读关注锂离子迁移、柔性叠层，以及用地面质子和 α 粒子辐照检验空间环境对器件的影响。'
};
const researchSignals = [
  {title:'PEEM 图像能分辨多小的组织结构？',text:'研究团队用小鼠组织切片中的亚细胞结构估算分辨率，再与同样制样的扫描电镜图像逐项比对。',refs:['peem-tissue']},
  {title:'评估太空光伏的辐照损伤，还要看测量温度',text:'两组地面实验分别考察质子照射后的局部发光和 α 粒子诱导的缺陷。粒子种类、能量和温度决定了这些结果可以怎样比较。',refs:['solar-proton','solar-alpha']}
];
const researchTrends = [
  {title:'从局部亮度变化追踪电荷积累',basis:'工作态 PEEM 在栅压变化时记录到有机半导体界面的光发射强度变化。',counter:'测量对激发能量与电子逸出深度敏感；换一组薄膜厚度或光子能量，同一位置的对比度可能改变。',watch:'对照同一区域的栅压扫描和光子能量扫描，检查信号变化能否重复。',refs:['peem-transistor']},
  {title:'从地面辐照结果推到轨道任务，需要哪些信息？',basis:'质子和 α 粒子实验分别提供低温发光及表面陷阱的数据。',counter:'单一能量下的地面照射难以覆盖轨道中的混合粒子谱、温度循环和屏蔽条件。',watch:'比较后续试验是否同时报告粒子能量、注量、器件温度和照射后的电学性能。',refs:['solar-proton','solar-alpha']}
];
const covers = {
  '2026-12-03':['用 PEEM 看细胞，用低温发光看辐照损伤','本期研究选读收录 10 月和 11 月上线的论文。','peem-tissue','solar-proton','o2'],
  '2026-12-02':['推理系统与集成光源','本期关注异构推理、芯片飞秒光源和金融市场。','ai2','o1','f2'],
  '2026-12-01':['算力政策与阿秒测量','本期关注前沿模型训练、芯片代工及硬 X 射线脉冲测时。','ai1','s1','o2']
};
const dates = Object.keys(issues).sort().reverse();
const $ = id => document.getElementById(id);
let order = 'importance';

function node(tag,text,cls) {
  const n=document.createElement(tag);
  if(text!=null) n.textContent=text;
  if(cls) n.className=cls;
  return n;
}
function link(label,url,external=false) {
  const a=node('a',label); a.href=url;
  if(external){a.target='_blank';a.rel='noopener';}
  return a;
}
function storyLink(row){return link(row.title,'#story-'+row.id);}
function pair(parent,label,content) {
  parent.append(node('strong',label,'field-name'),node('p',content));
}
function ordinal(i,n){return [i,n].map(v=>String(v).padStart(2,'0')).join(' / ');}

function story(row,section,number) {
  const paper=research.some(s=>s.id===section.id);
  const article=node('article',null,'story'); article.id='story-'+row.id;
  const top=node('div',null,'meta');
  top.append(node('b',section.name),node('span',number));
  article.append(top,node('h3',row.title));
  if(row.tags.length) article.append(node('div',row.tags.join(' · '),'tags'));
  article.append(node('p',row.fact,'fact'));
  const foot=node('div',null,'source-line');
  foot.append(link(row.source+' · 原文 ↗',row.url,true),node('span',paper?'期刊在线发表 · '+row.date:row.reported));
  article.append(foot);
  const details=node('details');
  const toggle=node('summary',paper?'阅读解读':'观点与分析');
  details.append(toggle);
  details.addEventListener('toggle',()=>{toggle.textContent=details.open?(paper?'收起解读':'收起分析'):(paper?'阅读解读':'观点与分析');});
  if(!paper){
    pair(details,'已核实事实',row.fact);
    details.append(node('strong','具名观点','field-name'));
    if(!row.opinions.length) details.append(node('p','暂无可核实的相关观点'));
    for(const opinion of row.opinions){
      const p=node('p',opinion.who+'：'+opinion.quote+' ');
      p.append(link('出处',opinion.url,true));details.append(p);
    }
  }
  pair(details,paper?'论文解读':'分析判断（编者）',row.analysis);
  if(row.moreSources?.length){
    details.append(node('strong','补充来源','field-name'));
    for(const source of row.moreSources){
      const p=node('p');p.append(link(source.name,source.url,true));details.append(p);
    }
  }
  article.append(details);return article;
}

function editorial(target,title,items,byId,trend) {
  const section=node('section',null,'group');const header=node('header');
  header.append(node('h2',title),node('small','编者分析'));section.append(header);
  const grid=node('div',null,'grid');
  items.forEach((item,i)=>{
    const card=node('article',null,'story editorial');const top=node('div',null,'meta');
    top.append(node('b',trend?'趋势观察':'重点信号'),node('span',ordinal(i+1,items.length)));
    card.append(top,node('h3',item.title));
    if(trend){pair(card,'依据',item.basis);pair(card,'反向情景',item.counter);pair(card,'观察信号',item.watch);}
    else card.append(node('p',item.text,'fact'));
    const refs=node('div',null,'refs');refs.append(node('strong','支撑新闻','field-name'));
    item.refs.forEach(id=>refs.append(storyLink(byId.get(id))));
    card.append(refs);grid.append(card);
  });
  section.append(grid);target.replaceChildren(section);
}
function render() {
  const day=$('edition').value,edition=editions[day],rows=issues[day];
  const sections=[...edition.sectors,...research];
  const byId=new Map(rows.map(row=>[row.id,row]));
  const rank=new Map(sections.map((s,i)=>[s.id,i]));
  const names=new Map(sections.map(s=>[s.id,s.name]));
  const q=$('query').value.trim().toLowerCase();
  const matches=rows.filter(r=>[r.title,r.source,r.fact,r.analysis,...r.tags,names.get(r.section),r.section==='solar'?solarTopics.find(t=>t.id===solarTopic(r))?.name:''].join(' ').toLowerCase().includes(q));
  matches.sort((a,b)=>order==='time'?Date.parse(b.date)-Date.parse(a.date):a.rank-b.rank||rank.get(a.section)-rank.get(b.section));
  const position=new Map(matches.map((r,i)=>[r.id,ordinal(i+1,matches.length)]));
  const index=dates.indexOf(day);
  $('older').disabled=index===dates.length-1;$('newer').disabled=index===0;
  for(const key of ['importance','time']) $(key).setAttribute('aria-pressed',String(key===order));
  const cover=edition.cover||covers[day]||['今天，什么值得关注？',''];
  const stamp=$('edition-stamp');stamp.dateTime=day;
  stamp.textContent=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(day+'T12:00:00Z'));
  $('folio').textContent=day.replaceAll('-','.')+'  /  每日简报';
  $('lead-title').textContent=cover[0];$('deck').textContent=cover[1];
  $('signals').replaceChildren(...cover.slice(2).map(id=>storyLink(byId.get(id))));
  const start=day==='2026-12-03';
  editorial($('highlights'),'今日重点信号',start?[...edition.signals,...researchSignals]:edition.signals,byId,false);
  editorial($('outlook'),'趋势 · 风险 · 机会',start?[...edition.trends,...researchTrends]:edition.trends,byId,true);
  const papers=rows.filter(r=>research.some(s=>s.id===r.section)).length;
  $('results').textContent='截至'+edition.tzLabel+' '+edition.cutoff+' · '+(q?'找到 '+matches.length+' 条匹配内容':(rows.length-papers)+' 条新闻'+(papers?' · '+papers+' 篇研究选读':''));
  $('disclaimer').textContent=edition.disclaimer;
  $('origin').hidden=Boolean(edition.cover);
  let reference=$('reference-edition');
  if(!reference){reference=node('p');reference.id='reference-edition';$('origin').after(reference);}
  reference.replaceChildren();
  reference.hidden=!edition.showinway;
  if(edition.showinway) reference.append('四栏新闻参考 ',link('Showinway 同期来源清单','https://github.com/Showinway/Daily-News-Report/blob/HEAD/daily/'+day+'.README.md',true),'。PEEM 与钙钛矿光伏由本站独立选编。');
  const articles=$('stories'),nav=$('sections');articles.replaceChildren();nav.replaceChildren();
  for(const s of sections){
    const subset=matches.filter(r=>r.section===s.id);
    const jump=link(s.id==='peem'?'PEEM':s.name,'#section-'+s.id);
    jump.append(node('em',String(subset.length)));nav.append(jump);
    const group=node('section',null,'group');group.id='section-'+s.id;
    const head=node('header');head.append(node('i',s.num),node('h2',s.name),node('small',s.en),node('span',subset.length+' 条','count'));group.append(head);
    const core=s.core||edition.researchNotes?.[s.id]||(start?researchNotes[s.id]:'');
    if(core) group.append(node('p',core,'core'));
    if(s.id==='solar' && day>='2026-12-03'){
      const subnav=node('div',null,'solar-nav');nav.append(subnav);
      for(const t of solarTopics){
        const items=subset.filter(r=>solarTopic(r)===t.id);
        const block=node('section',null,'solar-topic');block.id='section-solar-'+t.id;
        const shortcut=link(t.name,'#'+block.id);shortcut.append(node('em',String(items.length)));subnav.append(shortcut);
        const title=node('h3',t.name);title.append(node('span',(t.scope?t.scope+' · ':'')+items.length+' 篇'));block.append(title);
        if(items.length){
          const grid=node('div',null,'grid');grid.append(...items.map(r=>story(r,s,position.get(r.id))));block.append(grid);
        }else block.append(node('p',q?'本子栏无匹配内容。':'本期暂无新收录。','empty'));
        group.append(block);
      }
    }else if(subset.length){
      const grid=node('div',null,'grid');grid.append(...subset.map(r=>story(r,s,position.get(r.id))));group.append(grid);
    }else{
      const preLaunch=day<'2026-12-03'&&research.some(r=>r.id===s.id);
      const msg=node('p',q?'本板块无匹配新闻。':preLaunch?'本栏目于 2026 年 12 月 3 日开设。':'本期暂无新收录。','empty');
      if(!q&&preLaunch) msg.append(link('查看首期选读','?date=2026-12-03#section-'+s.id));
      group.append(msg);
    }
    articles.append(group);
  }
  if(q&&!matches.length)articles.replaceChildren(node('p','没有匹配的新闻','empty'));
}
function restoreDate(){
  const date=new URL(location.href).searchParams.get('date');
  $('edition').value=dates.includes(date)?date:dates[0];$('query').value='';render();
}
function changeDate(date){
  if(!dates.includes(date))return;
  const url=new URL(location.href);url.searchParams.set('date',date);url.hash='';
  if(location.protocol==='file:'){location.assign(url.href);return;}
  history.pushState(null,'',url);restoreDate();window.scrollTo(0,0);
}
function showAnchor(hash){
  if(!hash)return;
  let target=$(hash.slice(1));
  if(!target&&$('query').value){$('query').value='';render();target=$(hash.slice(1));}
  if(!target)return;
  if(hash.startsWith('#story-'))target.querySelector('details').open=true;
  target.scrollIntoView({block:'start'});
}
for(const d of dates)$('edition').add(new Option(d,d));
$('edition').onchange=()=>changeDate($('edition').value);
$('older').onclick=()=>changeDate(dates[dates.indexOf($('edition').value)+1]);
$('newer').onclick=()=>changeDate(dates[dates.indexOf($('edition').value)-1]);
for(const key of ['importance','time'])$(key).onclick=()=>{order=key;render();};
$('query').oninput=render;
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  if(location.hash!==a.hash)history.pushState(null,'',a.hash);
  showAnchor(a.hash);
});
window.addEventListener('popstate',()=>{restoreDate();showAnchor(location.hash);});
restoreDate();if(location.hash)requestAnimationFrame(()=>showAnchor(location.hash));

