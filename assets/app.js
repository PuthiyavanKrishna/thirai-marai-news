document.getElementById('today').textContent=new Intl.DateTimeFormat('ta-IN',{dateStyle:'full'}).format(new Date());
document.getElementById('year').textContent=new Date().getFullYear();
const cfg=window.THIRAI_CONFIG||{};
const y=document.getElementById('youtubeLink');y.href=cfg.youtubeChannelUrl||'https://www.youtube.com/@thiraimarainews';
const grid=document.getElementById('newsGrid');
(window.THIRAI_NEWS||[]).forEach(n=>{const card=document.createElement('article');card.className='news-card';const tag=document.createElement('span');tag.className='tag';tag.textContent=n.category;const h=document.createElement('h3');h.textContent=n.title;const p=document.createElement('p');p.textContent=n.summary;card.append(tag,h,p);grid.append(card);});
