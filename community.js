(() => {
  const entries=window.memeEntries || [];
  const byId=new Map(entries.map(e=>[e.id,e]));
  const $=id=>document.getElementById(id);
  const issue='https://github.com/pyonsia04-prog/memehalloffame/issues/1';
  const api='https://api.github.com/repos/pyonsia04-prog/memehalloffame/issues/1/comments';
  const prefix='MEMEHALL-COMMUNITY/1 ';
  const owner='pyonsia04-prog';
  const storageKey='memehall-community-v1';
  const empty=()=>({name:'',favorites:[],votes:[],requests:[],rounds:[],earned:[]});
  function normalize(value){
    const p=empty();
    if(!value || typeof value!=='object') return p;
    p.name=String(value.name||'').slice(0,30);
    p.earned=Array.isArray(value.earned)?value.earned.filter(id=>typeof id==='string'):[];
    p.favorites=Array.isArray(value.favorites)?[...new Set(value.favorites.filter(id=>byId.has(id)))]:[];
    p.votes=Array.isArray(value.votes)?value.votes.filter(v=>v&&byId.has(v.id)&&['人気','月間'].includes(v.type)).slice(-500):[];
    p.requests=Array.isArray(value.requests)?value.requests.filter(v=>v&&typeof v.date==='string').slice(-200):[];
    p.rounds=Array.isArray(value.rounds)?value.rounds.filter(v=>v&&Number.isInteger(v.score)&&v.score>=0&&v.score<=10&&typeof v.date==='string').slice(-500):[];
    return p;
  }
  let profile=empty();
  try{profile=normalize(JSON.parse(localStorage.getItem(storageKey)||'null'));}catch{}
  function save(){
    try{localStorage.setItem(storageKey,JSON.stringify(profile));}
    catch{ $('community-notice').textContent='ブラウザーに保存できませんでした。'; }
    renderProfile(); updateFavoriteButtons();
  }
  function node(tag,text,cls){
    const n=document.createElement(tag);
    if(text!==undefined) n.textContent=text;
    if(cls) n.className=cls;
    return n;
  }
  function action(text,fn){
    const b=node('button',text);b.type='button';b.addEventListener('click',fn);return b;
  }
  function link(text,url){
    const a=node('a',text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
  }
  function notice(text){$('community-notice').textContent=text;}
  function favorite(id){
    if(!byId.has(id)) return;
    profile.favorites=profile.favorites.includes(id)?profile.favorites.filter(x=>x!==id):[...profile.favorites,id];
    save();
  }
  function updateFavoriteButtons(){
    document.querySelectorAll('[data-favorite-id]').forEach(b=>{
      const on=profile.favorites.includes(b.dataset.favoriteId);
      b.textContent=on?'★ お気に入り済み':'☆ お気に入り';
      b.setAttribute('aria-pressed',String(on));
    });
  }
  function badgeDefinitions(p){
    const best=Math.max(0,...p.rounds.map(r=>r.score));
    const submitted=p.requests.filter(r=>r.kind==='submitted').length;
    return [
      ['collector','収集家','☆','お気に入りを1件登録する',p.favorites.length,1],
      ['collection5','コレクター','◇','お気に入りを5件登録する',p.favorites.length,5],
      ['collection10','図鑑コレクター','◆','お気に入りを10件登録する',p.favorites.length,10],
      ['quiz','クイズ参加','?','クイズを1回完走する',p.rounds.length,1],
      ['quiz5','クイズ通','◎','クイズで5問以上正解する',best,5],
      ['quiz10','クイズ満点','★','クイズで10問正解する',best,10],
      ['quizRounds','クイズ常連','♜','クイズを5回完走する',p.rounds.length,5],
      ['vote','投票参加','✓','人気投票を1回記録する',p.votes.length,1],
      ['vote5','投票常連','✦','投票を5回記録する',p.votes.length,5],
      ['request','リクエスト参加','✉','申請送信を履歴に記録する',submitted,1]
    ].map(([id,name,icon,condition,current,target])=>({id,name,icon,condition,current,target}));
  }
  function renderBadges(){
    const definitions=badgeDefinitions(profile);
    const previous=new Set(profile.earned);
    for(const b of definitions)if(b.current>=b.target)previous.add(b.id);
    const earned=definitions.filter(b=>previous.has(b.id));
    const ids=earned.map(b=>b.id);
    if(JSON.stringify(ids)!==JSON.stringify(profile.earned)){
      profile.earned=ids;try{localStorage.setItem(storageKey,JSON.stringify(profile));}catch{}
    }
    $('profile-badges').textContent=earned.map(b=>b.name).join(' ・ ')||'まだありません';
    $('badge-count').textContent=earned.length+' / '+definitions.length+' 個獲得';
    const list=$('badge-list');list.replaceChildren();
    for(const b of definitions){
      const unlocked=previous.has(b.id);
      const item=node('li',undefined,'badge-card'+(unlocked?' is-earned':''));
      const icon=node('span',b.icon,'badge-icon');icon.setAttribute('aria-hidden','true');
      const body=node('div');body.append(node('strong',b.name),node('p',b.condition),node('span',unlocked?'獲得済み':'未獲得 ・ '+Math.min(b.current,b.target)+' / '+b.target,'badge-state'));
      const progress=node('progress');progress.max=b.target;progress.value=unlocked?b.target:Math.min(b.current,b.target);progress.setAttribute('aria-label',b.name+'の獲得進捗');body.append(progress);
      item.append(icon,body);list.append(item);
    }
  }
  function renderProfile(){
    $('profile-name').value=profile.name;
    renderBadges();
    const fav=$('profile-favorites');fav.replaceChildren();
    for(const id of profile.favorites){
      const li=node('li',byId.get(id).name+' ');
      li.append(action('解除',()=>favorite(id)));fav.append(li);
    }
    if(!profile.favorites.length) fav.append(node('li','まだありません'));
    const history=$('profile-history');history.replaceChildren();
    for(const v of profile.votes.slice().reverse()){
      history.append(node('li',v.type+'投票 ・ '+byId.get(v.id).name+' ・ '+String(v.date||'')));
    }
    for(const r of profile.requests.slice().reverse()) history.append(node('li',(r.kind==='submitted'?'申請送信（自己申告）':'申請フォームを開いた')+' ・ '+r.date));
    if(!profile.votes.length&&!profile.requests.length) history.append(node('li','まだありません'));
  }
  $('profile-save').addEventListener('click',()=>{
    profile.name=$('profile-name').value.trim().slice(0,30);save();notice('プロフィールを保存しました。');
  });
  $('profile-export').addEventListener('click',()=>{
    const url=URL.createObjectURL(new Blob([JSON.stringify(profile,null,2)],{type:'application/json'}));
    const a=node('a');a.href=url;a.download='memehall-profile.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  });
  $('profile-import').addEventListener('change',async event=>{
    const file=event.target.files[0];if(!file)return;
    try{
      const data=JSON.parse(await file.text());
      if(!data||!Array.isArray(data.favorites)||!Array.isArray(data.rounds)) throw Error();
      if(!confirm('現在のブラウザーの記録を読み込んだ内容に置き換えますか？')) return;
      profile=normalize(data);save();notice('プロフィールを読み込みました。');
    }catch{notice('プロフィールファイルを読み込めませんでした。');}
    finally{event.target.value='';}
  });
  document.addEventListener('meme-vote-saved',event=>{
    const id=event.detail.id;
    if(byId.has(id)&&!profile.votes.some(v=>v.id===id&&v.type==='人気')){
      profile.votes.push({id,type:'人気',date:new Date().toLocaleDateString('ja-JP')});save();
    }
  });
  document.querySelector('#request').addEventListener('click',event=>{
    if(event.target.closest('a[href^="https://docs.google.com/forms"],a[href^="https://forms.gle"]')){
      profile.requests.push({kind:'opened',date:new Date().toLocaleDateString('ja-JP')});save();
    }
    if(event.target.closest('#request-record')){
      profile.requests.push({kind:'submitted',date:new Date().toLocaleDateString('ja-JP')});save();
      notice('申請の送信記録をプロフィールに追加しました。');
    }
  });
  function dayKey(){
    return new Date(Date.now()+9*3600000).toISOString().slice(0,10);
  }
  let displayedDay='';
  function daily(){
    const day=dayKey();if(day===displayedDay||!entries.length)return;
    displayedDay=day;
    const n=Math.floor(Date.parse(day+'T00:00:00Z')/86400000);
    const e=entries[((n*7919)%entries.length+entries.length)%entries.length];
    $('daily-date').textContent=day+' ・ 今日のミーム';
    $('daily-name').textContent=e.name;
    $('daily-description').textContent=e.description;
    $('daily-genres').textContent=e.genres.join(' ・ ');
    $('daily-favorite').dataset.favoriteId=e.id;
    $('daily-favorite').onclick=()=>favorite(e.id);
    $('daily-comment').onclick=()=>openComments(e.id);
    updateFavoriteButtons();
  }
  // Clues are short descriptions of the catalog entries.
  const clues=[
    ['HOF-001','柴犬の写真と、英語を崩した独特の言葉づかい。'],
    ['EX-03','火に囲まれた犬が平静を装っている漫画の一コマ。'],
    ['EX-86','不機嫌そうな表情で知られる猫の写真。'],
    ['EX-99','別のリンクを装い、80年代の男性歌手のMVへ誘導するいたずら。'],
    ['EX-08','ちょんまげ小僧のメンバーが自己紹介で使う言葉。'],
    ['EX-38','コンビニの店内放送で大学の魅力を勢いよく紹介するCM。'],
    ['EX-49','クイズ王の河野玄斗さんに結びつく、相手への一言。'],
    ['EX-65','Google Pixel の写真編集機能を紹介するCMのフレーズ。'],
    ['EX-67','ボールを相手のゴールへ飛ばす対戦玩具のCM。'],
    ['EX-73','ハンバーガー店のキャラクターが踊るCMで知られる掛け声。'],
    ['EX-158','「やられたらやり返す、〇〇だ！」。銀行員を主人公にしたドラマの台詞。'],
    ['EX-160','東進ハイスクールの林修さんのCMで広まった問いと答え。'],
    ['EX-174','オリックス時代の糸井嘉男選手がキャプテンについて話す場面。'],
    ['EX-185','プロ野球の村上宗隆選手に結びつく短いツッコミ。'],
    ['EX-210','「お前はもう……」と続く、『北斗の拳』のケンシロウの台詞。'],
    ['EX-213','2007年に発売された歌声合成ソフトのバーチャル・シンガー。'],
    ['EX-260','掲示板で「ぬるぽ」と書かれた後に返す掛け合い。']
  ].filter(([id])=>byId.has(id));
  function shuffle(a){
    const result=a.slice();
    for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  }
  let questions=[],index=0,score=0,answered=false,finished=false;
  function startQuiz(){
    questions=shuffle(clues).slice(0,10);index=0;score=0;answered=false;finished=false;
    showQuestion();
  }
  function showQuestion(){
    const answers=$('quiz-answers');answers.replaceChildren();
    $('quiz-next').hidden=true;$('quiz-start').hidden=true;$('quiz-share').hidden=true;
    if(index>=questions.length){
      finished=true;
      $('quiz-progress').textContent='終了 ・ '+score+' / '+questions.length+' 問正解';
      $('quiz-clue').textContent='お疲れさまでした。';
      $('quiz-feedback').textContent='結果はこのブラウザーに保存されます。';
      profile.rounds.push({score,date:dayKey()});save();
      $('quiz-start').hidden=false;
      $('quiz-share').hidden=questions.length!==10;
      return;
    }
    answered=false;
    const [id,clue]=questions[index];
    $('quiz-progress').textContent=(index+1)+' / '+questions.length+' 問 ・ 正解 '+score;
    $('quiz-clue').textContent=clue;$('quiz-feedback').textContent='';
    const options=shuffle([id,...shuffle(clues.map(c=>c[0]).filter(x=>x!==id)).slice(0,3)]);
    for(const option of options){
      const b=action(byId.get(option).name,()=>{
        if(answered)return;answered=true;
        if(option===id)score++;
        for(const button of answers.children){
          button.disabled=true;
          if(button.dataset.id===id)button.classList.add('correct');
          else if(button.dataset.id===option)button.classList.add('incorrect');
        }
        $('quiz-feedback').textContent=(option===id?'正解！ ':'不正解。正解は ')+byId.get(id).name;
        $('quiz-next').hidden=false;
      });
      b.dataset.id=option;answers.append(b);
    }
  }
  $('quiz-start').addEventListener('click',startQuiz);
  $('quiz-next').addEventListener('click',()=>{if(answered){index++;showQuestion();}});
  $('quiz-share').addEventListener('click',()=>{if(finished)prepare({type:'score',score});});
  let records=[],loading=false,loaded=false;
  function prepare(record){
    $('publish-code').value=prefix+JSON.stringify(record);
    $('publish-box').hidden=false;
    $('publish-box').scrollIntoView({block:'center',behavior:'auto'});
  }
  $('publish-copy').addEventListener('click',async()=>{
    const field=$('publish-code');
    try{await navigator.clipboard.writeText(field.value);notice('コピーしました。GitHub のコメント欄に貼り付けて投稿してください。');}
    catch{field.focus();field.select();notice('選択した文章を手動でコピーしてください。');}
  });
  function parse(comment){
    const line=String(comment.body||'').split(/\r?\n/).find(l=>l.startsWith(prefix));
    if(!line||!comment.user||comment.updated_at!==comment.created_at)return null;
    try{
      const r=JSON.parse(line.slice(prefix.length));
      if(!['score','comment','report','hide'].includes(r.type))return null;
      return {...r,author:comment.user.login,id:comment.id,url:comment.html_url};
    }catch{return null;}
  }
  async function refresh(){
    if(loading)return;loading=true;
    $('community-load-status').textContent='公開投稿を読み込み中…';
    try{
      let all=[];
      for(let page=1;page<=10;page++){
        const response=await fetch(api+'?per_page=100&page='+page);
        if(!response.ok)throw Error();
        const batch=await response.json();all.push(...batch);
        if(batch.length<100)break;
      }
      records=all.map(parse).filter(Boolean);loaded=true;renderShared();
      $('community-load-status').textContent='公開投稿を更新しました。';
    }catch{$('community-load-status').textContent='GitHub の投稿を取得できませんでした。時間をおいて再読み込みしてください。';}
    finally{loading=false;}
  }
  function renderShared(){
    const hidden=new Set(records.filter(r=>r.type==='hide'&&String(r.author).toLowerCase()===owner).map(r=>r.target));
    const ranking=new Map();
    for(const r of records.filter(r=>r.type==='score'&&Number.isInteger(r.score)&&r.score>=0&&r.score<=10)){
      const key=String(r.author).toLowerCase();
      if(!ranking.has(key)||ranking.get(key).score<r.score)ranking.set(key,r);
    }
    const rank=$('quiz-ranking');rank.replaceChildren();
    for(const r of [...ranking.values()].sort((a,b)=>b.score-a.score||a.author.localeCompare(b.author)).slice(0,20)){
      const li=node('li',r.author+' ・ '+r.score+' / 10');rank.append(li);
    }
    if(!rank.children.length)rank.append(node('li','まだ公開された結果はありません。'));
    renderComments(hidden);
    const reports=$('report-list');reports.replaceChildren();
    for(const r of records.filter(r=>r.type==='report'&&Number.isSafeInteger(r.target)).slice(-30).reverse()){
      const li=node('li','投稿 #'+r.target+' ・ '+String(r.reason||'その他').slice(0,30)+(hidden.has(r.target)?' ・ 非表示':''));
      li.append(action('管理用コード',()=>prepare({type:'hide',target:r.target})));reports.append(li);
    }
    if(!reports.children.length)reports.append(node('li','通報はまだありません。'));
  }
  let selectedId=entries[0]?.id||'';
  function renderComments(hidden=new Set()){
    const list=$('meme-comments');list.replaceChildren();
    const comments=records.filter(r=>r.type==='comment'&&r.meme===selectedId&&typeof r.text==='string'&&!hidden.has(r.id));
    for(const r of comments.slice(-50).reverse()){
      const li=node('li',undefined,'community-item');
      li.append(node('strong',r.author),node('p',r.text.slice(0,400)));
      const controls=node('div',undefined,'community-actions');
      controls.append(link('元の投稿',r.url),action('通報',()=>{
        const reason=prompt('通報理由を入力してください。公開されるため個人情報は書かないでください。','不適切な内容');
        if(reason?.trim())prepare({type:'report',target:r.id,reason:reason.trim().slice(0,30)});
      }));
      li.append(controls);list.append(li);
    }
    if(!list.children.length)list.append(node('li',loaded?'コメントはまだありません。':'公開投稿を読み込んでください。'));
  }
  function openComments(id){
    if(!byId.has(id))return;
    selectedId=id;$('comment-meme').value=id;
    renderShared();$('community-comments').scrollIntoView({block:'start',behavior:'auto'});
    if(!loaded)refresh();
  }
  for(const e of entries){
    const option=node('option',e.name);option.value=e.id;$('comment-meme').append(option);
  }
  $('comment-meme').addEventListener('change',event=>{selectedId=event.target.value;renderShared();});
  $('comment-prepare').addEventListener('click',()=>{
    const text=$('comment-text').value.trim();
    if(!text){notice('コメントを入力してください。');return;}
    prepare({type:'comment',meme:selectedId,text:text.slice(0,400)});
  });
  $('community-refresh').addEventListener('click',refresh);
  function decorate(){
    document.querySelectorAll('#cards [data-card-id]').forEach(card=>{
      if(card.querySelector('.card-community-actions'))return;
      const id=card.dataset.cardId;if(!byId.has(id))return;
      const controls=node('div',undefined,'card-community-actions');
      const fav=action('☆ お気に入り',()=>favorite(id));fav.dataset.favoriteId=id;
      controls.append(fav,action('コメント・感想',()=>openComments(id)));card.append(controls);
    });
    updateFavoriteButtons();
  }
  new MutationObserver(decorate).observe($('cards'),{childList:true});
  decorate();renderProfile();daily();
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(items=>{
      if(items.some(item=>item.isIntersecting)){observer.disconnect();refresh();}
    },{rootMargin:'200px'});
    observer.observe($('community'));
  }
  setInterval(daily,60000);
})();
