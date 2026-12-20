const accountData=[
{initial:'XB',name:'xBuyer',handle:'xbuyer',type:'Marca personal',image:'./portfolio-xbuyer.jpg',source:'https://x.com/1996Javi',credit:'Foto de perfil pública de X'},
{initial:'SB',name:'Santi Baungartner',handle:'santibaungartner',type:'Marca personal',image:'./recommendation-santiago.jpg',source:'https://www.linkedin.com/in/rociososasipos',credit:'Foto de perfil de LinkedIn'},
{initial:'MV',name:'Marcos Villanueva',handle:'__marcosvillanueva',type:'Marca personal',image:'./portfolio-marcos.jpg',source:'https://www.instagram.com/__marcosvillanueva/',credit:'Foto de perfil de Instagram'},
{initial:'CD',name:'Centro Deportivo UADE',handle:'centrodeportivouade',type:'Marca',image:'./portfolio-uade-deportes.jpg',source:'https://www.instagram.com/p/DZBEb24j2Bn/',credit:'Logo de perfil de Instagram',logo:true},
{initial:'LP',name:'Liga Pro Argentina',handle:'ligaproarg',type:'Marca',image:'https://play-lh.googleusercontent.com/vpTWWybpcAqRcAYVbnZ4c5FkEGluhO7THau_7HTEFZJCvP3t8dNdl58O2hpCCKhNy-2UojsaygizA7YGoob7=w240-h480',source:'https://play.google.com/store/apps/details?hl=es&id=com.ibaires.laprevia',credit:'Ícono de la aplicación oficial',logo:true},
{initial:'PB',name:'Petbox Uruguay',handle:'petbox.uy',type:'Marca',image:'./portfolio-petbox.jpg',source:'https://www.instagram.com/p/C7XF0_QAtx1/',credit:'Foto de perfil de Instagram',logo:true},
{initial:'SJ',name:'Soy Jagger',handle:'soyjagger5',type:'Cuenta de Instagram',image:'./portfolio-jagger.jpg',source:'https://www.instagram.com/reel/Dd4I5GbhLfO/',credit:'Foto de perfil de Instagram'},
{initial:'JF',name:'Javier Ferrer',handle:'javierferrer.ok',type:'Marca personal',image:'https://www.adnempresario.com/img/notas/img_t-4780.jpg',source:'https://www.adnempresario.com/noticias/1-noticias/6-empresas/4543-javier-ferrer-las-claves-para-invertir-crear-tu-propio-negocio-y-transformar-tu-vida/',credit:'Retrato público'},
{initial:'RS',name:'Rossana Storani',handle:'rossana_storani',type:'Marca personal',image:'https://static.wixstatic.com/media/404f7f_635b587d10844055b17f70cf1754161b~mv2.jpg/v1/crop/x_0,y_311,w_4016,h_5394/fill/w_341,h_458,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/valenconluz-54.jpg',source:'https://rossanastorani.wixsite.com/rscoaching',credit:'Imagen de su web oficial',position:'58% 25%'}];
const projectData=[
 {title:'Comportamiento del consumidor — Havanna',cover:'Havanna',label:'Comportamiento de compra y consumo',subject:'Comportamiento de Compra y Consumo',category:'estrategia',confirmed:true,image:'./havanna-comportamiento.jpg',desc:'Como entrega final de la materia, seleccionamos la marca Havanna para analizar el comportamiento de compra y consumo, comprender las decisiones de los consumidores y relacionarlas con la marca.',url:'https://canva.link/7y6wcicn2r6tirw',embed:'https://www.canva.com/design/DAHMLS63Em8/fw88P_YmcbxmUoef4QwLpQ/view?embed',color:'#e8bcca'},
 {title:'Alfajores Tricampeones — Havanna',cover:'Tricampeones',label:'Publicidad y Promoción',subject:'Publicidad y Promoción',category:'estrategia',confirmed:true,image:'./havanna-tricampeones.jpg',desc:'Para la materia de Publicidad y Promoción, desarrollamos desde cero una campaña para Havanna. Creamos un nuevo concepto de producto, Alfajores Tricampeones, con una propuesta publicitaria diseñada para comunicarlo. Es un proyecto académico conceptual.',url:'https://canva.link/n5kvrkmq79ok3q5',embed:'https://www.canva.com/design/DAHNClceP6I/EMC6b_A3rGZVHIYSFGmNpQ/view?embed',color:'#c9c6d1'},
{title:'Investigación de mercados — 47 Street',cover:'47 Street',label:'Investigación de Mercados',subject:'Investigación de Mercados',category:'estrategia',confirmed:true,image:'./47street-cover.jpg',desc:'Trabajo final de la materia Investigación de Mercados. Seleccionamos 47 Street como marca de estudio para aplicar herramientas de investigación y explorar su mercado y consumidores.',url:'https://canva.link/l5zsmdrj6f4lak4',embed:'https://www.canva.com/design/DAHM3qG94MI/oftBzCwz5UA398fu52sP6A/view?embed',color:'#e2cdd7'}];
const featuredPosts=[
{title:'UADE Deportes — Tim Payne',label:'Centro Deportivo UADE',id:'uade-deportes',image:'./uade-tim-payne.jpg',desc:'Objetivo: sumarnos a la tendencia del momento en torno al Mundial 2026 para lograr un mayor alcance y aumentar las interacciones de la comunidad de UADE Deportes.',url:'https://canva.link/veaom8swi3h6qnm',embed:'https://www.canva.com/design/DAHLq3TSgTs/OHn-XH_ELKjCvK9CPAwM9A/view?embed'},
{title:'Lo Que Dure un Habano',label:'Podcast de Javier Ferrer',id:'habano',image:'./habano-cover.jpg',desc:'Objetivo: promocionar los nuevos episodios del podcast, despertar el interés de la audiencia e incentivar la escucha.',url:'https://canva.link/sbxsveg1mxv6gh3',embed:'https://www.canva.com/design/DAGgg9xZl6M/A3lYeDRSGeem3wB1SiNcew/view?embed'}];
const courses=[
['LVMH','Creación y Branding, Retail y Experiencia del Cliente','Diciembre de 2024','logo-lvmh.jpg'],
['BetaHub AI','Diseño UX/UI','Noviembre de 2024','logo-beta.svg'],
['Gobierno de la Ciudad de Buenos Aires','Desarrollo con Python - Federal','Diciembre de 2023','logo-ba.png'],
['GrowthCeo180','Appointment setter certificado','Noviembre de 2023',''],
['Gobierno de la Ciudad de Buenos Aires','Ciclo de Mentoreo de Mujeres Digitales','Noviembre de 2023','logo-ba.png'],
['INCIBE','Protege tu empresa','','logo-incibe.webp'],
['Universidad de Alicante','Desarrollo web parte 2','','logo-alicante.png'],
['Universidad Complutense de Madrid','Desarrollo de apps móviles','','logo-complutense.png'],
['Google','Digitaliza tu negocio con Google My Business y YouTube','','logo-google.svg'],
['Instituto de Economía Internacional','Introducción al Desarrollo Web','','logo-iei.jpg']
];
const posts=[
{id:'rossana-cordoba-ny',title:'From Córdoba to New York',org:'Rossana Storani',handle:'rossana_storani',logo:'portfolio-rossana.jpg',image:'rossana-cordoba-ny.jpg',desc:'Objetivo: conectar con la audiencia a través del storytelling de su trayectoria personal y profesional, reforzando su marca personal.',url:'https://canva.link/kpfyec7c4dgcq38',embed:'https://www.canva.com/design/DAGhnHz3jXo/_6AgFw2fnYFyberRHxq7fQ/view?embed'},
{id:'C7XF0_QAtx1',title:'5 beneficios de pasear a tu perro',org:'Petbox Uruguay',handle:'petbox.uy',logo:'portfolio-petbox.jpg',image:'portfolio-post-1.jpg',desc:'Objetivo: educar a la comunidad sobre el bienestar canino mediante contenido informativo y visual.'},
{id:'C3EIQEkpvBp',title:'5 errores al educar un cachorro',org:'Petbox Uruguay',handle:'petbox.uy',logo:'portfolio-petbox.jpg',image:'portfolio-post-2.jpg',desc:'Objetivo: brindar consejos prácticos y generar contenido de valor para quienes educan a sus mascotas.'},
{id:'DZBEb24j2Bn',title:'Tu mejor versión empieza acá',org:'Centro Deportivo UADE',handle:'centrodeportivouade',logo:'portfolio-uade-deportes.jpg',image:'portfolio-post-3.webp',desc:'Objetivo: comunicar la propuesta de la sala de musculación e invitar a la comunidad universitaria a entrenar.'},
{id:'DGmItKlSewq',title:'The Price of Success',org:'Rossana Storani',handle:'rossana_storani',logo:'portfolio-rossana.jpg',image:'portfolio-post-4.jpg',desc:'Objetivo: transmitir una reflexión sobre el éxito y motivar la conversación con su comunidad.'}
];
const reels=[
{id:'Dd4I5GbhLfO',title:'Cómo creen que soy vs. cómo realmente soy',image:'portfolio-reel-1.jpg',likes:'415',views:'135.169',spectators:'115.514',spectatorsCampaign:true,interactions:'460',activity:'5',comments:'4',sends:'20',reposts:'13',saves:'8',watch:'3 h 36 min 49 s',date:'29 de septiembre',duration:'0:12',desc:'Contraste entre la percepción de los pitbulls y su personalidad cotidiana.'},
{id:'DekBV0ah-5T',title:'Lo que callamos los pitbulls',image:'portfolio-reel-2.jpg',likes:'2 mil',views:'93.998',spectators:'79.445',interactions:'2.339',activity:'20',comments:'9',sends:'200',reposts:'73',saves:'76',watch:'13 h 0 min 58 s',date:'16 de octubre',duration:'0:16',desc:'Contenido de identificación y empatía con la comunidad de amantes de los perros.'}
];
const $=s=>document.querySelector(s);
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let paused=motionPreference.matches;
try{const choice=localStorage.getItem('rocio-motion-v1');if(choice==='on'||choice==='off')paused=choice==='off'}catch{}
document.body.classList.toggle('motion-paused',paused);
document.documentElement.classList.toggle('motion-enabled',!paused);

