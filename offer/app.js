'use strict';
const motionButton=document.getElementById('motion-toggle');
let motionOff=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{if(localStorage.getItem('jolin-motion')==='off')motionOff=true;}catch{}
function setMotion(){document.documentElement.classList.toggle('motion-off',motionOff);motionButton.textContent=`动态 ${motionOff?'关':'开'}`;motionButton.setAttribute('aria-pressed',String(motionOff));if(motionOff)document.querySelector('.buddy-button').style.removeProperty('transform');document.dispatchEvent(new Event('portfolio-motion-change'));}
motionButton.addEventListener('click',()=>{motionOff=!motionOff;setMotion();try{localStorage.setItem('jolin-motion',motionOff?'off':'on')}catch{}});setMotion();
const mobileButton=document.querySelector('.mobile-nav'),nav=document.querySelector('.nav nav');nav.id='main-nav';
mobileButton.addEventListener('click',()=>{const open=mobileButton.getAttribute('aria-expanded')!=='true';mobileButton.setAttribute('aria-expanded',String(open));mobileButton.setAttribute('aria-label',open?'关闭导航':'展开导航');mobileButton.textContent=open?'关闭 −':'菜单 +';nav.classList.toggle('open',open)});
nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');mobileButton.setAttribute('aria-expanded','false');mobileButton.setAttribute('aria-label','展开导航');mobileButton.textContent='菜单 +'}});
addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.reading-progress').style.width=`${max>0?scrollY/max*100:0}%`},{passive:true});
const buddy=document.getElementById('buddy-button'),bubble=document.getElementById('buddy-bubble');
const greetings=["Hi, I'm Jolin!",'把想法，做成可体验的产品。','先理解老师，再决定怎么做。','有意思的岗位，我们聊聊。'];let greeting=0,bounceTimer;
buddy.addEventListener('click',()=>{greeting=(greeting+1)%greetings.length;bubble.innerHTML=`${greetings[greeting]}<span aria-hidden="true">✦</span>`;buddy.classList.remove('is-happy');void buddy.offsetWidth;buddy.classList.add('is-happy');clearTimeout(bounceTimer);bounceTimer=setTimeout(()=>buddy.classList.remove('is-happy'),850)});
document.querySelector('.hero-world').addEventListener('pointermove',e=>{if(buddy.classList.contains('has-hero-video')||motionOff||matchMedia('(pointer:coarse)').matches||innerWidth<621)return;const box=e.currentTarget.getBoundingClientRect();buddy.style.transform=`translate(${(e.clientX-box.left-box.width/2)*.018}px,${(e.clientY-box.top-box.height/2)*.012}px)`});
document.querySelector('.hero-world').addEventListener('pointerleave',()=>buddy.style.removeProperty('transform'));
function keyboardTabs(selector,key,render){const tabs=[...document.querySelectorAll(selector)];tabs.forEach((b,i)=>{b.addEventListener('click',()=>render(b.dataset[key]));b.addEventListener('keydown',e=>{let next;if(['ArrowRight','ArrowDown'].includes(e.key))next=(i+1)%tabs.length;if(['ArrowLeft','ArrowUp'].includes(e.key))next=(i-1+tabs.length)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next===undefined)return;e.preventDefault();tabs[next].focus();render(tabs[next].dataset[key])})})}
const toolsData={
query:{label:'01 / 用户需求分析',title:'先听懂老师，<br>再决定做什么。',text:'把用户 Query 按生成前需求、生成后修改与使用咨询拆开，并回到原始问题抽查。让优先级有依据。',logic:'21,314 条真实需求消息中，18,128 条属于生成后修改。进一步区分教学创作、体验摩擦与生成失败。',case:'query',link:'展开需求洞察',asset:'query',alt:'用户需求分析看板的汇总统计与需求分类',caption:'真实自建工具 / 汇总截图'},
prototype:{label:'02 / 可交互产品原型',title:'把方案，<br>放进真实的操作。',text:'围绕教师创建、修改、发布与复用的任务做可运行原型。通过体验暴露问题，再把确认后的流程沉淀为研发需求。',logic:'明确老师在每一步要决定什么、等待什么、失败时能做什么。',case:'agent',link:'展开产品链路',asset:'agent',alt:'互动课件 Agent 的实际可交互原型首页',caption:'真实产品原型 / 可在线体验'},
eval:{label:'03 / 质量评测工具',title:'把“好不好”，<br>变成能复查的判断。',text:'保留输入、生成产物与人工评分，按教学任务检查质量；比较不同方案时，用相同样本与口径。',logic:'固定样本的结果用于定位问题，不直接包装成全量质量。',case:'eval',link:'展开评测设计',diagram:'eval'},
radar:{label:'04 / 竞品观察工具',title:'让竞品研究，<br>成为持续的观察。',text:'将教学内容按学科、年级与类型整理，持续观察内容供给、公开使用线索和版本变化。',logic:'外部信号帮助提出假设，再回到自己的用户任务验证。',case:'radar',link:'展开研究方法',diagram:'radar'},
data:{label:'05 / 生产消费复盘',title:'从生成量，<br>看到课堂使用。',text:'把生产教师、发布资源、下发事件与学生作答分开统计。数据看板呈现结果，也暴露采用链路中的证据缺口。',logic:'先对齐统计对象与窗口，再讨论转化与改进，避免把不同粒度拼成漏斗。',case:'data',link:'展开数据复盘',asset:'data',alt:'课件生产消费复盘看板的聚合统计',caption:'真实自建工具 / 仅保留聚合统计截图'}
};
function toolArt(t){if(t.asset)return `<div class="tool-image"><div class="screen-top"><span>${t.caption}</span><span>● ● ●</span></div><img src="assets/${t.asset}.webp" alt="${t.alt}" loading="lazy"></div>`;if(t.diagram==='eval')return `<div class="tool-diagram"><span>评测流程示意 / 不含虚构评分</span><h4>同一个任务，<br>看清不同方案的表现。</h4><div class="eval-columns"><div class="eval-column"><span>01 / INPUT</span><b>固定输入</b><p>任务要求<br>素材与约束</p></div><div class="eval-column"><span>02 / OUTPUT</span><b>保留产物</b><p>生成版本<br>实际运行效果</p></div><div class="eval-column"><span>03 / REVIEW</span><b>检查与复盘</b><p>人工与 AI 分开<br>失败类型归因</p></div></div><div class="eval-footer">同口径复测 → 回到改进优先级</div></div>`;return `<div class="tool-diagram radar-diagram"><span>观察框架示意 / 非当前平台数据</span><h4>从功能清单，<br>走向场景与变化。</h4><div class="radar-map"><div><strong>内容供给</strong><p>学科 · 年级 · 教学内容</p></div><div><strong>使用线索</strong><p>公开互动 · 值得验证的假设</p></div><div><strong>持续变化</strong><p>固定观察维度 · 定期对照</p></div></div></div>`}
function renderTool(id){const t=toolsData[id];if(!t)return;document.querySelectorAll('[data-tool]').forEach(b=>{const on=b.dataset.tool===id;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1});const p=document.getElementById('tool-panel');p.setAttribute('aria-labelledby',`tool-tab-${id}`);p.innerHTML=`${toolArt(t)}<div class="tool-copy"><span>${t.label}</span><h3>${t.title}</h3><p>${t.text}</p><div class="tool-logic"><b>它支持什么判断？</b>${t.logic}</div><a class="text-link" href="case.html?id=${t.case}" target="_blank" rel="noopener">${t.link}<span>↗</span></a></div>`}
keyboardTabs('[data-tool]','tool',renderTool);renderTool('query');
// Contact actions remain local until the visitor deliberately opens their mail or phone app.
let toastTimer;
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-copy]');if(!button)return;
 const value=button.dataset.copy,label=button.dataset.label,original=button.textContent;
 try{
  await navigator.clipboard.writeText(value);button.textContent='已复制 ✓';
  const toast=document.getElementById('copy-status');toast.textContent=label+'已复制';toast.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('visible'),2400);setTimeout(()=>button.textContent=original,2400);
 }catch{
  document.querySelector('.manual-copy')?.remove();
  const panel=document.createElement('div');panel.className='copy-toast visible copy-fallback manual-copy';panel.setAttribute('role','status');
  const text=document.createElement('div');text.textContent='浏览器未允许复制，请选中下方内容手动复制。';
  const input=document.createElement('input');input.value=value;input.readOnly=true;input.setAttribute('aria-label',label);
  const close=document.createElement('button');close.textContent='知道了';close.addEventListener('click',()=>{panel.remove();button.focus()});panel.append(text,input,close);(document.querySelector('dialog[open]')||document.body).append(panel);input.focus();input.select();
 }
});
const sections=[...document.querySelectorAll('main section[id]')];
const sectionObserver=new IntersectionObserver(entries=>{entries.filter(e=>e.isIntersecting).forEach(e=>{document.querySelectorAll('.nav nav a').forEach(a=>{if(a.hash==='#'+e.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})})},{rootMargin:'-15% 0px -65% 0px'});
sections.forEach(s=>sectionObserver.observe(s));

// Video chapters are deliberate user actions; no automatic audio playback.
const productVideo=document.getElementById('product-video');
document.querySelectorAll('[data-video-time]').forEach(button=>button.addEventListener('click',async()=>{
 const time=Number(button.dataset.videoTime);
 try{if(productVideo.readyState===0){productVideo.load();await new Promise((resolve,reject)=>{productVideo.addEventListener('loadedmetadata',resolve,{once:true});productVideo.addEventListener('error',reject,{once:true});});}productVideo.currentTime=time;await productVideo.play();}catch{productVideo.controls=true;productVideo.focus();}
}));
document.querySelectorAll('video:not(#hero-video)').forEach(video=>video.addEventListener('play',()=>document.querySelectorAll('video:not(#hero-video)').forEach(other=>{if(other!==video)other.pause()})));

// Header height is measured so browser chrome and responsive navigation don't
// change where the first-screen background ends. CSS dvh follows the viewport.
const siteHeader=document.querySelector('.site-header');
const headerResizeObserver=new ResizeObserver(entries=>{
 document.documentElement.style.setProperty('--site-header-height',entries[0].target.getBoundingClientRect().height+'px');
});
headerResizeObserver.observe(siteHeader);

matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', e=>{motionOff=e.matches;try{if(localStorage.getItem('jolin-motion')==='off')motionOff=true;}catch{}setMotion();});

// Preserve links shared before cases became standalone pages.
if (/^#case-[a-z]+$/.test(location.hash)) location.replace('case.html?id='+location.hash.slice(6));
