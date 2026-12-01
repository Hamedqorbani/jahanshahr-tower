const sections=[["boiler","تأسیسات موتورخانه","🔥"],["chiller","تأسیسات چیلر","❄️"],["exhaust","تأسیسات اگزاست فن","🌀"],["electric","تأسیسات برق","⚡"],["irrigation","آبیاری قطره‌ای","🌱"],["pool","تأسیسات استخر","🏊"],["jacuzzi","تأسیسات جکوزی","🛁"],["fire","تأسیسات آتش‌نشانی","🧯"],["fountains","آب‌نماها","⛲"],["elevators","آسانسورها","🛗"],["common","مشاعات","🏢"],["gym","باشگاه","🏋️"],["cameras","دوربین‌ها","📹"],["warehouse","انبار","📦"]];
const stores=[["common-store","انبار مشاعات","📦"],["technical-store","انبار تأسیسات","🧰"],["building-store","انبار ساختمان","🏬"]];
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
let data;try{data=JSON.parse(localStorage.getItem("jahanshahr-data"))}catch(e){}data=data||{activities:[],stock:[]};data.activities=data.activities||[];data.stock=data.stock||[];data.stockMovements=data.stockMovements||[];data.syncQueue=data.syncQueue||[];data.schemaVersion=2;let accessState;try{accessState=JSON.parse(localStorage.getItem("jahanshahr-access"))}catch(e){}accessState=accessState||{mode:"editor",editors:[]};accessState.mode="editor";accessState.editors=Array.isArray(accessState.editors)?accessState.editors:[];let active=null,sub="common-store";
function isEditor(){return true}
function persistAccess(){localStorage.setItem("jahanshahr-access",JSON.stringify(accessState));updateAccessUI();if(active)draw();nav()}
function updateAccessUI(){let n=$("#accessNotice");if(n)n.textContent="فعلاً همه بخش‌ها برای ثبت و ویرایش باز هستند."}
const fa=n=>new Intl.NumberFormat("fa-IR").format(n),iso=()=>{let d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function save(change){if(!isEditor()){notify("دسترسی ثبت و تغییر اطلاعات ندارید.");return}if(change)data.syncQueue.push({id:crypto.randomUUID(),createdAt:new Date().toISOString(),status:"pending",change});localStorage.setItem("jahanshahr-data",JSON.stringify(data));counts();updateOfflineStatus()}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function notify(t){let x=$("#toast");x.textContent=t;x.classList.add("show");setTimeout(()=>x.classList.remove("show"),2400)}
function counts(){let stats=$("#stats");if(!stats)return;stats.innerHTML='<div class="stat">🧾 فعالیت‌های ثبت‌شده<strong>'+fa(data.activities.length)+'</strong></div><div class="stat">📦 ردیف‌های انبار<strong>'+fa(data.stock.length)+'</strong></div><div class="stat">🕓 تغییرات آماده همگام‌سازی<strong>'+fa(data.syncQueue.filter(x=>x.status==="pending").length)+'</strong></div>'}
function updateOfflineStatus(){document.documentElement.dataset.connection=navigator.onLine?"online":"offline";}
function clock(){let d=new Date();$("#clock").textContent=d.toLocaleTimeString("fa-IR")+" · "+new Intl.DateTimeFormat("fa-IR-u-ca-persian",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(d);$("#today").textContent=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{year:"numeric",month:"long",day:"numeric"}).format(d)}clock();setInterval(clock,1000);
const iconArt={
boiler:'<circle cx="12" cy="12" r="8"/><path d="M12 4v4m-4 4h8m-7 4h6M9 8l-2-2m10 2 2-2"/><path d="M12 10c-2 2-2 4 0 5 2-1 2-3 0-5Z"/>',
chiller:'<path d="M12 2v20M4 7l16 10M4 17 20 7M8 3l4 3 4-3M8 21l4-3 4 3M2 9l4-1 1-4M17 20l1-4 4-1M2 15l4 1 1 4M17 4l1 4 4 1"/>',
exhaust:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 10c-1-5 2-6 4-5 2 2 0 4-4 7m2 0c5-1 6 2 5 4-2 2-4 0-7-4m-1 2c1 5-2 6-4 5-2-2 0-4 4-7m-2-1c-5 1-6-2-5-4 2-2 4 0 7 4"/>',
electric:'<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
irrigation:'<path d="M12 21v-9m0 4c-6 0-8-4-8-8 5 0 8 2 8 8Zm0-4c0-5 3-8 8-8 0 5-3 8-8 8Z"/><path d="M4 4 2 2m18 2 2-2"/>',
pool:'<path d="M3 9c2 0 2-2 4-2s2 2 5 2 3-2 5-2 2 2 4 2M3 15c2 0 2-2 4-2s2 2 5 2 3-2 5-2 2 2 4 2M3 21c2 0 2-2 4-2s2 2 5 2 3-2 5-2 2 2 4 2"/><path d="M12 2v4m-3-3 3 3 3-3"/>',
jacuzzi:'<path d="M4 12h16l-2 8H6zM7 8c-2-2 2-3 0-5m5 5c-2-2 2-3 0-5m5 5c-2-2 2-3 0-5"/>',
fire:'<path d="M8 21h8m-7-3h6V8H9zM10 8V5h4v3m-2-3V2m-1 10c-2 2 0 4 1 4s3-2 1-4"/>',
fountains:'<path d="M12 21v-9m-5 9h10M7 12c-3-2-3-5-1-7 1 3 4 3 4 7m7 0c3-2 3-5 1-7-1 3-4 3-4 7M5 16h14"/>',
elevators:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m9 8 3-3 3 3m-6 8 3 3 3-3M12 5v14"/>',
common:'<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6M8 10h2m4 0h2"/>',
gym:'<path d="M3 9v6m4-9v12m10-12v12m4-9v6M7 12h10"/>',
cameras:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="4"/>',
warehouse:'<path d="m3 9 9-6 9 6v12H3zM3 9h18M8 21v-7h8v7"/>',
'common-store':'<path d="M3 9h18l-2-6H5zM5 9v12h14V9M9 21v-7h6v7"/>',
'technical-store':'<path d="M14 6a5 5 0 0 0-6 6l-5 5 4 4 5-5a5 5 0 0 0 6-6l-3 3-4-4z"/>',
'building-store':'<path d="M4 21V4h11v17M15 10h5v11M7 8h2m3 0h1M7 12h2m3 0h1M7 16h2m3 0h1M9 21v-3h3v3"/>'
};
function menuIcon(id){return '<span class="menu-icon"><svg viewBox="0 0 24 24" aria-hidden="true">'+(iconArt[id]||iconArt.common)+'</svg></span>'}
function nav(){let n=$("#nav");n.innerHTML="";sections.forEach(([id,name])=>{let b=document.createElement("button");b.className="nav-item"+(active===id?" active":"");b.innerHTML=menuIcon(id)+'<span class="nav-label">'+name+'</span>';b.onclick=()=>open(id);n.append(b);if(id==="warehouse"&&active===id){let box=document.createElement("div");box.className="subnav";stores.forEach(([sid,sname])=>{let z=document.createElement("button");z.className="nav-item";z.innerHTML=menuIcon(sid)+'<span class="nav-label">'+sname+'</span>';z.onclick=()=>{sub=sid;draw()};box.append(z)});n.append(box)}});let access=document.createElement("button");access.className="nav-item"+(active==="access"?" active":"");access.innerHTML=menuIcon("access")+'<span class="nav-label">مدیریت دسترسی‌ها</span>';access.onclick=()=>open("access");n.append(access)}
function open(id){active=id;if(id==="warehouse")sub="common-store";nav();draw();$("#sidebar").classList.remove("open")}
function draw(){if(active==="access"){drawAccess();return}if(!active){$("#heading").textContent="";$("#today").textContent="";$("#results").innerHTML="";$("#panel").innerHTML="";return}
let s=sections.find(x=>x[0]===active);$("#heading").textContent=s[1];let h="";
if(active==="warehouse"){h='<div class="subgrid">'+stores.map(x=>'<button class="subcard '+(sub===x[0]?"selected":"")+'" data-sub="'+x[0]+'"><span>'+x[2]+'</span><b>'+x[1]+'</b></button>').join("")+'</div><div class="card"><h3>ثبت و مدیریت موجودی · '+stores.find(x=>x[0]===sub)[1]+'</h3>'+stockForm()+stockTable()+'</div>'}
else{h='<div class="card"><h3>ثبت فعالیت · '+s[1]+'</h3>'+activityForm()+'</div><div class="card"><h3>سوابق ثبت‌شده</h3>'+activityList()+'</div>'}
$("#panel").innerHTML=h;all("[data-sub]").forEach(b=>b.onclick=()=>{sub=b.dataset.sub;draw()});wire()}
function drawAccess(){
  const people=accessState.editors;
  $("#heading").textContent="مدیریت دسترسی‌ها";
  $("#panel").innerHTML='<div class="card access-card"><h3>مدیریت کاربران (آماده‌سازی)</h3><p id="accessNotice" class="hint">فعلاً همه بخش‌ها برای ثبت و ویرایش باز هستند.</p><p class="hint">پس از مشخص‌شدن کاربران، ورود و سطح دسترسی هر فرد در نسخه بعدی فعال می‌شود.</p></div><div class="card access-card"><h3>فهرست کاربران آینده</h3><p class="hint">فهرست اسامی برای آماده‌سازی مدیریت کاربران در نسخه بعدی؛ هنوز ورود با نام کاربری و رمز عبور فعال نیست.</p><form id="personForm" class="person-form"><input name="person" maxlength="70" required placeholder="نام فرد مجاز"><button class="primary" type="submit">افزودن فرد</button></form><div class="people-list">'+(people.length?people.map((p,i)=>'<div class="person-row"><span>👤 '+esc(p)+'</span><button type="button" data-remove-person="'+i+'">حذف</button></div>').join(""):'<p class="hint">هنوز فردی به فهرست اضافه نشده است.</p>')+'</div></div><div class="card access-warning"><b>توجه امنیتی</b><p>تا زمان راه‌اندازی حساب کاربری و سرور، این فهرست فقط محلی است. برای دسترسی واقعی چند نفره، هر شخص باید با حساب خودش وارد شود و سرور مجوز ثبت یا مشاهده را بررسی کند.</p></div>';
  updateAccessUI();
  $("#personForm").onsubmit=e=>{e.preventDefault();let name=new FormData(e.currentTarget).get("person").trim();if(!name)return;if(people.some(x=>x.toLowerCase()===name.toLowerCase()))return notify("این نام قبلاً ثبت شده است.");people.push(name);persistAccess();notify("نام فرد به فهرست اضافه شد.")};
  all("[data-remove-person]").forEach(b=>b.onclick=()=>{people.splice(Number(b.dataset.removePerson),1);persistAccess();notify("نام از فهرست حذف شد.")});
}
function activityForm(){if(!isEditor())return '<p class="readonly-note">👁️ حالت مشاهده: امکان ثبت فعالیت برای این دستگاه فعال نیست.</p>';return '<form id="activityForm"><div class="formgrid"><div class="field"><label>عنوان فعالیت</label><input name="title" required maxlength="100" placeholder="مثلاً بررسی و سرویس پمپ"></div><div class="field"><label>وضعیت</label><select name="status"><option>انجام شد</option><option>در حال انجام</option><option>نیازمند پیگیری</option></select></div><div class="field full"><label>شرح فعالیت</label><textarea name="desc" placeholder="جزئیات کار یا مشکل مشاهده‌شده..."></textarea></div><div class="field full"><label>تصاویر (حداکثر ۳ عکس)</label><input type="file" name="photos" accept="image/*" multiple><span class="hint">برای نگهداری بهتر، عکس‌های کم‌حجم انتخاب کنید.</span></div></div><div class="formactions"><button class="primary">ثبت فعالیت</button></div></form>'}
function activityList(){let a=data.activities.filter(x=>x.section===active);if(!a.length)return '<p class="hint">هنوز فعالیتی ثبت نشده است.</p>';return a.slice().reverse().map(x=>'<div class="activity"><div><b>'+esc(x.title)+'</b><p>'+esc(x.desc||"بدون توضیحات")+' · '+esc(x.status)+'</p>'+(x.photos?.length?'<div class="thumbs">'+x.photos.map(p=>'<img src="'+p+'">').join("")+'</div>':"")+'</div><time>'+new Date(x.time).toLocaleString("fa-IR")+'</time></div>').join("")}
function stockForm(){if(!isEditor())return '<p class="readonly-note">👁️ حالت مشاهده: امکان تغییر موجودی انبار برای این دستگاه فعال نیست.</p>';return '<form id="stockForm"><div class="formgrid"><div class="field"><label>نام کالا</label><input name="name" required></div><div class="field"><label>تعداد</label><input name="qty" type="number" min="0" required></div><div class="field"><label>نوع عملیات</label><select name="move"><option value="set">ثبت موجودی</option><option value="in">ورود کالا</option><option value="out">خروج کالا</option></select></div><div class="field"><label>واحد</label><input name="unit" placeholder="عدد، بسته، متر..."></div><div class="field full"><label>توضیحات</label><input name="note"></div><div class="field full"><label>تصاویر (حداکثر ۳ عکس)</label><input type="file" name="photos" accept="image/*" multiple></div></div><div class="formactions"><button class="primary">ثبت / به‌روزرسانی کالا</button></div></form>'}
function stockTable(){let rows=data.stock.filter(x=>x.sub===sub);if(!rows.length)return '<p class="hint">در این انبار کالایی ثبت نشده است.</p>';return '<div style="overflow:auto"><table class="stocktable"><thead><tr><th>کالا</th><th>موجودی</th><th>واحد</th>'+(isEditor()?'<th>عملیات</th>':'')+'</tr></thead><tbody>'+rows.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+fa(x.qty)+'</td><td>'+esc(x.unit||"—")+'</td>'+(isEditor()?'<td><button data-in="'+x.id+'">ورود +</button> <button data-out="'+x.id+'">خروج −</button></td>':'')+'</tr>').join("")+'</tbody></table></div>'}
function photos(files){return Promise.all([...files].map(f=>new Promise((res,rej)=>{let r=new FileReader();r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(f)})))}
function wire(){if(!isEditor())return;let af=$("#activityForm");if(af)af.onsubmit=async e=>{e.preventDefault();let f=new FormData(af),p=af.elements.photos.files;if(p.length>3)return notify("حداکثر ۳ عکس مجاز است.");const activity={id:crypto.randomUUID(),section:active,title:f.get("title"),desc:f.get("desc"),status:f.get("status"),photos:await photos(p),time:new Date().toISOString()};data.activities.push(activity);save({type:"activity-created",record:activity});draw();notify("فعالیت ذخیره شد.")};
let sf=$("#stockForm");if(sf)sf.onsubmit=async e=>{e.preventDefault();let f=new FormData(sf),p=sf.elements.photos.files;if(p.length>3)return notify("حداکثر ۳ عکس مجاز است.");let name=f.get("name").trim(),q=Number(f.get("qty")),move=f.get("move"),item=data.stock.find(x=>x.sub===sub&&x.name.toLowerCase()===name.toLowerCase());if(move==="out"&&(!item||item.qty<q))return notify("موجودی کافی نیست.");const before=item?item.qty:0;if(item){item.qty=move==="in"?item.qty+q:move==="out"?item.qty-q:q;item.time=new Date().toISOString();item.note=f.get("note");if(p.length)item.photos=await photos(p)}else data.stock.push({id:crypto.randomUUID(),sub,name,qty:q,unit:f.get("unit"),note:f.get("note"),photos:await photos(p),time:new Date().toISOString()});const afterItem=data.stock.find(x=>x.sub===sub&&x.name.toLowerCase()===name.toLowerCase());const movement={id:crypto.randomUUID(),sub,name,action:move,qty:q,before,after:afterItem.qty,unit:afterItem.unit||f.get("unit"),note:f.get("note"),time:new Date().toISOString()};data.stockMovements.push(movement);save({type:"stock-movement",record:movement});draw();notify("تغییرات انبار ذخیره شد.")};
all("[data-in],[data-out]").forEach(b=>b.onclick=()=>{let x=data.stock.find(z=>z.id===(b.dataset.in||b.dataset.out)),q=Number(prompt(b.dataset.in?"تعداد ورود:":"تعداد خروج:","1"));if(!Number.isFinite(q)||q<=0)return;if(b.dataset.out&&q>x.qty)return notify("موجودی کافی نیست.");const before=x.qty;x.qty+=b.dataset.in?q:-q;x.time=new Date().toISOString();const movement={id:crypto.randomUUID(),sub:x.sub,name:x.name,action:b.dataset.in?"in":"out",qty:q,before,after:x.qty,unit:x.unit||"",note:"",time:new Date().toISOString()};data.stockMovements.push(movement);save({type:"stock-movement",record:movement});draw();notify("ورود/خروج انبار ذخیره شد.")})}
$("#menu").onclick=()=>$("#sidebar").classList.add("open");$("#clear").onclick=()=>{$("#search").value="";$("#results").innerHTML=""};
$("#search").oninput=()=>{let q=$("#search").value.trim().toLowerCase(),out=$("#results");if(!q){out.innerHTML="";return}let hits=[];sections.forEach(s=>{if(s[1].toLowerCase().includes(q))hits.push({label:s[1],desc:"بخش",fn:()=>open(s[0])})});data.activities.forEach(a=>{if((a.title+" "+a.desc).toLowerCase().includes(q))hits.push({label:a.title,desc:"فعالیت",fn:()=>open(a.section)})});data.stock.forEach(a=>{if((a.name+" "+a.note).toLowerCase().includes(q))hits.push({label:a.name,desc:"کالای انبار",fn:()=>{open("warehouse");sub=a.sub;draw()}})});out.innerHTML='<div class="card"><h3>نتایج جست‌وجو</h3>'+(hits.length?hits.map((h,i)=>'<div class="result" data-result="'+i+'"><b>'+esc(h.label)+'</b> · '+h.desc+'</div>').join(""):'<p class="hint">نتیجه‌ای پیدا نشد.</p>')+'</div>';all("[data-result]").forEach(b=>b.onclick=()=>hits[+b.dataset.result].fn())};
let jalaliView={y:1405,m:1};
const pcal=new Intl.DateTimeFormat("en-US-u-ca-persian",{year:"numeric",month:"numeric",day:"numeric"});
function pparts(d){let o={};pcal.formatToParts(d).forEach(x=>{if(x.type!=="literal")o[x.type]=Number(x.value)});return o}
function jalaliStart(y,m){let gy=y+621,base=new Date(gy,2,19,12);for(let i=0;i<18;i++){let d=new Date(base);d.setDate(base.getDate()+i);let p=pparts(d);if(p.year===y&&p.month===m&&p.day===1)return d}return new Date(gy,2,20,12)}
function jalaliDateISO(y,m,day){let d=jalaliStart(y,m);d.setDate(d.getDate()+day-1);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function isoDate(isoValue){let [y,m,d]=isoValue.split("-").map(Number);return new Date(y,m-1,d,12)}
function jalaliLabel(isoValue){return new Intl.DateTimeFormat("fa-IR-u-ca-persian",{year:"numeric",month:"long",day:"numeric"}).format(isoDate(isoValue))}
function renderJalaliCalendar(){let root=$("#jalaliCalendar"),start=jalaliStart(jalaliView.y,jalaliView.m),nextY=jalaliView.m===12?jalaliView.y+1:jalaliView.y,nextM=jalaliView.m===12?1:jalaliView.m+1,next=jalaliStart(nextY,nextM),days=Math.round((next-start)/86400000),offset=(start.getDay()+1)%7,selected=$("#reportDate").value,monthName=new Intl.DateTimeFormat("fa-IR-u-ca-persian",{month:"long"}).format(start),cells="";for(let i=0;i<offset;i++)cells+='<span class="cal-empty"></span>';for(let day=1;day<=days;day++){let val=jalaliDateISO(jalaliView.y,jalaliView.m,day);cells+='<button type="button" class="cal-day '+(val===selected?"selected":"")+'" data-jday="'+day+'">'+new Intl.NumberFormat("fa-IR").format(day)+'</button>'}root.innerHTML='<div class="cal-head"><button type="button" id="calPrev">‹</button><b>'+monthName+' '+new Intl.NumberFormat("fa-IR").format(jalaliView.y)+'</b><button type="button" id="calNext">›</button></div><div class="cal-grid">'+["ش","ی","د","س","چ","پ","ج"].map(x=>'<span class="cal-week">'+x+'</span>').join("")+cells+'</div><div class="cal-picked">تاریخ انتخاب‌شده: <b>'+jalaliLabel(selected)+'</b></div>';$("#calPrev").onclick=()=>{jalaliView.m--;if(jalaliView.m<1){jalaliView.m=12;jalaliView.y--}renderJalaliCalendar()};$("#calNext").onclick=()=>{jalaliView.m++;if(jalaliView.m>12){jalaliView.m=1;jalaliView.y++}renderJalaliCalendar()};all("[data-jday]").forEach(b=>b.onclick=()=>{$("#reportDate").value=jalaliDateISO(jalaliView.y,jalaliView.m,+b.dataset.jday);renderJalaliCalendar()})}
function reportOpen(){$("#reportDate").value=iso();let p=pparts(isoDate($("#reportDate").value));jalaliView={y:p.year,m:p.month};renderJalaliCalendar();$("#output").classList.add("hidden");$("#modal").classList.remove("hidden");$("#checks").innerHTML=sections.map(s=>'<label><input type="checkbox" value="'+s[0]+'" checked> '+s[2]+' '+s[1]+'</label>').join("")+stores.map(s=>'<label><input type="checkbox" value="'+s[0]+'" checked> '+s[2]+' '+s[1]+'</label>').join("")}
$("#report").onclick=reportOpen;$("#close").onclick=()=>$("#modal").classList.add("hidden");$("#all").onclick=()=>all("#checks input").forEach(x=>x.checked=true);$("#none").onclick=()=>all("#checks input").forEach(x=>x.checked=false);
function range(period,isoDate){let d=new Date(isoDate+"T12:00:00"),a=new Date(d),b=new Date(d);if(period==="week"){a.setDate(d.getDate()-((d.getDay()+6)%7));b=new Date(a);b.setDate(a.getDate()+6)}if(period==="month"){a=new Date(d.getFullYear(),d.getMonth(),1);b=new Date(d.getFullYear(),d.getMonth()+1,0)}a.setHours(0,0,0,0);b.setHours(23,59,59,999);return[a,b]}
$("#make").onclick=()=>{let chosen=all("#checks input:checked").map(x=>x.value),period=$("#period").value,[a,b]=range(period,$("#reportDate").value),acts=data.activities.filter(x=>chosen.includes(x.section)&&new Date(x.time)>=a&&new Date(x.time)<=b),stocks=data.stock.filter(x=>chosen.includes(x.sub)&&new Date(x.time)>=a&&new Date(x.time)<=b),moves=data.stockMovements.filter(x=>chosen.includes(x.sub)&&new Date(x.time)>=a&&new Date(x.time)<=b),title=period==="day"?"روزانه":period==="week"?"هفتگی":"ماهانه";let html='<h3>گزارش '+title+' برج جهانشهر</h3><p>از '+new Intl.DateTimeFormat("fa-IR-u-ca-persian",{dateStyle:"long"}).format(a)+' تا '+new Intl.DateTimeFormat("fa-IR-u-ca-persian",{dateStyle:"long"}).format(b)+'</p><p>تعداد فعالیت‌ها: <b>'+fa(acts.length)+'</b> | اقلام موجودی: <b>'+fa(stocks.length)+'</b> | گردش انبار: <b>'+fa(moves.length)+'</b></p><h4>فعالیت‌ها</h4>'+(acts.length?acts.map(x=>'<p>• <b>'+esc(x.title)+'</b> — '+esc(sections.find(s=>s[0]===x.section)?.[1])+' — '+esc(x.status)+'<br>'+esc(x.desc)+'<br><small>'+new Date(x.time).toLocaleString("fa-IR")+'</small></p>').join(""):"<p>فعالیتی ثبت نشده است.</p>")+'<h4>گردش انبار (ورود و خروج و اصلاح موجودی)</h4>'+(moves.length?moves.map(x=>'<p>• '+esc(x.name)+' — '+esc(stores.find(s=>s[0]===x.sub)?.[1])+' — '+(x.action==="in"?"ورود":x.action==="out"?"خروج":"ثبت/اصلاح موجودی")+' '+fa(x.qty)+' '+esc(x.unit||"")+' — قبل: '+fa(x.before)+' / بعد: '+fa(x.after)+'<br><small>'+new Date(x.time).toLocaleString("fa-IR")+'</small></p>').join(""):"<p>گردش انباری در این بازه ثبت نشده است.</p>")+'<h4>موجودی فعلی</h4>'+(stocks.length?stocks.map(x=>'<p>• '+esc(x.name)+' — '+esc(stores.find(s=>s[0]===x.sub)?.[1])+' — '+fa(x.qty)+' '+esc(x.unit||"")+'</p>').join(""):"<p>موجودی برای انبارهای انتخاب‌شده ثبت نشده است.</p>");$("#output").innerHTML=html;$("#output").classList.remove("hidden");$("#print").disabled=false};
$("#print").onclick=()=>window.print();nav();counts();updateOfflineStatus();updateAccessUI();window.addEventListener("online",updateOfflineStatus);window.addEventListener("offline",updateOfflineStatus);if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>notify("ذخیره آفلاین برنامه در این مرورگر فعال نشد.")));if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});

