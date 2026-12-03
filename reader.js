'use strict';
const columns = [
  ['ai','AI 发展','AI DEVELOPMENT'],['semi','半导体','SEMICONDUCTORS'],['fin','世界金融市场','GLOBAL MARKETS'],
  ['opt','超快光学','ULTRAFAST OPTICS'],['peem','光发射电子显微镜 · PEEM','PEEM'],['solar','钙钛矿光伏','PEROVSKITE PV']
];
const covers = {
  '2026-12-03': {
    title:'用 PEEM 看细胞，用低温发光看辐照损伤',deck:'本期选读 10 月和 11 月上线的研究。PEEM 在组织切片上分辨出细胞器；在模拟空间辐射的地面实验中，降温让钙钛矿不同区域的发光差异更加明显。',
    leads:[['peem-tissue','PEEM 在组织切片上能分辨多小的结构？'],['solar-proton','质子辐照后，低温下出现了什么变化？'],['solar-lithium','固定锂离子后，器件能稳定运行多久？']],
    watch:[['peem-tissue','比较显微技术时，可以选定同一种细胞器，分别查看它在两种图像中的轮廓，并核对分辨率与像素间距。'],['solar-proton','评价空间辐射耐受性时，除了记录能量和注量，还应注明样品温度。室温下较弱的局部差异，在低温下可能更加明显。']]
  },
  '2026-12-02': {
    title:'推理系统与集成光源',deck:'本期索引关注异构推理如何分配计算任务，以及片上光源与频率梳怎样扩展光谱测量。',
    leads:[['ai2','推理任务如何分配'],['o1','147 飞秒的片上光源'],['f2','收益率与美元']],
    watch:[['s1','跟踪异构系统的实测吞吐量、能耗与适用负载。'],['o1','比较片上光源时，同时记录脉冲能量、脉宽与长期输出稳定性。']]
  },
  '2026-12-01': {
    title:'算力政策与阿秒测量',deck:'本期索引从模型训练安排、芯片代工政策，读到硬 X 射线脉冲的时间测量。',
    leads:[['ai1','模型预训练与监管议题'],['s1','代工订单的新动向'],['o2','硬 X 射线脉冲测时']],
    watch:[['s1','观察政策条款怎样落实到具体代工订单。'],['o2','阅读阿秒测时结果时，对照仪器响应、重建方法和时间不确定度。']]
  }
};
const notes = {
  ai1:'两家公司公布轨道数据中心的参考设计，后续进展取决于在轨验证。',ai2:'这项更新关注语音模型从接收声音到输出首段音频的等待时间。',ai3:'本条追踪 AI 代理进入销售与客户管理软件后的实际工作场景。',ai4:'质询涉及会计披露及芯片流向，后续可跟踪听证和正式文件。',
  s1:'首轮晶圆曝光提供设备进展的观察点，后续应继续留意缺陷和量产数据。',s2:'本条汇集 A14 工艺披露时间与技术会议线索。',s3:'制造合作涵盖本地供应与人才培养，产能进展仍需结合交付观察。',s4:'出口合规进展与器件制造进展分别跟踪，调查结果以正式文件为准。',
  f1:'本条按指数和权重股拆解美股当日表现。',f2:'将国债收益率和美元放在同一交易日对照。',f3:'本条跟踪日元汇率及市场对干预的关注。',f4:'市场报道聚焦海峡航运风险对原油定价的影响。',f5:'本条记录美国就业指标发布后的黄金价格变化。',f6:'本条按地区比较亚洲股市，关注科技股对指数的影响。',
  o1:'研究报道聚焦软 X 射线孤立脉冲的产生及其脉宽表征。',o2:'片上飞秒光源将短脉冲与纳焦耳量级输出结合，适合与桌面光源对照阅读。',o3:'本条关注硬 X 射线脉冲持续时间的实验测量。',o4:'研究报道讨论用双光场控制石墨烯中的电子响应。'
};
const $ = id => document.getElementById(id);
function element(tag,text,cls) {
  const el=document.createElement(tag);
  if(text) el.textContent=text;
  if(cls) el.className=cls;
  return el;
}
function anchor(text,href) {
  const a=element('a',text); a.href=href; return a;
}
const dates=Object.keys(issues).sort().reverse();
const initial=new URL(location.href).searchParams.get('date');
for(const d of dates) $('edition').add(new Option(d,d));
$('edition').value=dates.includes(initial)?initial:dates[0];
function story(row,day) {
  const article=element('article','','story'); article.id='story-'+row.id;
  const meta=element('div','','meta');
  const source=anchor(row.source,row.url); source.target='_blank'; source.rel='noopener';
  const paper=Boolean(row.fact);
  meta.append(source,element('span',(paper?'期刊在线发表 · ':'报道 · ')+row.date.slice(0,10)));
  article.append(meta,element('h3',row.title));
  const summary=row.fact || (day==='2026-12-03'?notes[row.id]:'');
  if(summary) article.append(element('p',summary));
  if(row.tags.length) article.append(element('div',row.tags.join(' / '),'tags'));
  if(row.analysis){
    const details=element('details'); details.append(element('summary','阅读解读'),element('p',row.analysis)); article.append(details);
  }
  return article;
}
function render(){
  const day=$('edition').value, rows=issues[day], cover=covers[day];
  const query=$('query').value.trim().toLocaleLowerCase();
  const matches=rows.filter(r=>[r.title,r.source,r.fact,r.analysis,...r.tags,columns.find(c=>c[0]===r.section)[1]].join(' ').toLocaleLowerCase().includes(query));
  const stories=$('stories'), nav=$('sections'); stories.replaceChildren(); nav.replaceChildren();
  const papers=rows.filter(r=>r.fact).length;
  $('folio').textContent=day.replaceAll('-','.')+'  /  每日简报';
  $('lead-title').textContent=cover.title; $('deck').textContent=cover.deck;
  $('signals').replaceChildren(...cover.leads.map(([id,title])=>anchor(title,'#story-'+id)));
  $('watch').replaceChildren(...cover.watch.map(([id,body])=>{const p=element('p',body+' ');p.append(anchor('相关条目','#story-'+id));return p;}));
  $('results').textContent=query?'找到 '+matches.length+' 条匹配内容':'本期收录 '+(rows.length-papers)+' 条新闻索引'+(papers?'，另附 '+papers+' 篇研究选读':'');
  for(const [id,name,en] of columns){
    const found=matches.filter(r=>r.section===id);
    const jump=anchor(id==='peem'?'PEEM':name,'#section-'+id);
    jump.append(element('em',String(found.length))); nav.append(jump);
    const group=element('section','','group'); group.id='section-'+id;
    const header=element('header'); header.append(element('h2',name),element('small',en)); group.append(header);
    if(found.length){
      found.sort((a,b)=>$('order').value==='date'?Date.parse(b.date)-Date.parse(a.date):a.rank-b.rank);
      const grid=element('div','','grid'); grid.append(...found.map(r=>story(r,day))); group.append(grid);
    }else{
      const msg=element('p',query?'本栏没有匹配内容。':'本栏目于 2026 年 12 月 3 日开设。','empty');
      if(!query) msg.append(anchor('查看首期选读','?date=2026-12-03#section-'+id));
      group.append(msg);
    }
    stories.append(group);
  }
}
function revealStory() {
  if(!location.hash.startsWith('#story-')) return;
  if(!$(location.hash.slice(1)) && $('query').value){$('query').value='';render();}
  $(location.hash.slice(1))?.scrollIntoView();
}
$('edition').onchange=()=>{
  const url=new URL(location.href);url.searchParams.set('date',$('edition').value);url.hash='';
  location.assign(url.href);
};
$('order').onchange=render; $('query').oninput=render;
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#story-"]');
  if(link && !$(link.hash.slice(1))){$('query').value='';render();}
});
window.addEventListener('hashchange',revealStory);
render();
if(location.hash) requestAnimationFrame(()=>$(location.hash.slice(1))?.scrollIntoView());