const create=(tag,cls,txt)=>{const el=document.createElement(tag); if(cls)el.className=cls;if(txt)el.textContent=txt;return el};
function external(el,url){el.href=url;el.target='_blank';el.rel='noopener noreferrer'}
for(const item of accountData){
 const {initial,name,handle,type,source,credit}=item;
 const profile='https://www.instagram.com/'+handle+'/';
 const card=create('article','account-card');card.dataset.handle=handle;card.id='cuenta-'+handle.replaceAll('.','-');
 const flip=create('div','account-flip');
 const inner=create('div','account-inner');
 const front=create('button','account-face account-front');front.type='button';front.setAttribute('aria-label','Girar la carta de '+name);front.setAttribute('aria-expanded','false');
 const visual=create('div','account-visual');const fallback=create('div','account-fallback');fallback.append(create('span','account-initial',initial),create('span','account-pending','Foto de perfil pendiente'));visual.append(fallback);
 if(item.image){const img=create('img','account-photo'+(item.logo?' logo-photo':''));img.alt='Imagen pública de '+name;img.loading='lazy';img.referrerPolicy='no-referrer';if(item.position)img.style.objectPosition=item.position;
 img.addEventListener('load',()=>{visual.classList.add('has-photo');card.classList.add('has-image')});
 img.addEventListener('error',()=>{img.remove();photoNote.textContent='Foto de perfil pendiente';if(photoSource)photoSource.hidden=true});img.src=item.image;visual.append(img)}
 const glow=create('div','card-flash');visual.append(glow);front.append(visual);
 const tag=create('span','account-type',type);front.append(tag);
 const action=create('span','account-rotate','⟳');action.setAttribute('aria-hidden','true');front.append(action);
 const back=create('div','account-face account-back');back.inert=true;
 const mark=create('span','account-backmark','✳');
 const backTitle=create('h3','',name);const backHandle=create('p','account-backhandle','@'+handle);
 const visit=create('a','account-visit','Ver Instagram');external(visit,profile);
 const reset=create('button','account-reset','⟳ Volver a la foto');reset.type='button';
 const photoNote=create('span','photo-note',item.image?credit:'Foto de perfil pendiente');
 let photoSource=null;if(source){photoSource=create('a','photo-source','Fuente de la imagen');external(photoSource,source)}
 back.append(mark,backTitle,backHandle,visit,reset,photoNote);if(photoSource)back.append(photoSource);
 const caption=create('div','account-caption');const title=create('h3','',name);const link=create('a','account-handle','@'+handle);external(link,profile);caption.append(title,link);
 const toggle=(flipped,focus)=>{flip.classList.toggle('flipped',flipped);front.inert=flipped;back.inert=!flipped;front.setAttribute('aria-expanded',String(flipped));if(focus)(flipped?reset:front).focus({preventScroll:true});};
 front.addEventListener('click',e=>toggle(true,e.detail===0));reset.addEventListener('click',e=>toggle(false,e.detail===0));card.addEventListener('keydown',e=>{if(e.key==='Escape'&&flip.classList.contains('flipped')){toggle(false,true)}});
 inner.append(front,back);flip.append(inner);card.append(flip,caption);$('#account-grid').append(card);
}
// Vertically inclined, perspective-projected circular carousel.
const orbitRoot=$('#account-carousel'),orbitStage=$('#account-orbit-stage'),orbitTrack=$('#account-grid');
const orbitCards=[...orbitTrack.children],orbitN=orbitCards.length,orbitDots=$('#orbit-dots');
let orbitPosition=0,orbitTarget=0,orbitSelected=0,orbitFrame=0,orbitHover=false,orbitVisible=false,orbitPaused=false,orbitDrag=null,orbitBlockClick=false,orbitSuspend=0;
const orbitMod=n=>((n%orbitN)+orbitN)%orbitN;
const orbitClamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const orbitManual=()=>{orbitSuspend=performance.now()+7200};
function orbitRender(position){
  const rect=orbitStage.getBoundingClientRect(),w=rect.width,h=rect.height;
  const rx=Math.min(w*.365,390),ry=Math.min(h*.185,112),tilt=Math.min(w*.028,34);
  orbitCards.forEach((card,i)=>{
    const a=(i-position)*Math.PI*2/orbitN,front=Math.cos(a),side=Math.sin(a),depth=(front+1)/2;
    const x=side*rx,y=-(1-front)*ry+side*tilt,z=front*82;
    const scale=.52+depth*.48,opacity=.67+Math.min(1,depth/.70)*.33;
    card.style.transform='translate(-50%,-50%) translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,'+z.toFixed(2)+'px) rotateY('+(-side*16).toFixed(2)+'deg) rotateX('+((1-front)*-7).toFixed(2)+'deg) scale('+scale.toFixed(3)+')';
    card.style.zIndex=String(Math.round(depth*1000)+2);card.style.opacity=String(opacity);
  });
}
function orbitUpdateSelection(){
  orbitSelected=orbitMod(Math.round(orbitTarget));
  orbitCards.forEach((card,i)=>{
    const isCurrent=i===orbitSelected;
    if(!isCurrent&&card.contains(document.activeElement))orbitStage.focus({preventScroll:true});
    card.classList.toggle('orbit-active',isCurrent);
    card.setAttribute('aria-hidden',String(!isCurrent));
    card.querySelectorAll('button,a').forEach(el=>{el.tabIndex=isCurrent?0:-1});
    if(!isCurrent){
      const fl=card.querySelector('.account-flip');
      if(fl.classList.contains('flipped')){fl.classList.remove('flipped');const f=card.querySelector('.account-front');f.inert=false;f.setAttribute('aria-expanded','false');card.querySelector('.account-back').inert=true}
    }
  });
  $('#orbit-count').textContent=(orbitSelected+1)+' / '+orbitN;
  [...orbitDots.children].forEach((d,i)=>{d.classList.toggle('selected',i===orbitSelected);d.setAttribute('aria-current',i===orbitSelected?'true':'false')});
}
function orbitMove(target,manual=true){
  if(manual)orbitManual();
  cancelAnimationFrame(orbitFrame);
  orbitTarget=target;
  orbitUpdateSelection();
  const start=orbitPosition,delta=target-start,instant=paused;
  if(instant||Math.abs(delta)<.003){orbitPosition=target;orbitRender(orbitPosition);return}
  const begin=performance.now(),duration=Math.min(1300,680+Math.abs(delta)*130);
  const tick=now=>{
    const progress=orbitClamp((now-begin)/duration,0,1),ease=progress<.5?4*progress*progress*progress:1-Math.pow(-2*progress+2,3)/2;
    orbitPosition=start+delta*ease;orbitRender(orbitPosition);
    if(progress<1&&!paused)orbitFrame=requestAnimationFrame(tick);else{orbitPosition=target;orbitRender(orbitPosition)}
  };
  orbitFrame=requestAnimationFrame(tick);
}
function orbitGo(i){let distance=orbitMod(i-orbitSelected);if(distance>orbitN/2)distance-=orbitN;orbitMove(Math.round(orbitTarget)+distance)}
orbitCards.forEach((card,i)=>{
  card.setAttribute('aria-roledescription','carta');card.setAttribute('aria-label',accountData[i].name+' — '+(i+1)+' de '+orbitN);
  const dot=create('button','orbit-dot');dot.type='button';dot.setAttribute('aria-label','Mostrar '+accountData[i].name);dot.addEventListener('click',()=>orbitGo(i));orbitDots.append(dot)
});
$('#orbit-prev').addEventListener('click',()=>orbitMove(Math.round(orbitTarget)-1));
$('#orbit-next').addEventListener('click',()=>orbitMove(Math.round(orbitTarget)+1));
orbitStage.addEventListener('keydown',e=>{
  if(['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(e.key)){
    e.preventDefault();orbitStage.focus({preventScroll:true});
    if(e.key==='Home')orbitGo(0);else if(e.key==='End')orbitGo(orbitN-1);else orbitMove(Math.round(orbitTarget)+(['ArrowRight','ArrowDown'].includes(e.key)?1:-1));
  }
});
orbitStage.addEventListener('click',e=>{
  if(orbitBlockClick){e.preventDefault();e.stopPropagation();orbitBlockClick=false;return}
  const card=e.target.closest('.account-card');
  if(card){const i=orbitCards.indexOf(card);if(i!==orbitSelected){e.preventDefault();e.stopPropagation();orbitGo(i)}else orbitManual()}
},true);
orbitStage.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.target.closest('a,.account-reset,.account-visit,.photo-source'))return;
  orbitDrag={id:e.pointerId,x:e.clientX,y:e.clientY,start:orbitPosition,dragging:false};
  orbitManual();
});
orbitStage.addEventListener('pointermove',e=>{
  if(!orbitDrag||e.pointerId!==orbitDrag.id)return;
  const dx=e.clientX-orbitDrag.x,dy=e.clientY-orbitDrag.y,dominant=Math.abs(dy)>Math.abs(dx)?dy:dx;
  if(!orbitDrag.dragging&&Math.max(Math.abs(dx),Math.abs(dy))>11){
    orbitDrag.dragging=true;cancelAnimationFrame(orbitFrame);orbitDrag.start=orbitPosition;
    orbitStage.setPointerCapture(e.pointerId);orbitStage.classList.add('dragging');
  }
  if(orbitDrag.dragging){
    e.preventDefault();orbitPosition=orbitDrag.start-dominant/122;orbitRender(orbitPosition);
  }
});
function orbitEndDrag(e){
  if(!orbitDrag||e.pointerId!==orbitDrag.id)return;
  const d=orbitDrag;orbitDrag=null;
  orbitStage.classList.remove('dragging');
  if(d.dragging){orbitBlockClick=true;setTimeout(()=>{orbitBlockClick=false},350);
    let target=Math.round(orbitPosition);
    if(target===Math.round(d.start))target=Math.round(d.start)+(orbitPosition>d.start?1:-1);
    orbitMove(target);
  }
}
orbitStage.addEventListener('pointerup',orbitEndDrag);orbitStage.addEventListener('pointercancel',orbitEndDrag);
orbitRoot.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')orbitHover=true});
orbitRoot.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')orbitHover=false});
const orbitAutoplay=$('#orbit-autoplay');
function orbitPlayState(){orbitAutoplay.setAttribute('aria-pressed',String(orbitPaused));orbitAutoplay.firstElementChild.textContent=orbitPaused?'▶':'Ⅱ';orbitAutoplay.lastElementChild.textContent=orbitPaused?'Activar giro':'Pausar giro'}
orbitAutoplay.addEventListener('click',()=>{orbitPaused=!orbitPaused;orbitPlayState();orbitSuspend=0});
new IntersectionObserver(entries=>{orbitVisible=entries[0].isIntersecting},{threshold:.14}).observe(orbitStage);
new ResizeObserver(()=>orbitRender(orbitPosition)).observe(orbitStage);
setInterval(()=>{
  if(orbitPaused||document.hidden||!orbitVisible||orbitHover||orbitDrag||document.body.classList.contains('motion-paused')||performance.now()<orbitSuspend||orbitStage.contains(document.activeElement)||orbitCards[orbitSelected].querySelector('.account-flip').classList.contains('flipped'))return;
  orbitMove(Math.round(orbitTarget)+1,false);
},4400);
orbitUpdateSelection();orbitRender(orbitPosition);orbitPlayState();

