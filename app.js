const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const toast=(m)=>{let el=document.querySelector('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.append(el)}el.textContent=m;el.style.cssText='position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:9;background:#192820;color:#fff;padding:10px 14px;font:12px DM Mono,monospace';setTimeout(()=>el.remove(),1600)};
const copy=async(t)=>{try{await navigator.clipboard.writeText(t);toast('已复制，可直接交给 AI')}catch{toast('复制失败，请手动选择文本')}};
$$('.prompt button').forEach(b=>b.onclick=()=>copy(b.closest('.prompt').querySelector('pre').innerText));
$$('[data-copy-section]').forEach(b=>b.onclick=()=>copy(document.querySelector(b.dataset.copySection).innerText));
const pageCopy=document.querySelector('[data-copy-page]');if(pageCopy)pageCopy.onclick=()=>copy(document.querySelector('main').innerText);
const boxes=$$('.step input'), key='cross-border-ai-playbook-progress';
const update=()=>{const done=boxes.filter(x=>x.checked).length;document.querySelector('[data-progress]').textContent=`${done} / ${boxes.length} 已完成`;document.querySelector('.progress i').style.width=`${done/boxes.length*100}%`;boxes.forEach(x=>x.closest('.step').style.borderColor=x.checked?'#8eaf70':'')};
const saved=JSON.parse(localStorage.getItem(key)||'[]');boxes.forEach((b,i)=>{b.checked=saved.includes(i);b.onchange=()=>{localStorage.setItem(key,JSON.stringify(boxes.flatMap((x,n)=>x.checked?[n]:[])));update()}});update();
document.querySelector('[data-reset]').onclick=()=>{localStorage.removeItem(key);boxes.forEach(x=>x.checked=false);update();toast('进度已重置')};
const rail=document.querySelector('.rail');document.querySelector('.menu').onclick=()=>rail.classList.toggle('open');
const links=$$('.rail nav a');addEventListener('scroll',()=>{let last=links[0];links.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<140)last=a});links.forEach(a=>a.classList.toggle('active',a===last))},{passive:true});
const applyCaseFilter=type=>{$$('[data-filter]').forEach(button=>button.classList.toggle('chosen',button.dataset.filter===type));$$('.case').forEach(card=>card.classList.toggle('hidden',type!=='all'&&card.dataset.type!==type))};
$$('[data-filter]').forEach(button=>button.onclick=()=>applyCaseFilter(button.dataset.filter));
$$('[data-open-filter]').forEach(link=>link.addEventListener('click',()=>applyCaseFilter(link.dataset.openFilter)));
const profitInputs=$$('[data-profit]'),profitResult=document.querySelector('[data-profit-result]'),profitMargin=document.querySelector('[data-profit-margin]');
const updateProfit=()=>{if(!profitInputs.length)return;const val=name=>Number(document.querySelector(`[data-profit="${name}"]`).value)||0;const price=val('price'),fee=price*val('fee')/100,contribution=price-val('landed')-fee-val('fulfillment')-val('cac')-val('returns'),margin=price?contribution/price*100:0;profitResult.textContent=contribution.toFixed(2);profitMargin.textContent=`贡献率 ${margin.toFixed(1)}% · 已扣平台费 ${fee.toFixed(2)}`};
profitInputs.forEach(input=>input.addEventListener('input',updateProfit));updateProfit();

// 主页只承担概览；教程与案例通过地址哈希切换为独立内容视图。
const tutorialHashes=new Set(['#tutorials','#brief','#selection-kit','#step-1','#step-2','#step-3','#step-4','#step-5','#step-6']);
const getPage=hash=>hash==='#cases'?'cases':tutorialHashes.has(hash)?'tutorials':'home';
const applyPage=()=>{const page=getPage(location.hash);document.body.dataset.page=page;$$('.home-nav a').forEach(link=>link.classList.toggle('active-tab',getPage(link.hash)===page))};
addEventListener('hashchange',applyPage);applyPage();
$$('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{document.body.dataset.page=getPage(link.hash)}));
