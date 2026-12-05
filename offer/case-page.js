'use strict';
const key = new URLSearchParams(location.search).get('id') || 'agent';
const caseArticle = document.getElementById('case-article');
if (!Object.prototype.hasOwnProperty.call(cases, key)) {
  document.title = '未找到案例｜陈佳玲';
  caseArticle.innerHTML = '<h1>没有找到这个案例</h1><p>可以回到作品集，继续查看项目与工作经历。</p><a class="button primary" href="index.html#work">返回作品集 ↗</a>';
} else {
  const item = cases[key];
  document.title = item.title + '｜陈佳玲';
  caseArticle.innerHTML = caseMarkup(item).replace('<h2 class="dialog-title"', '<h1 class="dialog-title"').replace('</h2>', '</h1>');
  const sections = [...caseArticle.querySelectorAll('.case-section')];
  const toc = document.getElementById('case-toc');
  sections.forEach((section, i) => {
    section.id = 'section-' + (i + 1);
    const link = document.createElement('a');
    link.href = '#' + section.id;
    link.textContent = section.querySelector('h3').textContent;
    toc.append(link);
  });
  const contact = caseArticle.querySelector('.case-connect a');
  if (contact) { contact.href = 'index.html#contact'; contact.innerHTML = '就这个项目聊聊 <span aria-hidden="true">↗</span>'; }
}