function showDetail({title,label,desc,url,embed}){const d=$('#detail');$('#modal-title').textContent=title;$('#modal-label').textContent=label;$('#modal-desc').textContent=desc;external($('#modal-link'),url);const media=$('#modal-media');media.replaceChildren();if(embed){const f=create('iframe');f.src=embed;f.title=title;f.loading='lazy';f.setAttribute('allowfullscreen','');media.append(f);const note=create('p','external-note','Si la vista previa solicita iniciar sesión o no está disponible, abrí el contenido original.');media.append(note)}else{media.append(create('p','external-note','Consultá la presentación directamente en Canva.'))}d.showModal()}
$('#close').addEventListener('click',()=>$('#detail').close());
$('#detail').addEventListener('click',e=>{if(e.target===$('#detail'))$('#detail').close()});
$('#detail').addEventListener('close',()=>$('#modal-media').replaceChildren());
projectData.forEach((p,index)=>{
 const card=create('article','project-card featured-project academic-card');
 card.id='proyecto-'+(index+1);
 const cover=create('div','cover original-cover');
 cover.style.setProperty('--cover',p.color);
 const img=create('img','project-cover-img');img.src=p.image;img.alt='Portada original de '+p.title;img.loading='lazy';cover.append(img);
 const body=create('div','project-body');body.append(create('div','project-subject',p.subject),create('h3','',p.title),create('div','objective-label','Objetivo del proyecto'),create('p','',p.desc));
 const b=create('button','outline','Ver presentación completa');b.addEventListener('click',()=>showDetail(p));body.append(b);card.append(cover,body);$('#project-grid').append(card);
 const dot=create('button','academic-dot');dot.type='button';dot.setAttribute('aria-label','Ir a '+p.title);dot.setAttribute('aria-current',String(index===0));dot.addEventListener('click',()=>academicSlide(index));$('#academic-dots').append(dot);
});
let academicIndex=0;const academicTrack=$('#project-grid');
function academicSync(index){academicIndex=index;$('#academic-count').textContent=(index+1)+' / '+projectData.length;document.querySelectorAll('.academic-dot').forEach((dot,i)=>dot.setAttribute('aria-current',String(i===index)))}
function academicSlide(n){const index=(n+projectData.length)%projectData.length;const card=academicTrack.children[index];academicSync(index);academicTrack.scrollTo({left:card.offsetLeft,behavior:paused?'auto':'smooth'})}
$('#academic-prev').addEventListener('click',()=>academicSlide(academicIndex-1));$('#academic-next').addEventListener('click',()=>academicSlide(academicIndex+1));academicTrack.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();academicSlide(academicIndex+(e.key==='ArrowRight'?1:-1))}});let academicTimer;academicTrack.addEventListener('scroll',()=>{clearTimeout(academicTimer);academicTimer=setTimeout(()=>{const left=academicTrack.scrollLeft;let nearest=0;[...academicTrack.children].forEach((card,i)=>{if(Math.abs(card.offsetLeft-left)<Math.abs(academicTrack.children[nearest].offsetLeft-left))nearest=i});academicSync(nearest)},100)});
courses.forEach(([org,title,date,logo],i)=>{const item=create('article','course-card motion-card');item.style.setProperty('--i',i);const orb=create('div','course-orb');if(logo){const img=create('img');img.src='./'+logo;img.alt='Logo de '+org;img.loading='lazy';orb.append(img)}else{orb.append(create('span','course-wordmark',org))}item.append(orb,create('p','course-org',org),create('h4','',title));if(date)item.append(create('p','course-date',date));$('#course-grid').append(item)});
featuredPosts.forEach(p=>{const card=create('article','featured-post');card.id=p.id;const visual=create('div','featured-post-image');const img=create('img','');img.src=p.image;img.alt='Portada original de '+p.title;img.loading='lazy';visual.append(img);const body=create('div','featured-post-body');body.append(create('p','project-subject',p.label),create('h3','',p.title),create('p','',p.desc));const button=create('button','outline','Ver diseño completo');button.addEventListener('click',()=>showDetail(p));body.append(button);card.append(visual,body);$('#featured-post-grid').append(card)});
posts.forEach(p=>{const c=create('article','post motion-card');const v=create('div','post-visual');const img=create('img','post-cover');img.src='./'+p.image;img.alt='Portada original: '+p.title;img.loading='lazy';v.append(img);const body=create('div','post-body');const account=create('a','post-owner');external(account,'https://www.instagram.com/'+p.handle+'/');const logo=create('img');logo.src='./'+p.logo;logo.alt='';logo.loading='lazy';account.append(logo,create('span','',p.org));body.append(account,create('h3','',p.title),create('p','',p.desc));const b=create('button','outline',p.url?'Ver carrusel completo':'Ver publicación');b.addEventListener('click',()=>showDetail({title:p.title,label:p.org,desc:p.desc,url:p.url||'https://www.instagram.com/p/'+p.id+'/',embed:p.embed||'https://www.instagram.com/p/'+p.id+'/embed/'}));body.append(b);c.append(v,body);$('#post-grid').append(c)});
reels.forEach((p,i)=>{const c=create('article','reel reel-case');const visual=create('div','reel-cover');const img=create('img');img.src='./'+p.image;img.alt='Portada original de '+p.title;img.loading='lazy';visual.append(img);const play=create('button','play','▶');play.setAttribute('aria-label','Reproducir '+p.title);play.addEventListener('click',()=>showDetail({title:p.title,label:'Soy Jagger · Reel con anuncios',desc:p.desc,url:'https://www.instagram.com/reel/'+p.id+'/',embed:'https://www.instagram.com/reel/'+p.id+'/embed/'}));visual.append(play);const info=create('div','reel-info');const source=create('a','reel-owner');external(source,'https://www.instagram.com/soyjagger5/');const avatar=create('img');avatar.alt='';avatar.src='./portfolio-jagger.jpg';source.append(avatar,create('span','','@soyjagger5'));info.append(source,create('h3','',p.title),create('p','reel-purpose',p.desc),create('h4','stats-heading','Resultados del reel'));const date=create('p','reel-date',p.date+' · Duración '+p.duration);info.insertBefore(date,info.querySelector('.stats-heading'));const stats=create('div','reel-stats');const primary=[[p.views,'Visualizaciones'],[p.interactions,'Interacciones'],[p.spectators,p.spectatorsCampaign?'Espectadores · campaña':'Espectadores']];primary.forEach(([num,label])=>{const stat=create('div','reel-stat');stat.append(create('strong','',num===null?'—':num),create('span','',label));if(num===null)stat.append(create('small','','No visible en captura'));stats.append(stat)});const details=create('div','reel-details');[[p.likes,'Me gusta'],[p.comments,'Comentarios'],[p.sends,'Envíos'],[p.reposts,'Republicaciones'],[p.saves,'Guardados'],[p.activity,'Actividad del perfil'],[p.watch,'Tiempo de reproducción']].forEach(([num,label],idx)=>{const cell=create('div','reel-detail'+(idx===6?' watch-time':''));cell.append(create('strong','',num),create('span','',label));details.append(cell)});info.append(stats,details,create('p','stats-source',p.spectatorsCampaign?'Fuente: Instagram Insights y dato de espectadores aportado por Rocio para la campaña. Incluye datos de anuncios de Instagram o Facebook.':'Fuente: Instagram Insights · Capturas de estadísticas. Incluye datos de anuncios de Instagram o Facebook.'));const link=create('a','pill dark','Ver reel en Instagram');external(link,'https://www.instagram.com/reel/'+p.id+'/');info.append(link);c.append(visual,info);$('#reel-track').append(c)});
let active=0;const reelTrack=$('#reel-track');
function reelSync(n){active=n;$('#counter').textContent=(n+1)+' / '+reels.length}
function slide(n){const index=(n+reels.length)%reels.length;reelSync(index);reelTrack.scrollTo({left:reelTrack.children[index].offsetLeft,behavior:paused?'auto':'smooth'})}
$('#prev').addEventListener('click',()=>slide(active-1));$('#next').addEventListener('click',()=>slide(active+1));reelTrack.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();slide(active+(e.key==='ArrowRight'?1:-1))}});let reelTimer;reelTrack.addEventListener('scroll',()=>{clearTimeout(reelTimer);reelTimer=setTimeout(()=>{let nearest=0;[...reelTrack.children].forEach((card,i)=>{if(Math.abs(card.offsetLeft-reelTrack.scrollLeft)<Math.abs(reelTrack.children[nearest].offsetLeft-reelTrack.scrollLeft))nearest=i});reelSync(nearest)},100)});
let menu=$('.menu');menu.addEventListener('click',()=>{let expanded=$('#navlinks').classList.toggle('open');menu.setAttribute('aria-expanded',String(expanded))});$('#navlinks').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('#navlinks').classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const motionButtons=[$('#motion-toggle'),$('#intro-motion-toggle')].filter(Boolean);let scrollRaf=0;
function motionState(){
 document.body.classList.toggle('motion-paused',paused);
 document.documentElement.classList.toggle('motion-enabled',!paused);
 motionButtons.forEach(btn=>{btn.setAttribute('aria-pressed',String(paused));btn.textContent=paused?'Activar animaciones':'Pausar animaciones'});
 if(paused)document.getAnimations?.().filter(a=>!('animationName' in a)&&a.playState==='running').forEach(a=>a.finish());
 updateScroll();
 document.dispatchEvent(new Event('rocio-motion-change'));
}
motionButtons.forEach(btn=>btn.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('rocio-motion-v1',paused?'off':'on')}catch{}motionState()}));
motionPreference.addEventListener?.('change',()=>{let choice=null;try{choice=localStorage.getItem('rocio-motion-v1')}catch{}if(!choice){paused=motionPreference.matches;motionState()}});
const palette=[['#inicio',[250,229,239]],['#presentacion',[250,229,239]],['#sobre-mi',[248,239,245]],['#experiencia',[239,218,231]],['#contenido',[247,223,234]],['#reels',[229,210,224]],['#portadas',[224,220,231]],['#formacion',[228,225,236]],['#recomendaciones',[247,235,241]],['#contacto',[235,203,222]]];
function updateScroll(){scrollRaf=0;const height=document.documentElement.scrollHeight-innerHeight;const y=scrollY;document.documentElement.style.setProperty('--page-progress',height>0?Math.min(100,y/height*100)+'%':'0%');const pts=palette.map(([id,col])=>[document.querySelector(id).getBoundingClientRect().top+y,col]);const pos=y+innerHeight*.40;let left=pts[0],right=pts[pts.length-1];for(let i=0;i<pts.length-1;i++){if(pos>=pts[i][0]&&pos<pts[i+1][0]){left=pts[i];right=pts[i+1];break}if(pos>=pts[pts.length-1][0])left=right=pts[pts.length-1];}
const mix=Math.max(0,Math.min(1,(pos-left[0])/(right[0]-left[0]||1)));const c=left[1].map((v,i)=>Math.round(v+(right[1][i]-v)*mix));document.body.style.setProperty('--scroll-bg','rgb('+c.join(',')+')');document.body.style.setProperty('--art-shift',paused?'0px':Math.min(y*.06,45)+'px');const intro=$('#inicio');if(intro){const progress=Math.min(1,Math.max(0,y/Math.max(1,intro.offsetHeight)));intro.style.setProperty('--intro-lift',paused?'0px':(-progress*37)+'px');intro.style.setProperty('--intro-opacity',paused?'1':String(1-progress*.35))}}
function requestScroll(){if(!scrollRaf)scrollRaf=requestAnimationFrame(updateScroll)}
addEventListener('scroll',requestScroll,{passive:true});addEventListener('resize',requestScroll,{passive:true});motionState();
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){if(!paused&&e.target.animate)e.target.animate([{opacity:.35,transform:'translateY(24px) scale(.985)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:720,easing:'cubic-bezier(.2,.7,.2,1)'});reveal.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section-head,.degree,.post,.quote,.featured-post,.course-card,.coder-feature,.covers-info,.contact-portrait,.service-case,.web-project,.graphic-project,.graphic-card').forEach(el=>reveal.observe(el));
if(matchMedia('(hover:hover) and (pointer:fine)').matches){document.querySelectorAll('.motion-card').forEach(card=>{card.addEventListener('pointermove',e=>{if(paused)return;const b=card.getBoundingClientRect();card.style.setProperty('--rx',((e.clientY-b.top)/b.height-.5)*-10+'deg');card.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*10+'deg')});card.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')})})}

// One-time typing effect; manually enabling motion near the beginning also starts it.
(()=>{
 const first=$('#intro-first'),last=$('#intro-last');
 if(!first||!last)return;
 const firstName=first.textContent,lastName=last.textContent;
 let started=false,current=0;
 const finish=()=>{first.textContent=firstName;last.textContent=lastName;first.classList.remove('typing');last.classList.remove('typing');$('#intro-title').classList.add('typed')};
 const type=()=>{
   if(paused){finish();return}
   if(current<firstName.length){current++;first.textContent=firstName.slice(0,current);setTimeout(type,90);return}
   if(current===firstName.length){first.classList.remove('typing');last.classList.add('typing');current++;setTimeout(type,175);return}
   const end=current-firstName.length;
   last.textContent=lastName.slice(0,end);current++;
   if(end<lastName.length)setTimeout(type,85);else setTimeout(finish,400);
 };
 function tryStart(){
   if(started||paused||(location.hash&&location.hash!=='#inicio')||scrollY>innerHeight*.55)return;
   started=true;first.textContent='';last.textContent='';first.classList.add('typing');setTimeout(type,150);
 }
 document.addEventListener('rocio-motion-change',tryStart);
 tryStart();
})();

// Count verified numeric results when visible, including both reel slides and service metrics.
(()=>{
 const values=[...document.querySelectorAll('.reel-summary strong,.reel-stat strong,.reel-detail strong,.setter-stat strong,.distribution-top>strong')].filter(el=>/^(?:\d{1,3}(?:\.\d{3})+|\d+)(?:%)?$/.test(el.textContent.trim()));
 const format=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
 const finalValues=new Map(values.map(el=>[el,{text:el.textContent.trim(),number:Number(el.textContent.trim().replace(/[^0-9]/g,'')),suffix:el.textContent.trim().endsWith('%')?'%':''}]));
 const visible=new Set();
 function startCount(el){
   if(paused||document.hidden||el.dataset.countState)return;
   const final=finalValues.get(el);
   const accessible=create('span','metric-accessible',final.text);
   const display=create('span','metric-animated','0'+final.suffix);display.setAttribute('aria-hidden','true');
   el.replaceChildren(accessible,display);el.dataset.countState='running';
   const start=performance.now(),duration=680;
   const frame=now=>{
     const progress=Math.min(1,(now-start)/duration),eased=1-Math.pow(1-progress,2);
     if(progress>=1||paused){display.textContent=final.text;el.dataset.countState='done';return}
     display.textContent=format(Math.floor(final.number*eased))+final.suffix;requestAnimationFrame(frame);
   };
   requestAnimationFrame(frame);
 }
 if(!('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   const el=entry.target;
   if(entry.isIntersecting){visible.add(el);startCount(el)}else visible.delete(el);
 }),{threshold:.2});
 values.forEach(el=>observer.observe(el));
 document.addEventListener('rocio-motion-change',()=>visible.forEach(startCount));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)visible.forEach(startCount)});
})();

// Swipeable recommendations: actual visible cards, automatic advancement and manual navigation.
(()=>{
 const root=$('#recommendation-carousel'),track=$('#recommendation-track'),dots=$('#recommendation-dots');
 if(!root||!track)return;
 const cards=[...track.querySelectorAll('.linkedin-quote')],n=cards.length,play=$('#recommendation-play');
 if(!n)return;
 let activeRecommendation=0,localPaused=false,hovering=false,visible=false,suspend=0,scrollWait;
 const center=card=>track.scrollLeft+card.getBoundingClientRect().left-track.getBoundingClientRect().left-(track.clientWidth-card.offsetWidth)/2;
 function update(index){
   activeRecommendation=index;
   cards.forEach((card,i)=>card.classList.toggle('recommendation-active',i===index));
   [...dots.children].forEach((dot,i)=>{dot.classList.toggle('selected',i===index);dot.setAttribute('aria-current',i===index?'true':'false')});
 }
 function go(index,manual=true){
   if(manual)suspend=performance.now()+8500;
   index=((index%n)+n)%n;
   update(index);track.scrollTo({left:center(cards[index]),behavior:paused?'auto':'smooth'});
 }
 cards.forEach((card,i)=>{
   const button=create('button','recommendation-dot');button.type='button';
   button.setAttribute('aria-label','Ver recomendación de '+card.querySelector('.person b').textContent);
   button.addEventListener('click',()=>go(i));dots.append(button);
 });
 function playState(){play.setAttribute('aria-pressed',String(localPaused));play.firstElementChild.textContent=localPaused?'▶':'Ⅱ';play.lastElementChild.textContent=localPaused?'Reproducir':'Pausar'}
 play.addEventListener('click',()=>{localPaused=!localPaused;playState();suspend=0});
 $('#recommendation-prev').addEventListener('click',()=>go(activeRecommendation-1));
 $('#recommendation-next').addEventListener('click',()=>go(activeRecommendation+1));
 track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(activeRecommendation+(e.key==='ArrowRight'?1:-1))}});
 track.addEventListener('pointerdown',()=>{suspend=performance.now()+8500});
 track.addEventListener('scroll',()=>{clearTimeout(scrollWait);scrollWait=setTimeout(()=>{let nearest=0;cards.forEach((card,i)=>{if(Math.abs(center(card)-track.scrollLeft)<Math.abs(center(cards[nearest])-track.scrollLeft))nearest=i});update(nearest)},110)},{passive:true});
 root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovering=true});root.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hovering=false});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:.25}).observe(track);
 new ResizeObserver(()=>go(activeRecommendation,false)).observe(track);
 setInterval(()=>{if(!visible||hovering||localPaused||paused||document.hidden||performance.now()<suspend||track.contains(document.activeElement))return;go(activeRecommendation+1,false)},5800);
 update(0);playState();
})();
