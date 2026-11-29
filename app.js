(() => {
  const hindi = document.documentElement.lang === 'hi';
  const labels = hindi
    ? {hanuman:'श्री हनुमान',durga:'माँ दुर्गा',shiva:'भगवान शिव',ganesha:'श्री गणेश',lakshmi:'माँ लक्ष्मी',saraswati:'माँ सरस्वती',vishnu:'भगवान विष्णु','ramdev-ji-runchiye-wale':'बाबा रामदेव जी (रूणिचे वाले)'}
    : {hanuman:'Hanuman',durga:'Durga',shiva:'Shiva',ganesha:'Ganesha',lakshmi:'Lakshmi',saraswati:'Saraswati',vishnu:'Vishnu','ramdev-ji-runchiye-wale':'Ramdev Ji Runchiye Wale'};
  const imageFiles = {hanuman:'hanuman.png',durga:'durga.png',shiva:'shiva.png',ganesha:'ganesha.png',lakshmi:'lakshmi.png',saraswati:'saraswati.png',vishnu:'vishnu.png','ramdev-ji-runchiye-wale':'baba-ramdevji.png'};
  const grid=document.querySelector('#deity-grid'), categories=document.querySelector('#categories'), collection=document.querySelector('#collection'), list=document.querySelector('#songs-list'), search=document.querySelector('#search');
  for(const [slug,label] of Object.entries(labels)) {
    const card=document.createElement('a');card.className='deity';card.href='#'+slug;card.dataset.name=label.toLocaleLowerCase();
    const image=document.createElement('img');image.src='./'+imageFiles[slug];image.alt=label;image.loading='lazy';
    const text=document.createElement('span');text.textContent=label;card.append(image,text);grid.append(card);
  }
  function show(slug){
    const songs=window.BHAJAN_SONGS[slug];
    if(!songs||!labels[slug]){categories.hidden=false;collection.hidden=true;return;}
    document.querySelector('#collection-title').textContent=labels[slug];
    document.querySelector('#song-count').textContent=hindi?songs.length+' भजन, आरतियाँ और स्तुतियाँ':songs.length+' unique devotional compositions';
    list.replaceChildren(...songs.map(([title,artist,views,length,url],i)=>{
      const row=document.createElement('article');row.className='song';
      const info=document.createElement('div'),heading=document.createElement('h3'),by=document.createElement('p'),meta=document.createElement('p');
      heading.textContent=(i+1)+'. '+title;
      by.textContent=(hindi?'गायक / चैनल: ':'Artist / channel: ')+artist;
      meta.className='song-meta';meta.textContent=(hindi?'दृश्य: ':'Views: ')+views+' · '+(hindi?'अवधि: ':'Length: ')+length;
      info.append(heading,by,meta);
      const link=document.createElement('a');link.className='pill watch';link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=hindi?'YouTube पर सुनें ↗':'Watch on YouTube ↗';
      link.setAttribute('aria-label',(hindi?'YouTube पर सुनें: ':'Watch on YouTube: ')+title);
      row.append(info,link);return row;
    }));
    categories.hidden=true;collection.hidden=false;window.scrollTo(0,0);
  }
  function route(){const slug=decodeURIComponent(location.hash.slice(1));if(slug)show(slug);else{categories.hidden=false;collection.hidden=true;}}
  [...grid.querySelectorAll('.deity')].forEach(card=>card.addEventListener('click',event=>{event.preventDefault();if(location.hash===card.hash)show(card.hash.slice(1));else location.hash=card.hash;}));
  document.querySelector('#back').addEventListener('click',event=>{event.preventDefault();history.pushState(null,'',location.pathname+location.search);route();window.scrollTo(0,0);});
  window.addEventListener('hashchange',route);window.addEventListener('popstate',route);
  search.addEventListener('input',()=>{const q=search.value.trim().toLocaleLowerCase();let visible=0;grid.querySelectorAll('.deity').forEach(card=>{const match=card.dataset.name.includes(q);card.hidden=!match;if(match)visible++;});document.querySelector('#empty').hidden=visible!==0;});
  let deferredPrompt=null;const installButton=document.querySelector('#install-button');const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredPrompt=event;});
  installButton.addEventListener('click',async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;return;}if(isIOS){alert(hindi?'Safari में नीचे साझा करें बटन दबाएँ, फिर “होम स्क्रीन पर जोड़ें” चुनें।':'In Safari, tap Share, then choose “Add to Home Screen.”');return;}alert(hindi?'इस ऐप को इंस्टॉल करने के लिए ब्राउज़र मेनू खोलें और “ऐप इंस्टॉल करें” या “होम स्क्रीन पर जोड़ें” चुनें।':'To install, open your browser menu and choose “Install app” or “Add to Home screen.”');});
  if('serviceWorker'in navigator)navigator.serviceWorker.register('./service-worker.js').catch(error=>console.error('Offline support unavailable',error));
})();