// Close the mobile navigation when the user taps anywhere outside it.
document.addEventListener("click",event=>{
  const sidebar=$("#sidebar"),menuButton=$("#menu");
  if(sidebar.classList.contains("open")&&!sidebar.contains(event.target)&&!menuButton.contains(event.target)){
    sidebar.classList.remove("open");
  }
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")$("#sidebar").classList.remove("open");
});
$("#menu").onclick=()=>{
  const sidebar=$("#sidebar");
  sidebar.classList.toggle("open");
};

/* Theme preference and future account entry point */
(function(){
 const key="jahanshahr-theme";
 let theme="light";
 try{theme=localStorage.getItem(key)||"light"}catch(e){}
 function apply(){
  document.documentElement.dataset.theme=theme;
  const b=$("#themeToggle");
  if(b){
   b.textContent=theme==="dark"?"☀️":"🌙";
   b.title=theme==="dark"?"فعال‌کردن تم روشن":"فعال‌کردن تم تاریک";
   b.setAttribute("aria-label",b.title);
   b.setAttribute("aria-pressed",String(theme==="dark"));
  }
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.content=theme==="dark"?"#0b1220":"#172554";
 }
 apply();
 const t=$("#themeToggle");
 if(t)t.addEventListener("click",()=>{
  theme=theme==="dark"?"light":"dark";
  try{localStorage.setItem(key,theme)}catch(e){}
  apply();
 });
 const a=$("#accountButton");
 if(a)a.addEventListener("click",()=>notify("ورود کاربران در نسخه آینده فعال می‌شود."));
})();
