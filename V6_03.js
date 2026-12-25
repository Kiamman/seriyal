const APP = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>پایش لینک مستقیم دانلود</title>
<script src="https://telegram.org/js/telegram-web-app.js"></script>
<script>
/* V6_03 diagnostics: event capture and logging; the visible panel is static HTML/CSS. */
(function(){
 var logs=['پنل خطایابی V6_03 بارگذاری شد.'];
 function stamp(){try{return new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-latn',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).format(new Date());}catch(e){return new Date().toISOString();}}
 function clean(v){try{return typeof v==='string'?v:(v&&v.stack?String(v.stack):JSON.stringify(v));}catch(e){return String(v);}}
 function render(){var out=document.getElementById('v503-diagnostic-log');if(out)out.textContent=logs.slice(-20).join('\\n');}
 function log(message){logs.push('['+stamp()+'] '+String(message));if(logs.length>80)logs.shift();render();}
 window.__diagLog=log;window.__diagRender=render;
 window.addEventListener('error',function(e){log('خطای جاوااسکریپت: '+(e.message||'نامشخص')+' | '+(e.filename||'')+':'+(e.lineno||0)+':'+(e.colno||0));if(e.error&&e.error.stack)log(e.error.stack);},true);
 window.addEventListener('unhandledrejection',function(e){log('خطای Promise: '+clean(e.reason));},true);
 document.addEventListener('click',function(e){var b=e.target&&e.target.closest?e.target.closest('button'):null;if(b)log('کلیک: '+(b.id||String(b.textContent||'').trim().slice(0,70)||'دکمه بدون شناسه'));},true);
 if(window.fetch){var nativeFetch=window.fetch.bind(window);window.fetch=function(){var args=arguments;var u=typeof args[0]==='string'?args[0]:(args[0]&&args[0].url)||'درخواست نامشخص';return nativeFetch.apply(window,args).then(function(res){log('پاسخ '+u+' ← HTTP '+res.status);return res;},function(err){log('شکست درخواست '+u+' ← '+clean(err));throw err;});};}
 document.addEventListener('DOMContentLoaded',function(){log('ساختار صفحه بارگذاری شد؛ پنل مستقل از اسکریپت اصلی است.');render();},{once:true});
 log('ثبت‌کننده خطا قبل از اسکریپت اصلی فعال شد.');
 try{log('محیط: '+navigator.userAgent+' | صفحه: '+location.pathname+' | اندازه نمایش: '+window.innerWidth+'x'+window.innerHeight);}catch(e){}
})();
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}body{margin:0;padding:20px 16px 36px;background:#0b1220;color:#f4f7fb;font:14px/1.8 Vazirmatn,Tahoma,sans-serif}
main{max-width:540px;margin:auto}.app-version{text-align:center;color:#71819a;font:11px/1.5 Vazirmatn,Tahoma,sans-serif;padding:12px 0 2px;letter-spacing:.5px}header{text-align:center;padding:15px 0}.logo{font-size:30px}h1{font-size:22px;margin:0}.muted,.hint{color:#a9b6c9;font-size:12px}
.suggestion-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.suggestion-card{min-width:0;background:#101a2b;border:1px solid #ffffff14;border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:7px}.suggestion-card img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:9px;background:#26364e}.suggestion-card .notice{font-size:11px;font-weight:700;line-height:1.6;overflow-wrap:anywhere}.suggestion-card button{margin-top:auto;font-size:11px;padding:8px 5px}.suggestion-card .suggested-by{font-size:10px;color:#a9b6c9;white-space:nowrap}.suggestion-card .delete-suggest{background:#b42335;color:#fff}@media(max-width:340px){.suggestion-grid{grid-template-columns:1fr}}.card{background:#151f31;border:1px solid #ffffff12;border-radius:18px;padding:17px;margin:13px 0}
button{width:100%;padding:12px;margin:6px 0;border:0;border-radius:12px;background:#3988f5;color:white;font:700 14px Vazirmatn}
button.alt{background:#26364e}input{width:100%;padding:11px;margin:5px 0 12px;border:1px solid #34445e;border-radius:11px;background:#0d1728;color:white;font:14px Vazirmatn}
label{display:block;font-size:13px;font-weight:600}.hidden{display:none!important}.item{padding:12px 0;border-bottom:1px solid #ffffff12}.actions{display:flex;gap:8px;margin-top:8px}.actions button{width:auto;flex:1;min-width:0;margin:0;padding:6px 2px;font-size:10px;line-height:1.45}.actions .warning{background:#facc15;color:#332500}.settings-feedback{margin-top:9px;color:#a9d8ff;font-size:12px;min-height:0}.settings-feedback:empty{display:none}.danger{background:#a93646}.success{background:#218b55}.form-actions{display:flex;gap:8px}.form-actions button{flex:1}.help{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;margin-right:5px;border:1px solid #7890b5;border-radius:50%;color:#c7d8f4;font:700 12px Vazirmatn;cursor:pointer;vertical-align:middle}.status-active{color:#8de0ad}.status-stopped{color:#f3bd75}
</style></head>
<body>
<section id="v503-diagnostic-panel" aria-live="polite" style="position:fixed;z-index:2147483647;left:8px;right:8px;bottom:8px;max-height:34vh;overflow:auto;background:#260f18;color:#fff;border:2px solid #ff687d;border-radius:12px;padding:7px 10px;font:12px/1.6 Tahoma,sans-serif;direction:rtl;box-shadow:0 4px 24px #0009">
<div id="v503-diagnostic-toggle" role="button" tabindex="0" style="font-size:11px;font-weight:600;cursor:pointer;color:#ffdce2">گزارش عملکرد ⬆️</div>
<div id="v503-diagnostic-body" class="hidden"><pre id="v503-diagnostic-log" style="white-space:pre-wrap;overflow-wrap:anywhere;margin:5px 0;font:10px/1.5 monospace">پنل گزارش عملکرد فعال است؛ منتظر ثبت رویدادها...</pre><button id="v503-copy-report" type="button" style="width:auto;margin:3px 0;padding:4px 9px;font-size:10px;background:#71303c">📋 کپی گزارش</button></div>
</section>
<script>
if(window.__diagRender)window.__diagRender();
(function(){var panel=document.getElementById('v503-diagnostic-panel'),body=document.getElementById('v503-diagnostic-body'),toggle=document.getElementById('v503-diagnostic-toggle'),copy=document.getElementById('v503-copy-report');if(!panel||!body||!toggle)return;
function flip(){var open=body.classList.toggle('hidden');toggle.textContent=open?'گزارش عملکرد ⬆️':'گزارش عملکرد ⬇️';}
toggle.addEventListener('click',flip);toggle.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();flip();}});
if(copy)copy.addEventListener('click',function(){var t=document.getElementById('v503-diagnostic-log')?.textContent||'';var all='گزارش عملکرد V6_03\n'+t;if(navigator.clipboard?.writeText)navigator.clipboard.writeText(all).then(function(){copy.textContent='کپی شد ✓';setTimeout(function(){copy.textContent='📋 کپی گزارش';},1200);}).catch(function(){prompt('گزارش عملکرد را کپی کن:',all);});else prompt('گزارش عملکرد را کپی کن:',all);});
})();
</script>
<main>
<header><div class="logo">🔗</div><h1>پایش لینک مستقیم دانلود</h1><div class="muted">مدیریت لینک‌های مستقیم دانلود</div></header>
<section class="card">
<button id="showAddButton" type="button">＋ ثبت سریال جدید</button>
<button id="loadSeriesButton" class="alt" type="button">سریال‌های من</button>
<button id="loadSuggestionsButton" class="alt" type="button">⭐ سریال‌های پیشنهادی</button>
<button id="showSettingsButton" class="alt" type="button">تنظیمات</button>
<div id="status" class="muted"></div>
</section>
<section class="card hidden" id="addCard">
<h3 id="formTitle" style="margin-top:0">ثبت سریال جدید</h3>
<form id="form">
<label>نام سریال <span class="help" data-help="نام دلخواه برای شناسایی سریال. مثال: خاندان اژدها">?</span></label><input id="name" maxlength="120" required>
<label>الگوی لینک <span class="help" data-help="آدرس مستقیم فایل قسمت‌ها را وارد کن و شماره قسمت را با ستاره مشخص کن. یک ستاره یعنی 1، دو ستاره یعنی 01 و سه ستاره یعنی 001. مثال: https://site.com/Series**.mp4">?</span></label><input id="pattern" dir="ltr" placeholder="https://site.com/Series**.mp4" required>
<div class="hint">* = 1 | ** = 01 | *** = 001</div>
<button id="addAuxPatternToggle" type="button" class="alt" style="width:auto;margin:5px 0 10px">＋ اضافه کردن لینک کمکی</button><div id="auxPatternWrap" class="hidden"><label>الگوی لینک کمکی</label><input id="auxPattern" dir="ltr" placeholder="https://site.com/Series**.mp4"></div>
<button id="checkPatternButton" type="button" class="alt">بررسی آخرین قسمت موجود</button><div id="patternResult" class="hint"></div>
<label>شماره قسمت شروع <span class="help" data-help="از کدام قسمت لینک‌ها بررسی شوند. مثال: اگر 5 وارد کنی، بررسی از قسمت 5 شروع می‌شود.">?</span></label><input id="start" type="text" inputmode="numeric" min="1" value="1" required>
<label>پیگیری تا قسمت <span class="help" data-help="عدد ۰ یعنی پیگیری نامحدود تا وقتی خودت سریال را حذف کنی. عدد مثبت یعنی بعد از پیدا شدن همان قسمت، لینک و حجم آن ارسال می‌شود و پیگیری خودکار متوقف می‌شود. مثال: 12 یعنی توقف بعد از قسمت 12.">?</span></label><input id="until" type="text" inputmode="numeric" min="0" value="0" required>
<label id="shareSuggestionWrap"><input id="shareSuggestion" type="checkbox" checked style="width:auto"> ⭐ این سریال رو برای استفاده دیگران به لیست پیشنهادی ارسال کن.</label><div class="form-actions"><button id="saveButton">ذخیره</button><button class="alt hidden" type="button" id="cancelEdit">لغو ویرایش</button></div>
</form></section>
<section class="card hidden" id="suggestionsCard"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><h3 style="margin:0">⭐ سریال‌های پیشنهادی</h3><button id="userSuggestButton" type="button" style="width:auto;margin:0;padding:8px 11px">＋ پیشنهاد سریال</button></div><div class="hint">پیشنهادهای مدیر و کاربران را ببین و در صورت تمایل به فهرست خودت اضافه کن.</div><div id="suggestionsFeedback" class="settings-feedback" aria-live="polite"></div><div id="suggestionsList" class="muted"></div></section>
<section class="card hidden" id="settingsCard"><h3 style="margin-top:0">تنظیمات</h3>
<label>ساعت بررسی لینک‌ها <span class="help" data-help="بررسی روزانه سریال‌ها از ساعت تعیین‌شده آغاز می‌شود و طی یک ساعت انجام می‌گیرد. در هر دقیقه یک سریال بررسی خواهد شد.">?</span></label><input id="checkTime" type="time" value="14:00" required>
<label>روز ارسال هفتگی فایل TXT <span class="help" data-help="فایل TXT هفته‌ای یک‌بار، در روز و ساعت انتخاب‌شده برای شما ارسال می‌شود.">?</span></label><select id="txtDay" style="width:100%;padding:11px;margin:5px 0 12px;border:1px solid #34445e;border-radius:11px;background:#0d1728;color:white;font:14px Vazirmatn"><option value="6">شنبه</option><option value="0">یکشنبه</option><option value="1">دوشنبه</option><option value="2">سه‌شنبه</option><option value="3">چهارشنبه</option><option value="4" selected>پنجشنبه</option><option value="5">جمعه</option></select>
<label>ساعت ارسال فایل TXT</label><input id="txtTime" type="time" value="20:00" required>
<label>توقف خودکار در صورت نیامدن قسمت جدید <span class="help" data-help="این گزینه اجباری است. اگر در مدت انتخاب‌شده قسمت جدیدی پیدا نشود، پیگیری سریال خودکار متوقف می‌شود. بازه مجاز ۳ تا ۶ هفته است.">?</span></label><select id="autoStopWeeks" style="width:100%;padding:11px;margin:5px 0 12px;border:1px solid #34445e;border-radius:11px;background:#0d1728;color:white;font:14px Vazirmatn"><option value="3">۳ هفته</option><option value="4">۴ هفته</option><option value="5">۵ هفته</option><option value="6">۶ هفته</option></select>
<label><input id="dailyEnabled" type="checkbox" checked style="width:auto"> بررسی روزانه فعال باشد</label>
<label><input id="notifyEnabled" type="checkbox" checked style="width:auto"> اعلان قسمت جدید فعال باشد</label>
<label><input id="txtEnabled" type="checkbox" checked style="width:auto"> ارسال فایل TXT هفتگی فعال باشد <span class="help" data-help="فایل شامل لینک‌های مستقیم جهت برنامه‌های مدیریت دانلود">?</span></label>
<div class="hint">تمام ساعت‌ها بر اساس منطقه زمانی تهران محاسبه می‌شوند.</div><div class="hint">⚠️ ساعت ارسال TXT باید حداقل یک ساعت بعد از شروع بررسی روزانه باشد.</div>
<button id="saveSettingsButton" type="button">ذخیره تنظیمات</button><div id="settingsFeedback" class="settings-feedback" aria-live="polite"></div></section>
<section class="card hidden" id="listCard"><h3 style="margin-top:0">سریال‌های من</h3><button id="checkAllButton" class="alt" type="button">⚡ بررسی فوری همه سریال‌ها</button><div id="listFeedback" class="settings-feedback" aria-live="polite"></div><div id="list" class="muted"></div></section>
<footer class="app-version" dir="ltr">V6_03</footer>
</main>
<script>
const tg=window.Telegram?.WebApp||null;
try{tg?.ready();tg?.expand();}catch(e){console.warn("Telegram WebApp initialization:",e);}
const initData=tg?.initData||"";
function jalaliDateDisplay(value){if(!value)return "ثبت نشده";const d=new Date(String(value).replace(" ","T")+(/Z|[+-]\d\d:\d\d$/.test(String(value))?"":"Z"));try{return new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-latn",{timeZone:"Asia/Tehran",year:"numeric",month:"2-digit",day:"2-digit"}).format(d);}catch{return "";}}
function jalaliDateTimeDisplay(value){if(!value)return "هنوز بررسی نشده";const d=new Date(String(value).replace(" ","T")+(/Z|[+-]\d\d:\d\d$/.test(String(value))?"":"Z"));try{return new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-latn",{timeZone:"Asia/Tehran",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(d);}catch{return "";}}
window.addEventListener("error",e=>{say("خطای اجرای مینی‌اپ: "+(e.message||"خطای نامشخص"));});
window.addEventListener("unhandledrejection",e=>{const m=e.reason?.message||String(e.reason||"خطای نامشخص");say("خطای مینی‌اپ: "+m);});
const statusBox=document.getElementById("status");
function say(s){const value=String(s??"");for(const [cardId,feedbackId] of [["settingsCard","settingsFeedback"],["listCard","listFeedback"],["suggestionsCard","suggestionsFeedback"]]){const card=document.getElementById(cardId),feedback=document.getElementById(feedbackId);if(card&&!card.classList.contains("hidden")&&feedback){feedback.textContent=value;return;}}if(statusBox)statusBox.textContent=value;}
async function api(path,opts={}){
 if(!initData)throw new Error("اطلاعات ورود تلگرام دریافت نشد؛ مینی‌اپ را از دکمه Menu در چت ربات باز کن.");
 const r=await fetch(path,{...opts,headers:{"Content-Type":"application/json","X-Telegram-Init-Data":initData,...(opts.headers||{})}});
 const d=await r.json().catch(()=>({error:"پاسخ سرور قابل خواندن نیست"}));
 if(!r.ok){const err=new Error(d.error||"خطای سرور");err.status=r.status;err.data=d;throw err;}return d;
}
document.querySelectorAll(".help").forEach(el=>el.addEventListener("click",()=>alert(el.dataset.help)));
let editingId=null;
function showAdd(){
 document.getElementById("addCard").classList.remove("hidden");
 document.getElementById("listCard").classList.add("hidden");document.getElementById("settingsCard").classList.add("hidden");document.getElementById("suggestionsCard").classList.add("hidden");
 if(editingId!==null)cancelEdit();
}
function cancelEdit(){
 editingId=null;
 const form=document.getElementById("form");form.reset();
 document.getElementById("start").value=1;document.getElementById("until").value=0;document.getElementById("auxPattern").value="";document.getElementById("auxPatternWrap").classList.add("hidden");document.getElementById("addAuxPatternToggle").classList.remove("hidden");document.getElementById("shareSuggestion").checked=true;document.getElementById("shareSuggestionWrap").classList.remove("hidden");
 document.getElementById("formTitle").textContent="ثبت سریال جدید";
 document.getElementById("saveButton").textContent="ذخیره";
 document.getElementById("cancelEdit").classList.add("hidden");
}
function editSeries(s){
 editingId=s.id;
 document.getElementById("shareSuggestionWrap").classList.add("hidden");
 document.getElementById("name").value=s.name;
 document.getElementById("pattern").value=s.url_pattern;
 document.getElementById("auxPattern").value=s.auxiliary_url_pattern||"";document.getElementById("auxPatternWrap").classList.toggle("hidden",!s.auxiliary_url_pattern);document.getElementById("addAuxPatternToggle").classList.toggle("hidden",!!s.auxiliary_url_pattern);
 document.getElementById("start").value=s.start_episode;
 document.getElementById("until").value=s.follow_until;
 document.getElementById("formTitle").textContent="ویرایش سریال";
 document.getElementById("saveButton").textContent="ذخیره تغییرات";
 document.getElementById("cancelEdit").classList.remove("hidden");
 document.getElementById("addCard").classList.remove("hidden");
 document.getElementById("listCard").classList.add("hidden");document.getElementById("settingsCard").classList.add("hidden");
 say("در حال ویرایش: "+s.name);
}
async function manualStopSeries(s){
 try{
  const preview=await api("/api/series/"+encodeURIComponent(s.id)+"/stop",{method:"POST",body:JSON.stringify({confirmed:false})});
  if(!confirm(preview.warning+"\\n\\nآیا مطمئنی؟"))return;
  await api("/api/series/"+encodeURIComponent(s.id)+"/stop",{method:"POST",body:JSON.stringify({confirmed:true,expected_stop_number:preview.stop_number})});
  say("پیگیری سریال متوقف شد.");await loadSeries();
 }catch(e){say(e.message);alert(e.message)}
}
async function reactivateSeries(s){
 try{const d=await api("/api/series/"+encodeURIComponent(s.id)+"/activate",{method:"POST",body:"{}"});say(d.message||"سریال فعال شد.");await loadSeries();}
 catch(e){say(e.message);alert(e.message)}
}
async function shareSeries(s){
 try{
  const choice=prompt("روش اشتراک‌گذاری را انتخاب کن:\n\n1) اشتراک‌گذاری با لینک (اعتبار ۷ روز)\n2) ⭐ ارسال مستقیم به سریال‌های پیشنهادی\n\nعدد ۱ یا ۲ را وارد کن:","1");
  if(choice===null)return;
  if(choice.trim()==="2"){
   const result=await api("/api/suggestions/from-series",{method:"POST",body:JSON.stringify({series_id:s.id})});
   say(result.message||"سریال به فهرست پیشنهادی اضافه شد.");return;
  }
  if(choice.trim()!=="1"){say("انتخاب نامعتبر بود.");return;}
  const d=await api("/api/series/"+encodeURIComponent(s.id)+"/share",{method:"POST",body:"{}"});
  const text="سریال «"+s.name+"» را از این لینک دریافت کن:\\n"+d.link;
  if(tg.openTelegramLink)tg.openTelegramLink("https://t.me/share/url?url="+encodeURIComponent(d.link)+"&text="+encodeURIComponent("ثبت سریال «"+s.name+"» در ربات پایش لینک مستقیم دانلود"));
  else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(d.link);alert("لینک کپی شد: "+d.link)}
  else prompt("لینک اشتراک‌گذاری (اعتبار ۷ روز)",d.link);
  say("لینک اشتراک‌گذاری تا ۷ روز معتبر است.");
 }catch(e){say(e.message);alert(e.message)}
}
async function deleteSeries(s){
 if(!confirm("سریال «"+s.name+"» حذف شود؟ این کار قابل بازگشت نیست."))return;
 try{say("در حال حذف...");await api("/api/series/"+encodeURIComponent(s.id),{method:"DELETE"});await loadSeries();say("سریال حذف شد.")}
 catch(e){say(e.message);alert(e.message)}
}
async function checkPatternNow(){
 const pattern=document.getElementById("pattern").value.trim(),start=Number(document.getElementById("start").value||1),out=document.getElementById("patternResult");
 if(!pattern||!pattern.includes("*")){alert("ابتدا الگوی لینک را وارد کن.");return;}
 out.textContent="در حال بررسی لینک قسمت‌ها...";
 try{const d=await api("/api/check-pattern",{method:"POST",body:JSON.stringify({pattern,start})});out.textContent=d.limit_reached?("در ۱۰ قسمت بررسی‌شده، آخرین موجود: "+d.last_found+" | احتمال ادامه وجود دارد؛ برای ادامه از قسمت "+d.next_episode+" بررسی کن."):d.last_found?("آخرین قسمت موجود: "+d.last_found+" | قسمت بعدی: "+d.next_episode):"از این شماره به بعد قسمتی پیدا نشد.";if(d.next_episode)document.getElementById("start").value=d.next_episode;}
 catch(e){out.textContent=e.message;}
}
async function checkAllNow(){
 try{
  const status=await api("/api/check-now",{method:"GET"});
  if(!status.active_count){say("سریال فعالی برای بررسی وجود ندارد.");return;}
  if(status.queued_count>0){say("درخواست قبلی هنوز در صف بررسی است؛ لطفاً تا پایان آن صبر کن.");return;}
  if(status.wait>0||status.remaining<=0){say(status.error);alert(status.error);return;}
  const message="بررسی فوری "+status.active_count+" سریال فعال در صف قرار می‌گیرد.\\n\\nبا تأیید، یک نوبت مصرف می‌شود.\\nسهمیه باقی‌مانده: "+status.remaining+" بار از ۳ بار\\nفاصله درخواست بعدی: ۱ ساعت\\nریست سهمیه: ساعت ۸ صبح تهران\\n\\nتأیید می‌کنی؟";
  if(!confirm(message))return;
  say("درخواست بررسی فوری ثبت شد...");
  const d=await api("/api/check-now",{method:"POST",body:JSON.stringify({confirmed:true})});say(d.message||"درخواست بررسی در صف قرار گرفت.");
 }catch(e){say(e.message);alert(e.message)}
}
async function loadSuggestions(){
 document.getElementById("suggestionsCard").classList.remove("hidden");
 document.getElementById("addCard").classList.add("hidden");document.getElementById("listCard").classList.add("hidden");document.getElementById("settingsCard").classList.add("hidden");
 const box=document.getElementById("suggestionsList");box.textContent="در حال دریافت پیشنهادها...";
 try{
  const d=await api("/api/suggestions");box.replaceChildren();
  if(!d.suggestions?.length){box.textContent="فعلاً پیشنهادی ثبت نشده است.";return;}
  box.className="suggestion-grid";
  for(const s of d.suggestions){
   const el=document.createElement("div");el.className="suggestion-card";
   if(s.poster_url||s.has_poster){const img=document.createElement("img");img.loading="lazy";img.alt="پوستر "+s.name;img.src=s.poster_url||("/api/suggestion-image/"+encodeURIComponent(s.id));img.onerror=()=>{api("/api/suggestion-image-error",{method:"POST",body:JSON.stringify({suggestion_id:s.id})}).catch(()=>{});img.style.display="none";};el.append(img);}
   const b=document.createElement("b");b.textContent=s.name;
   const meta=document.createElement("div");meta.className="suggested-by";meta.textContent="👤 پیشنهاد از: "+(s.suggested_by||"مدیر");
   const add=document.createElement("button");add.type="button";add.className="success";add.textContent="＋ اضافه کردن به سریال‌های من";add.style.fontSize="11px";
   add.addEventListener("click",async()=>{
    add.disabled=true;add.textContent="در حال افزودن...";
    try{
     await api("/api/suggestions/"+encodeURIComponent(s.id)+"/add",{method:"POST",body:JSON.stringify({})});
     alert("✅ سریال «"+s.name+"» به فهرست سریال‌های شما اضافه شد و پیگیری آن فعال است.");
     await loadSuggestions();
    }catch(e){
     let msg=e.message||"خطا در افزودن سریال";
     if(e.status===409 && e.data?.reason==="similar_name"){
      const existing=e.data.existing_name||"سریالی با نام مشابه";
      if(confirm("⚠️ احتمال تکراری بودن سریال\\n\\nپیشنهاد «"+s.name+"» با لینک متفاوت، نامی مشابه سریال «"+existing+"» دارد که قبلاً در فهرست شما ثبت شده است.\\n\\nممکن است همان سریال یا نسخه متفاوتی باشد.\\n\\nآیا با وجود این شباهت، می‌خواهید اضافه‌اش کنید؟")){
       try{await api("/api/suggestions/"+encodeURIComponent(s.id)+"/add",{method:"POST",body:JSON.stringify({force_similar:true})});alert("✅ سریال «"+s.name+"» اضافه شد.");await loadSuggestions();return;}
       catch(second){msg=second.message||msg;}
      }else{msg="افزودن سریال لغو شد؛ هیچ تغییری اعمال نشد.";}
     }else if(e.status===409 && e.data?.reason==="duplicate_link"){
      msg="⚠️ این سریال قبلاً در فهرست «سریال‌های من» شما ثبت شده است.\\n\\nسریال ثبت‌شده: «"+(e.data.existing_name||"نامشخص")+"»\\n\\nدلیل: لینک مستقیم این پیشنهاد با لینک سریال ثبت‌شده یکسان است؛ بنابراین دوباره اضافه نشد.";
     }
     alert(msg);say(msg);
    }finally{add.disabled=false;add.textContent="＋ اضافه کردن به سریال‌های من";add.style.fontSize="11px";}
   });
   if(d.is_admin){const editSug=document.createElement("button");editSug.type="button";editSug.className="alt";editSug.textContent="✏️ ویرایش پیشنهاد";editSug.addEventListener("click",async()=>{const name=prompt("نام سریال:",s.name);if(name===null)return;const pattern=prompt("الگوی لینک:",s.url_pattern);if(pattern===null)return;const auxiliary_url_pattern=prompt("الگوی لینک کمکی (برای حفظ فعلی، مقدار فعلی را نگه دار؛ برای حذف خالی بگذار):",s.auxiliary_url_pattern||"");if(auxiliary_url_pattern===null)return;const start=prompt("قسمت شروع:",String(s.start_episode));if(start===null)return;const until=prompt("پیگیری تا (۰ نامحدود):",String(s.follow_until));if(until===null)return;const poster=prompt("آدرس مستقیم پوستر جدید را وارد کن؛ برای حفظ پوستر فعلی خالی بگذار:","");if(poster===null)return;try{const body={name,url_pattern:pattern,auxiliary_url_pattern,start_episode:start,follow_until:until};if(poster.trim())body.poster_url=poster.trim();await api("/api/suggestions/"+encodeURIComponent(s.id),{method:"PUT",body:JSON.stringify(body)});say("اطلاعات پیشنهاد ویرایش شد.");await loadSuggestions();}catch(e){alert(e.message);}});el.append(editSug);}
   const del=document.createElement("button");del.type="button";del.className="delete-suggest";del.textContent="🗑 پیشنهاد حذف";del.addEventListener("click",async()=>{const reason=prompt("اگر دلیل یا توضیحی برای مدیر داری بنویس:","");if(reason===null)return;try{await api("/api/suggestion-requests",{method:"POST",body:JSON.stringify({request_type:"delete",suggestion_id:s.id,user_message:reason})});alert("درخواست حذف برای مدیر ارسال شد.");}catch(e){alert(e.message);}});
   const heading=document.createElement("div");heading.style.display="flex";heading.style.alignItems="center";heading.style.justifyContent="space-between";heading.style.gap="8px";heading.append(b,add);el.append(heading,meta);if(s.notice_text){const notice=document.createElement("div");notice.className="notice";notice.style.color=s.notice_color||"#60a5fa";notice.textContent=s.notice_text;el.append(notice);}el.append(del);box.append(el);
  }
 }catch(e){box.textContent=e.message;say(e.message);}
}
async function createUserSuggestion(){
 const name=prompt("نام سریال پیشنهادی را وارد کن:");if(name===null)return;
 const url_pattern=prompt("الگوی لینک مستقیم را وارد کن (شماره قسمت با ستاره):");if(url_pattern===null)return;
 const startText=prompt("شماره قسمت شروع:","1");if(startText===null)return;
 const untilText=prompt("پیگیری تا کدام قسمت؟ عدد ۰ یعنی نامحدود:","0");if(untilText===null)return;
 const poster_url=prompt("آدرس مستقیم پوستر را وارد کن؛ اگر نمی‌خواهی، خالی بگذار تا عکس پیش‌فرض استفاده شود:","");if(poster_url===null)return;
 const user_message=prompt("پیام اختیاری برای مدیر (در صورت نداشتن خالی بگذار):","");if(user_message===null)return;
 const show_name=confirm("می‌خواهی پیشنهاد با نام کاربری تلگرامت ثبت شود؟\\n\\nتأیید = نمایش نام کاربری\\nلغو = نمایش «کاربر مهمان»");
 try{await api("/api/suggestion-requests",{method:"POST",body:JSON.stringify({request_type:"add",name,url_pattern,start_episode:startText,follow_until:untilText,poster_url,user_message,show_name})});alert("درخواست پیشنهاد سریال برای مدیر ارسال شد.");}
 catch(e){alert(e.message||"ارسال درخواست ناموفق بود.");}
}
async function showSettings(){
 document.getElementById("settingsCard").classList.remove("hidden");
 document.getElementById("addCard").classList.add("hidden");document.getElementById("listCard").classList.add("hidden");document.getElementById("suggestionsCard").classList.add("hidden");
 try{const d=await api("/api/settings");document.getElementById("checkTime").value=d.settings.check_time;document.getElementById("txtTime").value=d.settings.txt_time;document.getElementById("txtDay").value=String(d.settings.txt_day??4);document.getElementById("dailyEnabled").checked=!!d.settings.daily_enabled;document.getElementById("notifyEnabled").checked=!!d.settings.notify_enabled;document.getElementById("txtEnabled").checked=!!d.settings.txt_enabled;document.getElementById("autoStopWeeks").value=String(d.settings.auto_stop_weeks||3);say("تنظیمات بارگذاری شد.");}catch(e){say(e.message)}
}
async function saveSettings(){
 const check_time=document.getElementById("checkTime").value,txt_time=document.getElementById("txtTime").value,txt_day=Number(document.getElementById("txtDay").value);
 const toMin=t=>Number(t.slice(0,2))*60+Number(t.slice(3,5));
 if(!check_time||!txt_time||toMin(txt_time)<toMin(check_time)+60){alert("ساعت ارسال TXT باید از پایان بازه یک‌ساعته بررسی روزانه زودتر نباشد.");return;}
 try{await api("/api/settings",{method:"PUT",body:JSON.stringify({check_time,txt_time,txt_day,daily_enabled:document.getElementById("dailyEnabled").checked,notify_enabled:document.getElementById("notifyEnabled").checked,txt_enabled:document.getElementById("txtEnabled").checked,auto_stop_weeks:Number(document.getElementById("autoStopWeeks").value)})});say("تنظیمات ذخیره شد.");}catch(e){say(e.message);alert(e.message)}
}
async function loadSeries(){
 document.getElementById("listCard").classList.remove("hidden");document.getElementById("addCard").classList.add("hidden");document.getElementById("settingsCard").classList.add("hidden");document.getElementById("suggestionsCard").classList.add("hidden");
 const box=document.getElementById("list");box.textContent="در حال دریافت...";
 try{const d=await api("/api/series");box.replaceChildren();
 if(!d.series.length){box.textContent="هنوز سریالی ثبت نکردی.";return}
 const activeCount=d.series.filter(x=>x.is_active).length;
 const summary=document.createElement("div");summary.className="hint";summary.textContent="سریال فعال: "+activeCount+" از ۲۰ | تعداد کل ثبت‌شده: "+d.series.length;box.append(summary);
 for(const s of d.series){
  const el=document.createElement("div");el.className="item";
  const b=document.createElement("b");b.textContent=s.name;
  const p=document.createElement("div");p.className="muted";p.textContent="شروع: قسمت "+s.start_episode+" | قسمت پیگیری: "+Number(s.next_episode||s.start_episode)+" | تا: "+(s.follow_until||"نامحدود")+" | لینک کمکی: "+(s.auxiliary_url_pattern?"ثبت‌شده":"ندارد")+" | ثبت: "+jalaliDateDisplay(s.created_at)+" | آخرین بررسی: "+jalaliDateTimeDisplay(s.last_checked_at)+" | وضعیت: "+(s.is_active?"در حال پیگیری":"متوقف‌شده");p.className="muted "+(s.is_active?"status-active":"status-stopped");
  const actions=document.createElement("div");actions.className="actions";
  const edit=document.createElement("button");edit.type="button";edit.className="alt";edit.textContent="✏️ ویرایش";edit.addEventListener("click",()=>editSeries(s));
  const toggle=document.createElement("button");toggle.type="button";toggle.className=s.is_active?"warning":"success";toggle.textContent=s.is_active?"⏸️ توقف دستی":"▶️ فعال‌سازی مجدد";toggle.addEventListener("click",()=>s.is_active?manualStopSeries(s):reactivateSeries(s));
  const share=document.createElement("button");share.type="button";share.className="alt";share.textContent="🔗 اشتراک‌گذاری";share.addEventListener("click",()=>shareSeries(s));
  const del=document.createElement("button");del.type="button";del.className="danger";del.textContent="🗑️ حذف";del.addEventListener("click",()=>deleteSeries(s));
  actions.append(edit,toggle,share,del);el.append(b,p,actions);box.append(el);
 }
 }catch(e){box.textContent=e.message;say(e.message)}
}
document.getElementById("showAddButton").addEventListener("click",showAdd);
document.getElementById("loadSeriesButton").addEventListener("click",loadSeries);
document.getElementById("loadSuggestionsButton").addEventListener("click",loadSuggestions);
document.getElementById("userSuggestButton").addEventListener("click",createUserSuggestion);
document.getElementById("showSettingsButton").addEventListener("click",showSettings);
document.getElementById("checkPatternButton").addEventListener("click",checkPatternNow);
document.getElementById("saveSettingsButton").addEventListener("click",saveSettings);
document.getElementById("checkAllButton").addEventListener("click",checkAllNow);
document.getElementById("cancelEdit").addEventListener("click",cancelEdit);
document.getElementById("addAuxPatternToggle").addEventListener("click",()=>{document.getElementById("auxPatternWrap").classList.remove("hidden");document.getElementById("addAuxPatternToggle").classList.add("hidden");document.getElementById("auxPattern").focus();});
document.querySelectorAll('input[type="number"]').forEach(el=>el.addEventListener("input",()=>{el.value=el.value.replace(/[۰-۹]/g,d=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g,d=>String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));}));
document.getElementById("form").addEventListener("submit",async e=>{
 e.preventDefault();say(editingId===null?"در حال ذخیره...":"در حال ذخیره تغییرات...");
 const latinDigits=v=>String(v||"").replace(/[۰-۹]/g,d=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g,d=>String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
 const payload={name:document.getElementById("name").value.trim(),url_pattern:document.getElementById("pattern").value.trim(),start_episode:Number(latinDigits(document.getElementById("start").value)),follow_until:Number(latinDigits(document.getElementById("until").value)),auxiliary_url_pattern:document.getElementById("auxPattern").value.trim()};
 try{
  const path=editingId===null?"/api/series":"/api/series/"+encodeURIComponent(editingId);
  const saved=await api(path,{method:editingId===null?"POST":"PUT",body:JSON.stringify(payload)});
  if(editingId===null && document.getElementById("shareSuggestion").checked && saved?.id){await api("/api/suggestions/from-series",{method:"POST",body:JSON.stringify({series_id:saved.id})});}
  say(editingId===null?"سریال ذخیره شد.":"تغییرات ذخیره شد.");cancelEdit();await loadSeries();
 }catch(err){say(err.message)}
});
if(!initData)say("تلگرام اطلاعات احراز هویت را به این صفحه نفرستاده است. دکمه منو باید از نوع Web App باشد.");
const requestedView=new URLSearchParams(location.search).get("view");
if(requestedView==="add")showAdd();else if(requestedView==="list")loadSeries();else if(requestedView==="settings")showSettings();
window.__diagLog?.("اسکریپت اصلی مینی‌اپ تا انتها اجرا شد؛ اتصال اولیه دکمه‌ها انجام شد.");
</script></body></html>`;

const enc = new TextEncoder();
const MAX_EPISODES_PER_RUN = 5;
// No global user cap. Per-user active series limit remains enforced below.
const MAX_ACTIVE_SERIES_PER_USER = 20;
const IMMEDIATE_DAILY_LIMIT = 3;
const IMMEDIATE_COOLDOWN_SECONDS = 3600;

async function hmac(keyBytes, message) {
  const key = await crypto.subtle.importKey("raw", keyBytes, {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
}
function toHex(bytes) { return Array.from(bytes, b=>b.toString(16).padStart(2,"0")).join(""); }

async function validateTelegramData(initData, token) {
  if (!initData) return {ok:false, reason:"missing"};
  if (!token || !String(token).trim()) return {ok:false, reason:"no_token"};
  const params = new URLSearchParams(initData);
  const receivedHash = (params.get("hash") || "").toLowerCase();
  const authDate = Number(params.get("auth_date") || 0);
  if (!receivedHash) return {ok:false, reason:"no_hash"};
  if (!authDate || Math.abs(Date.now()/1000-authDate) > 86400) return {ok:false, reason:"expired"};
  params.delete("hash");
  // Keep every other initData field (including signature) in the HMAC check string.
  const checkString = Array.from(params.entries())
    .sort((a,b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)
    .map(([k,v]) => `${k}=${v}`).join("\n");
  const secretKey = await hmac(enc.encode("WebAppData"), String(token).trim());
  const calculatedHash = toHex(await hmac(secretKey, checkString));
  if (calculatedHash.length !== receivedHash.length) return {ok:false, reason:"bad_hash"};
  let mismatch = 0;
  for (let i=0; i<calculatedHash.length; i++) mismatch |= calculatedHash.charCodeAt(i) ^ receivedHash.charCodeAt(i);
  if (mismatch !== 0) return {ok:false, reason:"bad_hash"};
  try {
    const user = JSON.parse(params.get("user") || "null");
    if (!user || !user.id) return {ok:false, reason:"no_user"};
    return {ok:true, user};
  } catch { return {ok:false, reason:"bad_user"}; }
}
function authMessage(reason) {
  const messages = {
    missing:"اطلاعات initData به سرور ربات نرسیده. مینی‌اپ را از دکمه Menu در چت ربات باز کن.",
    no_token:"Secret با نام BOT_TOKEN در سرور ربات پیدا نشد.",
    no_hash:"داده تلگرام فاقد امضای hash است. Mini App را از دکمه Web App ربات باز کن.",
    expired:"اطلاعات ورود تلگرام منقضی شده. Mini App را کامل ببند و دوباره از ربات باز کن.",
    bad_hash:"امضای initData با BOT_TOKEN مطابقت ندارد. مطمئن شو BOT_TOKEN متعلق به همین رباتی است که Mini App را باز می‌کند.",
    no_user:"اطلاعات کاربر در initData وجود ندارد.",
    bad_user:"اطلاعات کاربر تلگرام قابل خواندن نیست."
  };
  return messages[reason] || "احراز هویت تلگرام ناموفق بود.";
}

let schemaReady = false;
let schemaInitPromise = null;
async function ensureSchema(env) {
  if(schemaReady)return;
  if(schemaInitPromise){await schemaInitPromise;return;}
  schemaInitPromise=(async()=>{
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS tracked_series (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    telegram_id TEXT NOT NULL,
    name TEXT NOT NULL,
    url_pattern TEXT NOT NULL,
    start_episode INTEGER NOT NULL DEFAULT 1,
    follow_until INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`).run();
  const info = await env.DB.prepare("PRAGMA table_info(tracked_series)").all();
  const columns = new Set((info.results || []).map(x => x.name));
  if (!columns.has("auxiliary_url_pattern")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN auxiliary_url_pattern TEXT").run();
  if (!columns.has("next_episode")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN next_episode INTEGER NOT NULL DEFAULT 0").run();
  if (!columns.has("is_active")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1").run();
  if (!columns.has("last_checked_at")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN last_checked_at TEXT").run();
  if (!columns.has("last_scheduled_check_date")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN last_scheduled_check_date TEXT").run();
  if (!columns.has("last_episode_found_at")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN last_episode_found_at TEXT").run();
  if (!columns.has("manual_stop_count")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN manual_stop_count INTEGER NOT NULL DEFAULT 0").run();
  if (!columns.has("manual_stop_window_start")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN manual_stop_window_start TEXT").run();
  if (!columns.has("manual_stop_prev_at")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN manual_stop_prev_at TEXT").run();
  if (!columns.has("manual_stop_last_at")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN manual_stop_last_at TEXT").run();
  if (!columns.has("reactivation_locked_until")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN reactivation_locked_until TEXT").run();
  if (!columns.has("stop_reason")) await env.DB.prepare("ALTER TABLE tracked_series ADD COLUMN stop_reason TEXT").run();
  await env.DB.prepare("UPDATE tracked_series SET next_episode=start_episode WHERE next_episode=0").run();
  await env.DB.prepare("UPDATE tracked_series SET last_episode_found_at=CURRENT_TIMESTAMP WHERE last_episode_found_at IS NULL").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_tracked_series_owner ON tracked_series(telegram_id)").run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS tracked_episodes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    series_id INTEGER NOT NULL,
    telegram_id TEXT NOT NULL,
    series_name TEXT NOT NULL,
    episode INTEGER NOT NULL,
    url TEXT NOT NULL,
    size_bytes INTEGER,
    detected_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    message_sent INTEGER NOT NULL DEFAULT 0,
    txt_sent INTEGER NOT NULL DEFAULT 0,
    tracking_ended INTEGER NOT NULL DEFAULT 0,
    auxiliary_url TEXT,
    UNIQUE(series_id, episode)
  )`).run();
  const episodeInfo=await env.DB.prepare("PRAGMA table_info(tracked_episodes)").all();const episodeCols=new Set((episodeInfo.results||[]).map(x=>x.name));if(!episodeCols.has("auxiliary_url"))await env.DB.prepare("ALTER TABLE tracked_episodes ADD COLUMN auxiliary_url TEXT").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_tracked_episodes_delivery ON tracked_episodes(telegram_id,message_sent,txt_sent)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS user_settings (telegram_id TEXT PRIMARY KEY, check_time TEXT NOT NULL DEFAULT '14:00', txt_time TEXT NOT NULL DEFAULT '20:00', daily_enabled INTEGER NOT NULL DEFAULT 1, notify_enabled INTEGER NOT NULL DEFAULT 1, txt_enabled INTEGER NOT NULL DEFAULT 1, last_check_date TEXT, last_txt_date TEXT, txt_day INTEGER NOT NULL DEFAULT 4, last_txt_week TEXT, auto_stop_weeks INTEGER NOT NULL DEFAULT 3, immediate_count INTEGER NOT NULL DEFAULT 0, immediate_day TEXT, immediate_last_at INTEGER, spam_window_start INTEGER, spam_count INTEGER NOT NULL DEFAULT 0, spam_strikes INTEGER NOT NULL DEFAULT 0, spam_blocked_until INTEGER, last_pattern_check_at INTEGER)").run();
  const settingsInfo=await env.DB.prepare("PRAGMA table_info(user_settings)").all();
  const settingsColumns=new Set((settingsInfo.results||[]).map(x=>x.name));
  const settingsMigrations={txt_day:"INTEGER NOT NULL DEFAULT 4",last_txt_week:"TEXT",auto_stop_weeks:"INTEGER NOT NULL DEFAULT 3",immediate_count:"INTEGER NOT NULL DEFAULT 0",immediate_day:"TEXT",immediate_last_at:"INTEGER",spam_window_start:"INTEGER",spam_count:"INTEGER NOT NULL DEFAULT 0",spam_strikes:"INTEGER NOT NULL DEFAULT 0",spam_blocked_until:"INTEGER",last_pattern_check_at:"INTEGER"};
  for(const [name,type] of Object.entries(settingsMigrations))if(!settingsColumns.has(name))await env.DB.prepare(`ALTER TABLE user_settings ADD COLUMN ${name} ${type}`).run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS immediate_queue (id INTEGER PRIMARY KEY AUTOINCREMENT, telegram_id TEXT NOT NULL, series_id INTEGER NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, attempts INTEGER NOT NULL DEFAULT 0, UNIQUE(telegram_id,series_id))").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_immediate_queue_order ON immediate_queue(created_at,id)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS immediate_failures (telegram_id TEXT NOT NULL, series_id INTEGER NOT NULL, series_name TEXT NOT NULL, episode INTEGER NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(telegram_id,series_id))").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS bot_prompts (telegram_id TEXT NOT NULL, chat_id TEXT NOT NULL, message_id INTEGER NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(telegram_id,chat_id,message_id))").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS bot_wizard_state (telegram_id TEXT PRIMARY KEY, state_json TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS membership_gate (telegram_id TEXT PRIMARY KEY, prompted INTEGER NOT NULL DEFAULT 0)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS series_shares (token TEXT PRIMARY KEY, owner_telegram_id TEXT NOT NULL, series_snapshot TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_series_shares_expiry ON series_shares(expires_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS series_share_claims (token TEXT NOT NULL, telegram_id TEXT NOT NULL, claimed_at INTEGER NOT NULL, series_id INTEGER, PRIMARY KEY(token,telegram_id))").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS admin_series_suggestions (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, url_pattern TEXT NOT NULL, start_episode INTEGER NOT NULL DEFAULT 1, follow_until INTEGER NOT NULL DEFAULT 0, created_by TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_admin_suggestions_created ON admin_series_suggestions(created_at DESC,id DESC)").run();
  const sugInfo=await env.DB.prepare("PRAGMA table_info(admin_series_suggestions)").all();
  const sugCols=new Set((sugInfo.results||[]).map(x=>x.name));
  const sugMigrations={auxiliary_url_pattern:"TEXT",poster_url:"TEXT",poster_file_id:"TEXT",poster_key:"TEXT",notice_text:"TEXT",notice_color:"TEXT",suggested_by:"TEXT"};
  for(const [name,type] of Object.entries(sugMigrations))if(!sugCols.has(name))await env.DB.prepare(`ALTER TABLE admin_series_suggestions ADD COLUMN ${name} ${type}`).run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS suggestion_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, requester_id TEXT NOT NULL, requester_username TEXT, requester_name TEXT, request_type TEXT NOT NULL, suggestion_id INTEGER, name TEXT, url_pattern TEXT, start_episode INTEGER, follow_until INTEGER, user_message TEXT, status TEXT NOT NULL DEFAULT 'pending', admin_message TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, reviewed_at TEXT)").run();
  const reqInfo=await env.DB.prepare("PRAGMA table_info(suggestion_requests)").all();
  const reqCols=new Set((reqInfo.results||[]).map(x=>x.name));
  const reqMigrations={poster_url:"TEXT",requester_display:"TEXT"};
  for(const [name,type] of Object.entries(reqMigrations))if(!reqCols.has(name))await env.DB.prepare(`ALTER TABLE suggestion_requests ADD COLUMN ${name} ${type}`).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_suggestion_requests_status ON suggestion_requests(status,created_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS blocked_users (telegram_id TEXT PRIMARY KEY, reason TEXT NOT NULL, blocked_by TEXT NOT NULL, blocked_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, unblocked_at TEXT, unblock_message TEXT)").run();
  await env.DB.prepare("INSERT OR IGNORE INTO user_settings (telegram_id) SELECT DISTINCT telegram_id FROM tracked_series").run();
  })();
  try{await schemaInitPromise;schemaReady=true;}catch(error){schemaInitPromise=null;throw error;}
}
async function getMembershipConfig(env){
 const raw=String(env.CHANNEL_EJBARI||"").trim();
 if(!raw)return {channel:"",enabled:false};
 const cleaned=raw.replace(/^https?:\/\/(www\.)?t\.me\//i,"").replace(/^@/,"").replace(/\/$/,"");
 const channel=cleaned.startsWith("-100")?cleaned:"@"+cleaned;
 return {channel,enabled:true};
}
async function isTelegramMember(env,telegramId,channel){
 const result=await telegramCall(env,"getChatMember",{chat_id:channel, user_id:Number(telegramId)});
 return ["creator","administrator","member"].includes(result?.status) || (result?.status==="restricted" && result?.is_member===true);
}
async function sendMembershipPrompt(env,chatId,telegramId,force=false){
 const cfg=await getMembershipConfig(env);
 const row=await env.DB.prepare("SELECT prompted FROM membership_gate WHERE telegram_id=?").bind(String(telegramId)).first();
 if(!force && Number(row?.prompted||0)===1)return false;
 const channel=cfg.channel.replace(/^@/,"");
 await telegramCall(env,"sendMessage",{chat_id:chatId,text:"برای استفاده از ربات، ابتدا در کانال زیر عضو شو و بعد دکمه «عضو شدم» را بزن. تا تأیید عضویت، دسترسی ربات متوقف می‌ماند.",reply_markup:{inline_keyboard:[[{text:"📢 عضویت در کانال",url:`https://t.me/${channel}` }],[{text:"✅ عضو شدم؛ بررسی عضویت",callback_data:"check_membership"}]]}});
 await env.DB.prepare("INSERT INTO membership_gate (telegram_id,prompted) VALUES (?,1) ON CONFLICT(telegram_id) DO UPDATE SET prompted=1").bind(String(telegramId)).run();
 return true;
}
async function enforceMembershipForBot(env,chatId,telegramId){
 const cfg=await getMembershipConfig(env);
 if(!cfg.enabled || (env.ADMIN_ID && String(env.ADMIN_ID)===String(telegramId)))return true;
 let member=false;try{member=await isTelegramMember(env,telegramId,cfg.channel)}catch(e){console.error("Membership check failed",e?.message||e);}
 if(member){await env.DB.prepare("INSERT INTO membership_gate (telegram_id,prompted) VALUES (?,0) ON CONFLICT(telegram_id) DO UPDATE SET prompted=0").bind(String(telegramId)).run();return true;}
 await sendMembershipPrompt(env,chatId,telegramId,false);return false;
}
async function getBotUsername(env){
 if(env.BOT_USERNAME)return String(env.BOT_USERNAME).replace(/^@/,"");
 const me=await telegramCall(env,"getMe",{});return me.username;
}
async function sendMainMenu(env,chatId,baseUrl){
 const appBase=String(env.APP_URL||baseUrl||"").replace(/\/$/,"");
 if(!appBase)throw new Error("APP_URL یا آدرس سرور ربات برای ساخت مینی‌اپ تنظیم نشده است.");
 // پاک‌کردن Reply Keyboard قدیمیِ باقی‌مانده در چت کاربر
 await telegramCall(env,"sendMessage",{chat_id:chatId,text:"سلام! 👋\n\nبه ربات پایش لینک مستقیم دانلود خوش اومدی. 🌟\n\nبرای ورود به برنامه، روی دکمه Menu کنار کادر پیام بزن.\n\n💡 برای مشاهده دستورات ربات، کافیه داخل کادر پیام، علامت / رو وارد کنی.",reply_markup:{remove_keyboard:true}});
 // تنظیم دکمه Menu برای بازکردن مستقیم Mini App
 await telegramCall(env,"setChatMenuButton",{chat_id:chatId,menu_button:{type:"web_app",text:"🔗 پایش لینک مستقیم دانلود",web_app:{url:appBase+"/app"}}});
}
async function getTelegramUser(request, env) {
  const initData = request.headers.get("X-Telegram-Init-Data") || "";
  const result = await validateTelegramData(initData, env.BOT_TOKEN);
  if (!result.ok) return {error:authMessage(result.reason)};
  await ensureSchema(env);
  const telegramId=String(result.user.id);
  if(!isAdmin(env,telegramId)){const blocked=await blockedMessage(env,telegramId);if(blocked)return {error:blocked,blocked:true};}
  const cfg=await getMembershipConfig(env);
  if(cfg.enabled && !(env.ADMIN_ID && String(env.ADMIN_ID)===telegramId)){
    let member=false;try{member=await isTelegramMember(env,telegramId,cfg.channel)}catch(e){console.error("Mini App membership check failed",e?.message||e);}
    if(!member){await sendMembershipPrompt(env,telegramId,telegramId,false);return {error:`برای استفاده از مینی‌اپ ابتدا در کانال ${cfg.channel} عضو شو و در ربات دکمه «عضو شدم» را بزن.`,membershipRequired:true};}
  }
  return {telegramId, firstName:result.user.first_name || "", username:result.user.username || ""};
}
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=UTF-8","cache-control":"no-store"}});}
function normalizeDigits(value){return String(value??"").replace(/[۰-۹]/g,d=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g,d=>String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));}
function numberValue(value){return Number(normalizeDigits(value));}
async function verifyPosterUrl(env,rawUrl,context="پوستر"){
 const candidate=String(rawUrl||env.SERYAL_PIC_DIF||"").trim();
 if(!candidate){await reportPosterFailure(env,context,"متغیر SERYAL_PIC_DIF خالی است.");return "";}
 try{
  const u=new URL(candidate);if(!["http:","https:"].includes(u.protocol)||!u.hostname||/^(localhost|127\.|10\.|192\.168\.|169\.254\.)/i.test(u.hostname))throw new Error("آدرس تصویر معتبر یا عمومی نیست.");
  const res=await fetch(u.toString(),{method:"GET",headers:{"Range":"bytes=0-64"}});
  const type=String(res.headers.get("content-type")||"").toLowerCase();
  if(!res.ok)throw new Error("سرور تصویر HTTP "+res.status+" برگرداند.");
  if(type && !type.startsWith("image/"))throw new Error("آدرس به‌جای تصویر، محتوای "+type+" برگرداند.");
  return u.toString();
 }catch(e){await reportPosterFailure(env,context,e?.message||"بارگذاری تصویر ناموفق بود.");return "";}
}
async function reportPosterFailure(env,context,reason){
 if(!env.ADMIN_ID)return;
 try{await telegramCall(env,"sendMessage",{chat_id:env.ADMIN_ID,text:`⚠️ خطا در بارگذاری پوستر (${context})\n\nعلت: ${reason}\n\nتنظیم Cloudflare: SERYAL_PIC_DIF`});}catch(e){console.error("Poster failure notification failed",e?.message||e);}
}
function validateAuxPattern(value){const p=String(value||"").trim();if(!p)return "";if(p.length>1000||!/^https?:\/\//i.test(p)||!p.includes("*"))throw new Error("الگوی لینک کمکی باید خالی باشد یا با http/https شروع شود و شامل ستاره باشد.");return p;}
function validateSeriesBody(body){
  const name=String(body?.name||"").trim(), pattern=String(body?.url_pattern||"").trim();
  const start=numberValue(body?.start_episode), until=numberValue(body?.follow_until);
  if(!name||name.length>120)return {error:"نام سریال را درست وارد کن."};
  if(!pattern||pattern.length>1000||!pattern.includes("*"))return {error:"الگوی لینک باید شامل ستاره باشد."};
  if(!/^https?:\/\//i.test(pattern))return {error:"لینک باید با http:// یا https:// شروع شود."};
  if(!Number.isInteger(start)||start<1||start>999999)return {error:"شماره قسمت شروع نامعتبر است."};
  if(!Number.isInteger(until)||until<0||until>999999||(until>0&&until<start))return {error:"شماره قسمت پایان نامعتبر است."};
  return {name,pattern,start,until};
}
function normalizeSeriesName(value){
 return String(value||"").normalize("NFKC").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064B-\u065F\u0670]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"").trim();
}
function normalizeSeriesPattern(value){
 try{
  const u=new URL(String(value||"").trim());u.hash="";u.hostname=u.hostname.toLowerCase();
  if((u.protocol==="https:"&&u.port==="443")||(u.protocol==="http:"&&u.port==="80"))u.port="";
  const ignored=/^(utm_.*|fbclid|gclid|yclid|ref|source)$/i;
  const kept=[...u.searchParams.entries()].filter(([k])=>!ignored.test(k)).sort((a,b)=>a[0].localeCompare(b[0])||a[1].localeCompare(b[1]));
  u.search="";for(const [k,v] of kept)u.searchParams.append(k,v);
  if(u.pathname.length>1)u.pathname=u.pathname.replace(/\/+$/g,"");
  return u.toString();
 }catch{return String(value||"").trim().replace(/\s+/g,"");}
}
function similarSeriesName(a,b){
 const x=normalizeSeriesName(a),y=normalizeSeriesName(b);if(!x||!y)return false;if(x===y)return true;
 if(Math.min(x.length,y.length)>=5 && (x.includes(y)||y.includes(x)))return true;
 if(Math.min(x.length,y.length)<6)return false;
 let prev=Array.from({length:y.length+1},(_,i)=>i);
 for(let i=1;i<=x.length;i++){const cur=[i];for(let j=1;j<=y.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(x[i-1]===y[j-1]?0:1));prev=cur;}
 return prev[y.length]<=Math.max(1,Math.floor(Math.max(x.length,y.length)*0.12));
}
function isAdmin(env,telegramId){return !!env.ADMIN_ID && String(env.ADMIN_ID)===String(telegramId);}
async function getBlockedUser(env,telegramId){return await env.DB.prepare("SELECT telegram_id,reason,blocked_at FROM blocked_users WHERE telegram_id=? AND unblocked_at IS NULL").bind(String(telegramId)).first();}
async function blockedMessage(env,telegramId){const row=await getBlockedUser(env,telegramId);return row?`⛔ دسترسی شما به ربات مسدود شده است.\n\nدلیل: ${row.reason}\n\nبرای پیگیری با مدیر ربات تماس بگیرید.`:null;}
async function deleteSuggestionRecord(env,id){
 const row=await env.DB.prepare("SELECT id,poster_key FROM admin_series_suggestions WHERE id=?").bind(Number(id)).first();
 if(!row)return null;
 if(row.poster_key&&env.SUGGESTION_IMAGES){try{await env.SUGGESTION_IMAGES.delete(row.poster_key);}catch(e){console.error("Suggestion image delete failed",e?.message||e);}}
 await env.DB.prepare("DELETE FROM admin_series_suggestions WHERE id=?").bind(Number(id)).run();
 return row;
}
async function sendRequestToAdmin(env,requestId){
 const r=await env.DB.prepare("SELECT * FROM suggestion_requests WHERE id=?").bind(Number(requestId)).first();
 if(!r||!env.ADMIN_ID)return;
 const type=r.request_type==="add"?"درخواست افزودن پیشنهاد":"درخواست حذف پیشنهاد";
 const info=r.request_type==="add"?`عنوان: ${r.name}\nالگوی لینک: ${r.url_pattern}\nشروع: ${r.start_episode}\nپیگیری تا: ${Number(r.follow_until)===0?"نامحدود":r.follow_until}\nپوستر: ${r.poster_url||"ثبت نشده"}\nنام نمایشی: ${r.requester_display||"کاربر مهمان"}`:`پیشنهاد انتخاب‌شده: #${r.suggestion_id} — ${r.name||""}`;
 const who=`کاربر: ${r.requester_name||"بدون نام"} ${r.requester_username?"(@"+r.requester_username+")":""}\nآیدی عددی: ${r.requester_id}`;
 const note=r.user_message?`\n\nپیام کاربر: ${r.user_message}`:"\n\nپیام کاربر: ندارد";
 await telegramCall(env,"sendMessage",{chat_id:env.ADMIN_ID,text:`📩 ${type} #${r.id}\n\n${info}\n\n${who}${note}\n\nیکی از گزینه‌ها را انتخاب کن:`,reply_markup:{inline_keyboard:[[{text:"✅ تأیید",callback_data:`sreq:${r.id}:approve`},{text:"❌ رد",callback_data:`sreq:${r.id}:reject`}],[{text:"🚫 بلاک کاربر",callback_data:`sreq:${r.id}:block`}]]}});
}
async function finishSuggestionReview(env,adminId,requestId,decision,adminMessage=""){
 const r=await env.DB.prepare("SELECT * FROM suggestion_requests WHERE id=? AND status='pending'").bind(Number(requestId)).first();
 if(!r)return {ok:false,error:"این درخواست قبلاً بررسی شده یا وجود ندارد."};
 let resultText="";
 if(decision==="approve"){
  if(r.request_type==="add"){
   const duplicate=await env.DB.prepare("SELECT id,name FROM admin_series_suggestions WHERE name=? OR url_pattern=?").bind(r.name,r.url_pattern).first();
   if(duplicate)return {ok:false,error:`این پیشنهاد قبلاً ثبت شده است: ${duplicate.name}`};
   await env.DB.prepare("INSERT INTO admin_series_suggestions (name,url_pattern,start_episode,follow_until,created_by,poster_url,suggested_by) VALUES (?,?,?,?,?,?,?)").bind(r.name,r.url_pattern,Number(r.start_episode),Number(r.follow_until),String(adminId),r.poster_url||null,r.requester_display||"کاربر مهمان").run();
   resultText="پیشنهاد شما تأیید و در فهرست عمومی منتشر شد. ✅";
  }else{
   const deleted=await deleteSuggestionRecord(env,r.suggestion_id);
   if(!deleted)return {ok:false,error:"این پیشنهاد دیگر وجود ندارد؛ درخواست حذف انجام نشد."};
   resultText="درخواست حذف شما تأیید شد و پیشنهاد از فهرست عمومی حذف شد. ✅";
  }
  await env.DB.prepare("UPDATE suggestion_requests SET status='approved',admin_message=?,reviewed_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'").bind(adminMessage,Number(requestId)).run();
 }else if(decision==="reject"){
  resultText="درخواست شما توسط مدیر تأیید نشد. ❌";
  await env.DB.prepare("UPDATE suggestion_requests SET status='rejected',admin_message=?,reviewed_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'").bind(adminMessage,Number(requestId)).run();
 }else return {ok:false,error:"تصمیم نامعتبر است."};
 const suffix=adminMessage?`\n\nپیام مدیر: ${adminMessage}`:"";
 await telegramCall(env,"sendMessage",{chat_id:r.requester_id,text:resultText+suffix}).catch(e=>console.error("Requester notification failed",e?.message||e));
 return {ok:true};
}
async function canRegisterSeries(env,telegramId,activate=true){
 const id=String(telegramId);
 const existing=await env.DB.prepare("SELECT telegram_id FROM user_settings WHERE telegram_id=?").bind(id).first();
 if(!existing){
  await env.DB.prepare("INSERT OR IGNORE INTO user_settings (telegram_id) VALUES (?)").bind(id).run();
 }
 if(activate){
  const active=await env.DB.prepare("SELECT COUNT(*) AS n FROM tracked_series WHERE telegram_id=? AND is_active=1").bind(id).first();
  if(Number(active?.n||0)>=MAX_ACTIVE_SERIES_PER_USER)return {ok:false,error:`حداکثر ${MAX_ACTIVE_SERIES_PER_USER} سریال می‌تواند هم‌زمان فعال باشد. ابتدا یکی را متوقف کن.`};
 }
 return {ok:true};
}

async function quotaDayKey(){
 const parts=await tehranParts();
 if(parts.time>="08:00")return parts.date;
 const [y,m,d]=parts.date.split("-").map(Number);
 return new Date(Date.UTC(y,m-1,d)-86400000).toISOString().slice(0,10);
}
function formatRemaining(seconds){
 const n=Math.max(0,Math.ceil(seconds));
 const h=Math.floor(n/3600),m=Math.ceil((n%3600)/60);
 return h?`${h} ساعت و ${m} دقیقه`:m?`${m} دقیقه`:`کمتر از یک دقیقه`;
}
async function secondsUntilDailyReset(){
 const now=await tehranParts(),parts=now.time.split(":").map(Number);
 let minutes=8*60-(parts[0]*60+parts[1]);if(minutes<=0)minutes+=24*60;
 return minutes*60;
}
async function consumeImmediateQuota(env,telegramId){
 const now=Math.floor(Date.now()/1000),day=await quotaDayKey(),id=String(telegramId);
 const row=await env.DB.prepare("SELECT immediate_count,immediate_day,immediate_last_at FROM user_settings WHERE telegram_id=?").bind(id).first();
 const used=String(row?.immediate_day||"")===day?Number(row?.immediate_count||0):0;
 const remaining=Math.max(0,IMMEDIATE_DAILY_LIMIT-used);
 const wait=row?.immediate_last_at?Math.max(0,IMMEDIATE_COOLDOWN_SECONDS-(now-Number(row.immediate_last_at))):0;
 if(wait>0)return {ok:false,status:429,error:`برای بررسی فوری بعدی ${formatRemaining(wait)} صبر کن. سهمیه امروز: ${remaining} بار از ۳ بار باقی مانده. سهمیه ساعت ۸ صبح تهران شارژ می‌شود.`,remaining,wait};
 if(remaining<=0)return {ok:false,status:429,error:`سهمیه امروز تمام شده است؛ ۰ بار از ۳ بار باقی مانده. زمان تا شارژ مجدد ساعت ۸ صبح تهران: ${formatRemaining(await secondsUntilDailyReset())}.`,remaining:0,wait:0};
 const result=await env.DB.prepare(`UPDATE user_settings SET immediate_count=CASE WHEN immediate_day=? THEN immediate_count+1 ELSE 1 END, immediate_day=?, immediate_last_at=? WHERE telegram_id=? AND (immediate_day IS NULL OR immediate_day<>? OR immediate_count<3) AND (immediate_last_at IS NULL OR immediate_last_at<=?)`).bind(day,day,now,id,day,now-IMMEDIATE_COOLDOWN_SECONDS).run();
 if(!result.meta?.changes){
  const latest=await env.DB.prepare("SELECT immediate_count,immediate_day,immediate_last_at FROM user_settings WHERE telegram_id=?").bind(id).first();
  const latestUsed=String(latest?.immediate_day||"")===day?Number(latest?.immediate_count||0):0;
  const latestWait=latest?.immediate_last_at?Math.max(0,IMMEDIATE_COOLDOWN_SECONDS-(now-Number(latest.immediate_last_at))):0;
  return {ok:false,status:429,error:latestWait?`برای بررسی فوری بعدی ${formatRemaining(latestWait)} صبر کن. سهمیه باقی‌مانده: ${Math.max(0,3-latestUsed)} بار از ۳ بار. شارژ مجدد ساعت ۸ صبح تهران.`:`سهمیه امروز تمام شده است؛ ۰ بار از ۳ بار باقی مانده. زمان تا شارژ مجدد ساعت ۸ صبح تهران: ${formatRemaining(await secondsUntilDailyReset())}.`,remaining:Math.max(0,3-latestUsed),wait:latestWait};
 }
 return {ok:true,remaining:remaining-1,day,acceptedAt:now};
}
async function enqueueImmediateSeries(env,telegramId,seriesRows,quota){
 await env.DB.prepare("DELETE FROM immediate_failures WHERE telegram_id=?").bind(String(telegramId)).run();
 try{
  for(const series of (seriesRows||[]))await env.DB.prepare("INSERT OR IGNORE INTO immediate_queue (telegram_id,series_id) VALUES (?,?)").bind(String(telegramId),series.id).run();
 }catch(error){
  await env.DB.prepare("DELETE FROM immediate_queue WHERE telegram_id=?").bind(String(telegramId)).run().catch(()=>{});
  await env.DB.prepare("UPDATE user_settings SET immediate_count=CASE WHEN immediate_day=? AND immediate_count>0 THEN immediate_count-1 ELSE immediate_count END,immediate_last_at=NULL WHERE telegram_id=? AND immediate_day=? AND immediate_last_at=?").bind(quota.day,String(telegramId),quota.day,quota.acceptedAt).run().catch(()=>{});
  throw error;
 }
}
async function enforceBotSpam(env,telegramId){
 const now=Math.floor(Date.now()/1000),id=String(telegramId);
 const row=await env.DB.prepare("SELECT spam_window_start,spam_count,spam_strikes,spam_blocked_until FROM user_settings WHERE telegram_id=?").bind(id).first();
 if(row?.spam_blocked_until && Number(row.spam_blocked_until)>now)return {blocked:true,silent:true,message:`به‌دلیل ارسال مکرر دستورها موقتاً مسدود شدی. زمان باقی‌مانده: ${formatRemaining(Number(row.spam_blocked_until)-now)}.`};
 const fresh=!row?.spam_window_start || now-Number(row.spam_window_start)>=10;
 const count=fresh?1:Number(row.spam_count||0)+1;
 if(count<5){
  await env.DB.prepare("UPDATE user_settings SET spam_window_start=?,spam_count=? WHERE telegram_id=?").bind(fresh?now:Number(row.spam_window_start),count,id).run();
  return {blocked:false};
 }
 const strikes=Number(row?.spam_strikes||0)+1;
 const duration=strikes===1?0:strikes===2?600:strikes===3?3600:86400;
 await env.DB.prepare("UPDATE user_settings SET spam_window_start=?,spam_count=0,spam_strikes=?,spam_blocked_until=? WHERE telegram_id=?").bind(now,strikes,duration?now+duration:null,id).run();
 if(duration===0)return {blocked:false,warning:true,message:"⚠️ لطفاً دستورها را پشت‌سرهم ارسال نکن. در صورت تکرار، دسترسی موقتاً مسدود می‌شود."};
 return {blocked:true,message:`به‌دلیل تکرار ارسال سریع دستورها، اجرای دستورها برای ${formatRemaining(duration)} متوقف شد.`};
}
function getManualStopCount(row,now=Date.now()){
 const last=row?.manual_stop_last_at?Date.parse(row.manual_stop_last_at):NaN;
 const previous=row?.manual_stop_prev_at?Date.parse(row.manual_stop_prev_at):NaN;
 const week=7*86400000;
 if(Number.isFinite(last)&&now-last<=week)return Number.isFinite(previous)&&now-previous<=week?3:2;
 return 1;
}
function nextManualStopTimestamps(row,now=Date.now()){
 const last=row?.manual_stop_last_at?Date.parse(row.manual_stop_last_at):NaN;
 const within=Number.isFinite(last)&&now-last<=7*86400000;
 return {count:getManualStopCount(row,now),prevAt:within?row.manual_stop_last_at:null,lastAt:new Date(now).toISOString()};
}
async function notifyStopped(env,telegramId,seriesId,name,reason){
 const text=reason==="auto"?`⏸ پیگیری «${name}» به‌دلیل پیدا نشدن قسمت جدید در مدت تعیین‌شده، خودکار متوقف شد.`:`⏸ پیگیری «${name}» به‌صورت دستی متوقف شد.`;
 await telegramCall(env,"sendMessage",{chat_id:telegramId,text,reply_markup:{inline_keyboard:[[{text:"▶️ فعال‌سازی مجدد",callback_data:`activate_series:${seriesId}`}]]}});
}
function commandParts(text){
  const trimmed=String(text||"").trim();
  const m=trimmed.match(/^\/([a-zA-Z0-9_]+)(?:@[a-zA-Z0-9_]+)?(?:\s+([\s\S]*))?$/);
  return m?{command:m[1].toLowerCase(),args:(m[2]||"").trim()}:null;
}
function parsePipeArgs(value,count){
  const parts=String(value||"").split("|").map(x=>x.trim());
  return parts.length===count && parts.every(Boolean)?parts:null;
}
function botHelpText(admin=false){
 const lines=[
  "🔗 دستورات پایش لینک مستقیم دانلود",
  "",
  "/add — ثبت سریال به‌صورت مرحله‌به‌مرحله",
  "ربات نام، الگوی لینک، قسمت شروع و محدوده پیگیری را جداگانه می‌پرسد.",
  "عدد پیگیری تا را ۰ بگذار تا نامحدود باشد.",
  "",
  "🎥 سریال‌های من",
  "/list — نمایش سریال‌های ثبت‌شده",
  "/edit — ویرایش مرحله‌به‌مرحله سریال",
  "/delete — حذف مرحله‌به‌مرحله با تأیید نهایی",
  "/stop — توقف مرحله‌به‌مرحله پیگیری (با تأیید)",
  "/activate — فعال‌سازی مجدد به‌صورت مرحله‌ای",
  "/cancel — لغو عملیات مرحله‌ای",
  "🔎 پیگیری و بررسی",
  "/check — بررسی فوری همه سریال‌های فعال و ارسال اعلان قسمت‌های جدید",
  "/settings — نمایش و تغییر تنظیمات زمان‌بندی و اعلان‌ها",
  "/check_pattern الگو | قسمت — بررسی ۱۰ لینک از شماره شروع برای پیدا کردن آخرین قسمت موجود",
  "/share شناسه — ساخت لینک اشتراک‌گذاری با اعتبار ۷ روز",
  "⭐ پیشنهادها",
  "/suggestions — نمایش پیشنهادهای مدیر برای همه کاربران",
  "/suggest_add — درخواست افزودن پیشنهاد برای مدیر",
  "/suggest_delete — درخواست حذف پیشنهاد برای مدیر",
  "/help — راهنما",
  "",
  "💡 برای لغو عملیات در هر مرحله، دستور /cancel رو ارسال کن.",
  "برای مدیریت کامل‌تر سریال‌هات، از مینی‌اپ استفاده کن.",
  "⚠️ برای عملکرد صحیح مینی‌اپ و جلوگیری از بروز خطا، لطفاً از فیلترشکن استفاده کن."
 ];
 if(admin) lines.push("", "🛠 دستورات مدیریتی (فقط مدیر):", "/suggest_add — ثبت پیشنهاد عمومی همراه پوستر و متن اطلاع‌رسانی.", "/suggest_list — نمایش فهرست پیشنهادهای ثبت‌شده.", "/suggest_edit — ویرایش مرحله‌ای پیشنهاد؛ در هر مرحله /skip مقدار فعلی را نگه می‌دارد.", "/suggest_delete شناسه — حذف پیشنهاد با تأیید؛ سریال‌های شخصی کاربران حذف نمی‌شوند.", "/block آیدی — مسدودسازی کاربر با ثبت دلیل.", "/blocked — نمایش کاربران مسدودشده.", "/unblock آیدی — رفع مسدودی کاربر و ارسال پیام اختیاری.");
 return lines.join("\n");
}
async function getWizardState(env,uid){
 const row=await env.DB.prepare("SELECT state_json FROM bot_wizard_state WHERE telegram_id=?").bind(String(uid)).first();
 if(!row)return null;try{return JSON.parse(row.state_json)}catch{return null;}
}
async function setWizardState(env,uid,state){
 await env.DB.prepare("INSERT INTO bot_wizard_state (telegram_id,state_json,updated_at) VALUES (?,?,CURRENT_TIMESTAMP) ON CONFLICT(telegram_id) DO UPDATE SET state_json=excluded.state_json,updated_at=CURRENT_TIMESTAMP").bind(String(uid),JSON.stringify(state)).run();
}
async function clearWizardState(env,uid){await env.DB.prepare("DELETE FROM bot_wizard_state WHERE telegram_id=?").bind(String(uid)).run();}
async function beginWizard(env,chatId,uid,kind){
 const prompts={suggest_add:"⭐ ثبت پیشنهاد جدید برای همه کاربران\n\nمرحله ۱ از ۴: نام سریال را وارد کن.",suggest_request_add:"📩 درخواست افزودن پیشنهاد\n\nمرحله ۱ از ۴: نام سریال را وارد کن.",suggest_request_delete:"📩 درخواست حذف پیشنهاد\n\nمرحله ۱ از ۲: شناسه پیشنهاد را وارد کن. برای دیدن شناسه‌ها /suggestions را بزن.",add:"📝 ثبت سریال جدید\n\nمرحله ۱ از ۴: نام سریال را وارد کن.",edit:"✏️ ویرایش سریال\n\nابتدا /list را ببین و شناسه سریال موردنظر را وارد کن.",delete:"🗑 حذف سریال\n\nشناسه سریالی را که می‌خواهی حذف کنی وارد کن.",stop:"⏸ توقف پیگیری\n\nشناسه سریالی را که می‌خواهی متوقف کنی وارد کن.",activate:"▶️ فعال‌سازی مجدد\n\nشناسه سریالی را که می‌خواهی فعال کنی وارد کن."};
 await setWizardState(env,uid,{kind,step:(kind==="add"||kind==="suggest_add"||kind==="suggest_request_add")?"name":"id",data:{}});
 await telegramCall(env,"sendMessage",{chat_id:chatId,text:prompts[kind]+"\n\nبرای لغو هر زمان /cancel را بفرست."});
}
async function handleWizardReply(msg,env){
 const uid=String(msg.from?.id||""),chatId=msg.chat.id;
 const state=await getWizardState(env,uid);if(!state)return false;
 const value=String(msg.text||"").trim();
 const numericValue=normalizeDigits(value);
 if(value==="/cancel"||value==="لغو") {await clearWizardState(env,uid);await telegramCall(env,"sendMessage",{chat_id:chatId,text:"عملیات لغو شد؛ هیچ تغییری اعمال نشد."});return true;}
 const ask=async(text)=>telegramCall(env,"sendMessage",{chat_id:chatId,text});
 if(state.kind==="suggest_add"||state.kind==="suggest_request_add"||state.kind==="suggest_request_delete"){
  const admin=isAdmin(env,uid);
  if(state.kind==="suggest_add"&&!admin){await clearWizardState(env,uid);await ask("این مسیر فقط برای مدیر فعال است.");return true;}
  if(state.kind!=="suggest_add"){
   const blocked=await blockedMessage(env,uid);if(blocked){await clearWizardState(env,uid);await ask(blocked);return true;}
  }
  if(state.kind==="suggest_request_delete"&&state.step==="id"){
   const id=numberValue(value);if(!Number.isSafeInteger(id)||id<1)return await ask("شناسه پیشنهاد معتبر نیست. دوباره وارد کن."),true;
   const row=await env.DB.prepare("SELECT id,name FROM admin_series_suggestions WHERE id=?").bind(id).first();if(!row)return await ask("پیشنهادی با این شناسه پیدا نشد. شناسه دیگری وارد کن."),true;
   state.data.suggestion_id=id;state.data.name=row.name;state.step="note";await setWizardState(env,uid,state);await ask("اگر توضیحی برای مدیر داری بنویس؛ مثلاً دلیل درخواست حذف.\nاگر توضیحی نداری، /skip را بفرست.");return true;
  }
  if(state.step==="name"){if(!value||value.length>120)return await ask("❌ نام معتبر نیست. نام سریال را دوباره وارد کن."),true;state.data.name=value;state.step="pattern";await setWizardState(env,uid,state);await ask("مرحله ۲ از ۴: الگوی لینک مستقیم را وارد کن. شماره قسمت را با ستاره مشخص کن؛ مثلاً:\nhttps://site.com/Series**.mp4");return true;}
  if(state.step==="pattern"){state.data.pattern=value;if(state.kind==="suggest_add"){state.step="aux_pattern";await setWizardState(env,uid,state);await ask("الگوی لینک کمکی را وارد کن؛ اگر ندارد /skip را بفرست.");}else{state.step="start";await setWizardState(env,uid,state);await ask("مرحله ۳ از ۴: شماره قسمت شروع را وارد کن.");}return true;}
  if(state.step==="aux_pattern"){try{state.data.auxiliary_url_pattern=validateAuxPattern(value==="/skip"?"":value);}catch(e){return await ask("❌ "+e.message+" دوباره وارد کن یا /skip بفرست."),true;}state.step="start";await setWizardState(env,uid,state);await ask("مرحله ۳ از ۴: شماره قسمت شروع را وارد کن.");return true;}
  if(state.step==="start"){const n=numberValue(value);if(!Number.isSafeInteger(n)||n<1)return await ask("❌ شماره قسمت باید عدد صحیح بزرگ‌تر از صفر باشد."),true;state.data.start=n;state.step="until";await setWizardState(env,uid,state);await ask("مرحله ۴ از ۴: پیگیری تا کدام قسمت ادامه پیدا کند؟ عدد ۰ یعنی نامحدود.");return true;}
  if(state.step==="until"){
   const n=numberValue(value);if(!Number.isSafeInteger(n)||n<0)return await ask("❌ عدد باید صفر یا یک عدد صحیح مثبت باشد."),true;
   const checked=validateSeriesBody({name:state.data.name,url_pattern:state.data.pattern,start_episode:state.data.start,follow_until:n});
   if(checked.error){state.step="pattern";await setWizardState(env,uid,state);await ask("❌ "+checked.error+"\nالگوی لینک را دوباره وارد کن.");return true;}
   const prior=await env.DB.prepare("SELECT id,name,url_pattern FROM admin_series_suggestions").all();
   const duplicate=(prior.results||[]).find(x=>normalizeSeriesPattern(x.url_pattern)===normalizeSeriesPattern(checked.pattern));
   if(duplicate){await clearWizardState(env,uid);await ask(`⚠️ این لینک قبلاً به‌عنوان پیشنهاد ثبت شده است: «${duplicate.name}»`);return true;}
   state.data.until=n;state.step="poster";await setWizardState(env,uid,state);
   await telegramCall(env,"sendMessage",{chat_id:chatId,text:"آدرس مستقیم پوستر را بفرست یا دکمه رد کردن را بزن تا عکس پیش‌فرض استفاده شود.",reply_markup:{inline_keyboard:[[{text:"⏭ رد کردن؛ استفاده از عکس پیش‌فرض",callback_data:"suggestposter:skip"}]]}});return true;
  }
  if(state.step==="poster"){
   const chosen=(value==="/skip"||value==="بدون تصویر")?"":value;
   if(chosen && !/^https?:\/\//i.test(chosen))return await ask("لطفاً آدرس مستقیم عکس را با http یا https بفرست یا دکمه رد کردن را بزن."),true;
   state.data.poster_url=await verifyPosterUrl(env,chosen,state.kind==="suggest_add"?"پیشنهاد مدیر":"پیشنهاد کاربر");
   if(state.kind==="suggest_add"){state.step="notice";await setWizardState(env,uid,state);state.data.notice_text="درحال پخش";state.data.notice_color="#4ade80";await setWizardState(env,uid,state);await ask("متن اطلاع‌رسانی را وارد کن؛ یا /skip را بفرست تا انتخاب کنی خالی بماند یا پیش‌فرض «درحال پخش» استفاده شود.");}
   else{state.step="note";await setWizardState(env,uid,state);await ask("اگر پیامی برای مدیر داری بنویس؛ مثلاً «از این سریال خوشم میاد». اگر توضیحی نداری /skip را بفرست.");}
   return true;
  }
  if(state.step==="notice"){
   if(value==="/skip"||value==="بدون اطلاع‌رسانی"){state.step="notice_skip_choice";await setWizardState(env,uid,state);await telegramCall(env,"sendMessage",{chat_id:chatId,text:"متن اطلاع‌رسانی چطور باشد؟",reply_markup:{inline_keyboard:[[{text:"خالی باشد",callback_data:"sugnotice:empty"}],[{text:"استفاده از پیش‌فرض «درحال پخش»",callback_data:"sugnotice:default"}]]}});return true;}state.data.notice_text=value.slice(0,300);state.step="color";await setWizardState(env,uid,state);
   await telegramCall(env,"sendMessage",{chat_id:chatId,text:"رنگ متن اطلاع‌رسانی را انتخاب کن:",reply_markup:{inline_keyboard:[[{text:"🔴 قرمز",callback_data:"sugcolor:red"},{text:"🟢 سبز",callback_data:"sugcolor:green"},{text:"🔵 آبی",callback_data:"sugcolor:blue"}],[{text:"🟠 نارنجی",callback_data:"sugcolor:orange"},{text:"🟣 بنفش",callback_data:"sugcolor:purple"},{text:"⚪ بدون رنگ",callback_data:"sugcolor:default"}]]}});return true;
  }
  if(state.step==="note"){
   state.data.user_message=(value==="/skip"||value==="بدون توضیح")?"":value.slice(0,1000);
   if(state.kind==="suggest_request_add"){
    state.step="display_name";await setWizardState(env,uid,state);
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:"می‌خواهی پیشنهاد با نام کاربری تلگرامت ثبت شود؟",reply_markup:{inline_keyboard:[[{text:"✅ بله، با نام خودم",callback_data:"sreqname:yes"},{text:"👤 خیر، کاربر مهمان",callback_data:"sreqname:no"}]]}});return true;
   }
   if(state.kind==="suggest_request_delete"){
    const ins=await env.DB.prepare("INSERT INTO suggestion_requests (requester_id,requester_username,requester_name,request_type,suggestion_id,name,user_message,requester_display) VALUES (?,?,?,?,?,?,?,?)").bind(uid,msg.from?.username||"",[msg.from?.first_name,msg.from?.last_name].filter(Boolean).join(" "),"delete",Number(state.data.suggestion_id),state.data.name,state.data.user_message,"کاربر مهمان").run();
    await clearWizardState(env,uid);await sendRequestToAdmin(env,ins.meta.last_row_id);await ask("✅ درخواست حذف پیشنهاد برای مدیر ارسال شد. پس از بررسی، نتیجه همراه پیام مدیر به تو اطلاع داده می‌شود.");return true;
   }
  }
 }
 if(state.kind==="suggest_edit"){
  if(!isAdmin(env,uid)){await clearWizardState(env,uid);await ask("این مسیر فقط برای مدیر فعال است.");return true;}
  if(state.step==="id") {const id=numberValue(value);if(!Number.isSafeInteger(id)||id<1)return await ask("شناسه پیشنهاد معتبر نیست؛ دوباره وارد کن."),true;const row=await env.DB.prepare("SELECT id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until FROM admin_series_suggestions WHERE id=?").bind(id).first();if(!row)return await ask("پیشنهادی با این شناسه پیدا نشد."),true;state.data={id,old:row,name:row.name,pattern:row.url_pattern,auxiliary_url_pattern:row.auxiliary_url_pattern||"",start:Number(row.start_episode),until:Number(row.follow_until)};state.step="name";await setWizardState(env,uid,state);await ask(`ویرایش پیشنهاد #${id} — ${row.name}\nنام فعلی: ${row.name}\nنام جدید را بفرست یا /skip برای حفظ مقدار فعلی.`);return true;}
  const fields={name:{label:"نام",next:"pattern",prompt:d=>`الگوی لینک فعلی: ${d.pattern}\nالگوی لینک جدید را بفرست یا /skip برای حفظ مقدار فعلی.`},pattern:{label:"الگوی لینک",next:"auxiliary",prompt:d=>`لینک کمکی فعلی: ${d.auxiliary_url_pattern||"ثبت نشده"}\nالگوی لینک کمکی جدید را بفرست یا /skip برای حفظ مقدار فعلی.`},auxiliary:{label:"لینک کمکی",next:"start",prompt:d=>`قسمت شروع فعلی: ${d.start}\nشماره شروع جدید را بفرست یا /skip برای حفظ مقدار فعلی.`},start:{label:"قسمت شروع",next:"until",prompt:d=>`محدوده پیگیری فعلی: ${d.until===0?"نامحدود":d.until}\nشماره پایان جدید را بفرست یا /skip برای حفظ مقدار فعلی.`}};
  if(state.step==="name"){if(value!=="/skip"){if(!value||value.length>120)return await ask("نام معتبر نیست؛ دوباره بفرست یا /skip."),true;state.data.name=value;}state.step="pattern";await setWizardState(env,uid,state);await ask(fields.name.prompt(state.data));return true;}
  if(state.step==="pattern"){if(value!=="/skip"){const v=validateSeriesBody({name:state.data.name,url_pattern:value,start_episode:state.data.start,follow_until:state.data.until});if(v.error)return await ask("❌ "+v.error+" دوباره بفرست یا /skip."),true;state.data.pattern=v.pattern;}state.step="auxiliary";await setWizardState(env,uid,state);await ask(fields.pattern.prompt(state.data));return true;}
  if(state.step==="auxiliary"){if(value!=="/skip"){try{state.data.auxiliary_url_pattern=validateAuxPattern(value);}catch(e){return await ask("❌ "+e.message+" دوباره بفرست یا /skip."),true;}}state.step="start";await setWizardState(env,uid,state);await ask(fields.auxiliary.prompt(state.data));return true;}
  if(state.step==="start"){if(value!=="/skip"){const n=numberValue(value);if(!Number.isSafeInteger(n)||n<1)return await ask("شماره شروع باید عدد مثبت باشد یا /skip بفرست."),true;state.data.start=n;}state.step="until";await setWizardState(env,uid,state);await ask(fields.start.prompt(state.data));return true;}
  if(state.step==="until"){if(value!=="/skip"){const n=numberValue(value);if(!Number.isSafeInteger(n)||n<0||(n>0&&n<state.data.start))return await ask("شماره پایان باید صفر یا بزرگ‌تر/مساوی شروع باشد؛ یا /skip بفرست."),true;state.data.until=n;}const checked=validateSeriesBody({name:state.data.name,url_pattern:state.data.pattern,start_episode:state.data.start,follow_until:state.data.until});if(checked.error)return await ask("❌ "+checked.error),true;await env.DB.prepare("UPDATE admin_series_suggestions SET name=?,url_pattern=?,auxiliary_url_pattern=?,start_episode=?,follow_until=? WHERE id=?").bind(checked.name,checked.pattern,state.data.auxiliary_url_pattern||null,checked.start,checked.until,state.data.id).run();await clearWizardState(env,uid);await ask(`✅ پیشنهاد #${state.data.id} ویرایش شد.\nنام: ${checked.name}\nالگوی لینک: ${checked.pattern}\nلینک کمکی: ${state.data.auxiliary_url_pattern||"ندارد"}\nشروع: ${checked.start} | پیگیری تا: ${checked.until===0?"نامحدود":checked.until}`);return true;}
 }
 if(state.kind==="admin_unblock"){
  if(!isAdmin(env,uid)){await clearWizardState(env,uid);return true;}
  const target=String(state.data.target);const note=(value==="/skip"||value==="بدون پیام")?"":value.slice(0,1000);
  await env.DB.prepare("UPDATE blocked_users SET unblocked_at=CURRENT_TIMESTAMP,unblock_message=? WHERE telegram_id=? AND unblocked_at IS NULL").bind(note,target).run();
  await clearWizardState(env,uid);
  await telegramCall(env,"sendMessage",{chat_id:target,text:"✅ دسترسی شما به ربات دوباره فعال شد."+(note?`\n\nپیام مدیر: ${note}`:"")}).catch(()=>{});
  await ask(`کاربر ${target} از مسدودی خارج شد.`);return true;
 }
 if(state.kind==="admin_review"){
  if(!isAdmin(env,uid)){await clearWizardState(env,uid);return true;}
  const reqId=Number(state.data.request_id),decision=state.data.decision;
  const result=await finishSuggestionReview(env,uid,reqId,decision,value==="/skip"?"":value.slice(0,1000));
  await clearWizardState(env,uid);await ask(result.ok?"✅ تصمیم ثبت شد و نتیجه برای کاربر ارسال شد.":"❌ "+result.error);return true;
 }
 if(state.kind==="admin_block"){
  if(!isAdmin(env,uid)){await clearWizardState(env,uid);return true;}
  const target=String(state.data.target),reason=(value==="/skip"?"مسدودسازی توسط مدیر":value).slice(0,1000);
  await env.DB.prepare("INSERT INTO blocked_users (telegram_id,reason,blocked_by) VALUES (?,?,?) ON CONFLICT(telegram_id) DO UPDATE SET reason=excluded.reason,blocked_by=excluded.blocked_by,blocked_at=CURRENT_TIMESTAMP,unblocked_at=NULL,unblock_message=NULL").bind(target,reason,uid).run();
  if(Number(state.data.request_id)>0)await env.DB.prepare("UPDATE suggestion_requests SET status='blocked',admin_message=?,reviewed_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'").bind(reason,Number(state.data.request_id)).run();
  await clearWizardState(env,uid);await telegramCall(env,"sendMessage",{chat_id:target,text:`⛔ دسترسی شما به ربات مسدود شد.\n\nدلیل: ${reason}`}).catch(()=>{});await ask(`کاربر ${target} مسدود شد.`);return true;
 }
 if(state.kind==="add"){
  if(state.step==="name") {if(!value||value.length>120)return await ask("❌ نام معتبر نیست. نام سریال را دوباره وارد کن."),true;state.data.name=value;state.step="pattern";await setWizardState(env,uid,state);await ask("مرحله ۲ از ۴: الگوی لینک مستقیم را وارد کن.\n\nشماره قسمت را با ستاره مشخص کن؛ مثلاً:\nhttps://site.com/Series**.mp4");return true;}
  if(state.step==="pattern") {state.data.pattern=value;state.step="start";await setWizardState(env,uid,state);await ask("مرحله ۳ از ۴: شماره قسمت شروع را وارد کن.\nمثلاً ۱");return true;}
  if(state.step==="start") {const n=numberValue(value);if(!Number.isSafeInteger(n)||n<1)return await ask("❌ شماره قسمت باید عدد صحیح بزرگ‌تر از صفر باشد. دوباره وارد کن."),true;state.data.start=n;state.step="until";await setWizardState(env,uid,state);await ask("مرحله ۴ از ۴: پیگیری تا کدام قسمت ادامه پیدا کند؟\nعدد ۰ یعنی نامحدود.");return true;}
  if(state.step==="until") {const n=numberValue(value);if(!Number.isSafeInteger(n)||n<0)return await ask("❌ عدد باید صفر یا یک عدد صحیح مثبت باشد. دوباره وارد کن."),true;
   const checked=validateSeriesBody({name:state.data.name,url_pattern:state.data.pattern,start_episode:state.data.start,follow_until:n});if(checked.error){state.step="pattern";await setWizardState(env,uid,state);await ask("❌ "+checked.error+"\nالگوی لینک را دوباره وارد کن؛ مراحل قبلی حفظ شده‌اند.");return true;}
   const cap=await canRegisterSeries(env,uid,true);if(!cap.ok){await clearWizardState(env,uid);await ask("❌ "+cap.error);return true;}
   const inserted=await env.DB.prepare("INSERT INTO tracked_series (telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active,last_episode_found_at) SELECT ?,?,?,?,?,?,?,1,CURRENT_TIMESTAMP WHERE (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(uid,checked.name,checked.pattern,null,checked.start,checked.until,checked.start,uid).run();
   await clearWizardState(env,uid);if(!inserted.meta?.changes){await ask("حداکثر ۲۰ سریال می‌تواند هم‌زمان فعال باشد.");return true;}
   await ask(`✅ سریال «${checked.name}» با موفقیت ثبت شد.\n\nشروع از قسمت: ${checked.start}\nپیگیری تا: ${checked.until===0?"نامحدود":checked.until}`);return true;
  }
 }
 if(state.kind==="edit"){
  if(state.step==="id") {const id=numberValue(value);if(!Number.isSafeInteger(id)||id<1)return await ask("شناسه معتبر نیست. یک عدد صحیح مثبت وارد کن."),true;const row=await env.DB.prepare("SELECT id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,uid).first();if(!row)return await ask("❌ سریالی با این شناسه در حساب تو پیدا نشد. شناسه را دوباره وارد کن."),true;state.data={id,old:row};state.step="name";await setWizardState(env,uid,state);await ask(`ویرایش «${row.name}»\nمرحله ۱ از ۴: نام جدید را وارد کن.\nبرای حفظ مقدار فعلی، همین نام را دوباره بفرست.`);return true;}
  const old=state.data.old;
  if(state.step==="name"){if(!value||value.length>120)return await ask("نام معتبر نیست؛ دوباره وارد کن."),true;state.data.name=value;state.step="pattern";await setWizardState(env,uid,state);await ask("مرحله ۲ از ۴: الگوی لینک جدید را وارد کن.\nبرای حفظ مقدار فعلی، این مقدار را بفرست:\n"+old.url_pattern);return true;}
  if(state.step==="pattern"){state.data.pattern=value;state.step="start";await setWizardState(env,uid,state);await ask(`مرحله ۳ از ۴: شماره قسمت شروع را وارد کن.\nبرای حفظ مقدار فعلی: ${old.start_episode}`);return true;}
  if(state.step==="start"){const n=numberValue(value);if(!Number.isSafeInteger(n)||n<1)return await ask("شماره قسمت باید عدد صحیح بزرگ‌تر از صفر باشد."),true;state.data.start=n;state.step="until";await setWizardState(env,uid,state);await ask(`مرحله ۴ از ۴: پیگیری تا کدام قسمت؟\n۰ یعنی نامحدود. مقدار فعلی: ${old.follow_until}`);return true;}
  if(state.step==="until"){const n=numberValue(value);if(!Number.isSafeInteger(n)||n<0)return await ask("عدد باید صفر یا عدد صحیح مثبت باشد."),true;const checked=validateSeriesBody({name:state.data.name,url_pattern:state.data.pattern,start_episode:state.data.start,follow_until:n});if(checked.error){state.step="pattern";await setWizardState(env,uid,state);await ask("❌ "+checked.error+"\nالگوی لینک را دوباره وارد کن؛ مراحل قبلی حفظ شده‌اند.");return true;}const next=Number(old.start_episode)!==checked.start?checked.start:Number(old.next_episode||checked.start);if(old.is_active&&checked.until>0&&next>checked.until){await clearWizardState(env,uid);await ask("برای توقف دستی از گزینه توقف دستی استفاده کن تا محدودیت فعال‌سازی اعمال شود.");return true;}await env.DB.prepare("UPDATE tracked_series SET name=?,url_pattern=?,start_episode=?,follow_until=?,next_episode=? WHERE id=? AND telegram_id=?").bind(checked.name,checked.pattern,checked.start,checked.until,next,state.data.id,uid).run();await env.DB.prepare("UPDATE tracked_episodes SET series_name=? WHERE series_id=? AND telegram_id=? AND message_sent=0 AND txt_sent=0").bind(checked.name,state.data.id,uid).run();await clearWizardState(env,uid);await ask(`✅ اطلاعات سریال «${checked.name}» با موفقیت ویرایش شد.`);return true;}
 }
 if(state.kind==="stop"){
  if(state.step==="id"){const id=numberValue(value);if(!Number.isSafeInteger(id)||id<1)return await ask("شناسه معتبر نیست؛ یک عدد صحیح مثبت وارد کن."),true;const row=await env.DB.prepare("SELECT id,name,is_active,manual_stop_count,manual_stop_window_start,manual_stop_prev_at,manual_stop_last_at FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,uid).first();if(!row||!row.is_active)return await ask("سریال فعال با این شناسه پیدا نشد. شناسه را دوباره وارد کن."),true;const count=getManualStopCount(row);state.data={id,name:row.name,count};state.step="confirm";await setWizardState(env,uid,state);await ask(`⚠️ توقف پیگیری «${row.name}»؟\n${count>=3?"این توقف باعث قفل فعال‌سازی تا ۱۰ روز می‌شود.":"پس از توقف، تا ۴۸ ساعت امکان فعال‌سازی مجدد وجود ندارد."}\n\nبرای تأیید «بله» و برای انصراف «خیر» را بفرست.`);return true;}
  if(state.step==="confirm"){if(["خیر","نه"].includes(value.toLowerCase())){await clearWizardState(env,uid);await ask("توقف لغو شد.");return true;}if(!["بله","آره","تأیید"].includes(value.toLowerCase()))return await ask("لطفاً «بله» یا «خیر» وارد کن."),true;const row=await env.DB.prepare("SELECT id,name,is_active,manual_stop_count,manual_stop_window_start,manual_stop_prev_at,manual_stop_last_at FROM tracked_series WHERE id=? AND telegram_id=?").bind(state.data.id,uid).first();if(!row||!row.is_active){await clearWizardState(env,uid);await ask("وضعیت سریال تغییر کرده؛ فهرست را دوباره بررسی کن.");return true;}const now=Date.now(),nextStop=nextManualStopTimestamps(row,now),days=nextStop.count>=3?10:2,lock=new Date(now+days*86400000).toISOString();const changed=await env.DB.prepare("UPDATE tracked_series SET is_active=0,manual_stop_count=?,manual_stop_prev_at=?,manual_stop_last_at=?,reactivation_locked_until=?,stop_reason='manual' WHERE id=? AND telegram_id=? AND is_active=1").bind(nextStop.count,nextStop.prevAt,nextStop.lastAt,lock,state.data.id,uid).run();await clearWizardState(env,uid);if(!changed.meta?.changes){await ask("وضعیت سریال تغییر کرده است؛ دوباره تلاش کن.");return true;}await notifyStopped(env,uid,state.data.id,row.name,"manual");return true;}
 }
 if(state.kind==="activate"){
  const id=numberValue(value);if(!Number.isSafeInteger(id)||id<1)return await ask("شناسه معتبر نیست؛ یک عدد صحیح مثبت وارد کن."),true;const row=await env.DB.prepare("SELECT id,name,reactivation_locked_until,is_active FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,uid).first();if(!row)return await ask("سریالی با این شناسه پیدا نشد؛ دوباره وارد کن."),true;if(row.is_active){await clearWizardState(env,uid);await ask("این سریال از قبل فعال است.");return true;}if(row.reactivation_locked_until&&Date.parse(row.reactivation_locked_until)>Date.now())return await ask(`فعال‌سازی هنوز مجاز نیست. زمان باقی‌مانده: ${formatRemaining((Date.parse(row.reactivation_locked_until)-Date.now())/1000)}.`),true;const cap=await canRegisterSeries(env,uid,true);if(!cap.ok){await clearWizardState(env,uid);await ask(cap.error);return true;}const activated=await env.DB.prepare("UPDATE tracked_series SET is_active=1,last_episode_found_at=CURRENT_TIMESTAMP,stop_reason=NULL,reactivation_locked_until=NULL WHERE id=? AND telegram_id=? AND is_active=0 AND (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(id,uid,uid).run();await clearWizardState(env,uid);if(!activated.meta?.changes){await ask("حداکثر ۲۰ سریال فعال داری یا وضعیت سریال تغییر کرده است.");return true;}await ask(`▶️ پیگیری «${row.name}» دوباره فعال شد.`);return true;
 }
 if(state.kind==="delete"){
  if(state.step==="id"){const id=numberValue(value);if(!Number.isSafeInteger(id)||id<1)return await ask("شناسه معتبر نیست؛ یک عدد صحیح مثبت وارد کن."),true;const row=await env.DB.prepare("SELECT id,name FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,uid).first();if(!row)return await ask("❌ سریالی با این شناسه پیدا نشد. شناسه را دوباره وارد کن."),true;state.data={id,name:row.name};state.step="confirm";await setWizardState(env,uid,state);await ask(`⚠️ آیا از حذف «${row.name}» مطمئنی؟\nبرای تأیید بنویس: بله\nبرای انصراف: خیر`);return true;}
  if(state.step==="confirm"){if(["خیر","نه","لغو"].includes(value.toLowerCase())){await clearWizardState(env,uid);await ask("حذف لغو شد؛ اطلاعات سریال باقی ماند.");return true;}if(!["بله","آره","تأیید"].includes(value.toLowerCase()))return await ask("لطفاً فقط «بله» یا «خیر» وارد کن."),true;await env.DB.prepare("DELETE FROM tracked_episodes WHERE series_id=? AND telegram_id=?").bind(state.data.id,uid).run();await env.DB.prepare("DELETE FROM tracked_series WHERE id=? AND telegram_id=?").bind(state.data.id,uid).run();await clearWizardState(env,uid);await ask(`🗑 سریال «${state.data.name}» حذف شد.`);return true;}
 }
 return false;
}
async function handleBotCommand(msg,env,baseUrl=""){
  const chatId=msg.chat.id, telegramId=String(msg.from?.id||"");
  if(!telegramId || msg.chat.type!=="private"){
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:"برای حفظ حریم خصوصی، دستورات ربات را در گفتگوی خصوصی با ربات اجرا کن."});
    return;
  }
  const parsed=commandParts(msg.text);
  await ensureSchema(env);
  if(!isAdmin(env,telegramId)){const blocked=await blockedMessage(env,telegramId);if(blocked){await clearWizardState(env,telegramId);await telegramCall(env,"sendMessage",{chat_id:chatId,text:blocked});return;}}
  if(!await enforceMembershipForBot(env,chatId,telegramId))return;
  const existingUser=await env.DB.prepare("SELECT telegram_id FROM user_settings WHERE telegram_id=?").bind(telegramId).first();
  if(!existingUser){
    await env.DB.prepare("INSERT OR IGNORE INTO user_settings (telegram_id) VALUES (?)").bind(telegramId).run();
  }
  const spam=await enforceBotSpam(env,telegramId);
  if(spam.blocked){if(!spam.silent)await telegramCall(env,"sendMessage",{chat_id:chatId,text:spam.message});return;}
  if(spam.warning)await telegramCall(env,"sendMessage",{chat_id:chatId,text:spam.message});
  if(parsed?.command==="cancel"){await clearWizardState(env,telegramId);await telegramCall(env,"sendMessage",{chat_id:chatId,text:"عملیات جاری لغو شد؛ هیچ تغییری اعمال نشد."});return;}
  if(parsed?.command==="skip"){if(await handleWizardReply({...msg,text:"/skip"},env))return;return;}
  if(!parsed){if(await handleWizardReply(msg,env))return;return;}
  const {command,args}=parsed;
  if(command==="start"){
    if(args.startsWith("share_")){await sendMainMenu(env,chatId,baseUrl);await presentShare(env,chatId,telegramId,args.slice(6));return;}
    await sendMainMenu(env,chatId,baseUrl);return;
  }
  if(command==="help"){
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:botHelpText(isAdmin(env,telegramId))});return;
  }
  if(command==="suggestions"){
    const rows=await env.DB.prepare("SELECT id,name,start_episode,follow_until,COALESCE(suggested_by,'مدیر') AS suggested_by FROM admin_series_suggestions ORDER BY id DESC").all();
    if(!rows.results?.length){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"⭐ فعلاً سریال پیشنهادی ثبت نشده است."});return;}
    const lines=rows.results.map(x=>`#${x.id} — ${x.name}\nپیشنهاد از: ${x.suggested_by||"مدیر"}\nشروع: ${x.start_episode} | پیگیری تا: ${Number(x.follow_until)===0?"نامحدود":x.follow_until}`);
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:"⭐ سریال‌های پیشنهادی\n\n"+lines.join("\n\n")+"\n\nبرای افزودن هر پیشنهاد به فهرست شخصی، مینی‌اپ را از دکمه Menu باز کن و وارد بخش «سریال‌های پیشنهادی» شو."});return;
  }
  if(command==="check_pattern"){
    const v=parsePipeArgs(args,2);if(!v){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت: /check_pattern الگوی_لینک | قسمت_شروع\nمثال: /check_pattern https://site.com/Series**.mp4 | 1"});return;}
    const [pattern,startText]=v,start=numberValue(startText);if(!pattern.includes("*")||!Number.isSafeInteger(start)||start<1){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"الگوی لینک باید شامل ستاره باشد و قسمت شروع عدد مثبت باشد."});return;}
    let last=0,transient=false;for(let i=0;i<10;i++){const episode=start+i,result=await checkEpisode(buildEpisodeUrl(pattern,episode));if(result.valid){last=episode;continue;}if(result.error)transient=true;break;}
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:transient?"⚠️ بررسی به‌دلیل خطای موقت منبع کامل نشد؛ کمی بعد دوباره تلاش کن.":last?"آخرین قسمت موجود در بازه بررسی‌شده: "+last+"\nقسمت بعدی: "+(last+1):"از قسمت "+start+" به بعد، در بررسی انجام‌شده قسمتی پیدا نشد."});return;
  }
  if(command==="settings"){
    if(!args){const x=await env.DB.prepare("SELECT check_time,txt_time,txt_day,daily_enabled,notify_enabled,txt_enabled,auto_stop_weeks FROM user_settings WHERE telegram_id=?").bind(telegramId).first();const days=["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"];await telegramCall(env,"sendMessage",{chat_id:chatId,text:"⚙️ تنظیمات فعلی\n\nساعت بررسی: "+x.check_time+"\nروز TXT: "+(days[Number(x.txt_day)]||"پنجشنبه")+"\nساعت TXT: "+x.txt_time+"\nبررسی روزانه: "+(x.daily_enabled?"فعال":"غیرفعال")+"\nاعلان قسمت جدید: "+(x.notify_enabled?"فعال":"غیرفعال")+"\nفایل TXT: "+(x.txt_enabled?"فعال":"غیرفعال")+"\nتوقف خودکار: "+x.auto_stop_weeks+" هفته\n\nبرای تغییر همه موارد، این قالب را بفرست:\n/settings ساعت‌بررسی | روزTXT(0 تا 6) | ساعتTXT | بررسی(1/0) | اعلان(1/0) | TXT(1/0) | توقف(3 تا 6)\nمثال: /settings 14:00 | 4 | 20:00 | 1 | 1 | 1 | 3\n\nساعت‌ها به وقت تهران هستند؛ ساعت TXT باید حداقل یک ساعت بعد از شروع بررسی باشد."});return;}
    const v=parsePipeArgs(args,7);if(!v){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"قالب: /settings ساعت‌بررسی | روزTXT(0 تا 6) | ساعتTXT | بررسی(1/0) | اعلان(1/0) | TXT(1/0) | توقف(3 تا 6)"});return;}
    const [ct,tds,tt,dy,nt,tx,ws]=v,td=numberValue(tds),weeks=numberValue(ws),validTime=x=>/^([01]\d|2[0-3]):[0-5]\d$/.test(x),mins=x=>Number(x.slice(0,2))*60+Number(x.slice(3,5));
    if(!validTime(ct)||!validTime(tt)||!Number.isInteger(td)||td<0||td>6||mins(tt)<mins(ct)+60||!["0","1"].includes(dy)||!["0","1"].includes(nt)||!["0","1"].includes(tx)||!Number.isInteger(weeks)||weeks<3||weeks>6){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"❌ مقادیر نامعتبر است. روز باید ۰ تا ۶، وضعیت‌ها ۰ یا ۱، توقف ۳ تا ۶ هفته و ساعت TXT حداقل یک ساعت بعد از شروع بررسی باشد."});return;}
    await env.DB.prepare("INSERT INTO user_settings (telegram_id,check_time,txt_time,txt_day,daily_enabled,notify_enabled,txt_enabled,auto_stop_weeks) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(telegram_id) DO UPDATE SET check_time=excluded.check_time,txt_time=excluded.txt_time,txt_day=excluded.txt_day,daily_enabled=excluded.daily_enabled,notify_enabled=excluded.notify_enabled,txt_enabled=excluded.txt_enabled,auto_stop_weeks=excluded.auto_stop_weeks").bind(telegramId,ct,tt,td,Number(dy),Number(nt),Number(tx),weeks).run();await telegramCall(env,"sendMessage",{chat_id:chatId,text:"✅ تنظیمات ذخیره شد."});return;
  }
  if(command==="share"){
    const id=numberValue(args);if(!Number.isSafeInteger(id)||id<1){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت: /share شناسه_سریال\nبرای دیدن شناسه‌ها /list را بزن."});return;}
    const row=await env.DB.prepare("SELECT id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,telegramId).first();if(!row){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"سریال پیدا نشد یا متعلق به حساب تو نیست."});return;}
    const token=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join(""),now=Math.floor(Date.now()/1000),expires=now+7*86400,snapshot={name:row.name,url_pattern:row.url_pattern,auxiliary_url_pattern:row.auxiliary_url_pattern||null,start_episode:Number(row.start_episode),follow_until:Number(row.follow_until),next_episode:Number(row.next_episode||row.start_episode)};await env.DB.prepare("INSERT INTO series_shares (token,owner_telegram_id,series_snapshot,created_at,expires_at) VALUES (?,?,?,?,?)").bind(token,telegramId,JSON.stringify(snapshot),now,expires).run();const username=await getBotUsername(env);await telegramCall(env,"sendMessage",{chat_id:chatId,text:"🔗 لینک اشتراک‌گذاری سریال «"+row.name+"» (اعتبار ۷ روز):\nhttps://t.me/"+username+"?start=share_"+token,disable_web_page_preview:true});return;
  }
  if(command==="check"){
    const queued=await env.DB.prepare("SELECT COUNT(*) AS n FROM immediate_queue WHERE telegram_id=?").bind(telegramId).first();
    if(Number(queued?.n||0)>0){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"درخواست بررسی فوری قبلی هنوز در صف است؛ پس از پایان آن دوباره درخواست بده."});return;}
    const result=await env.DB.prepare("SELECT COUNT(*) AS n FROM tracked_series WHERE telegram_id=? AND is_active=1").bind(telegramId).first();
    if(!Number(result?.n||0)){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"سریال فعالی برای بررسی وجود ندارد."});return;}
    const q=await env.DB.prepare("SELECT immediate_count,immediate_day,immediate_last_at FROM user_settings WHERE telegram_id=?").bind(telegramId).first();
    const day=await quotaDayKey(),used=String(q?.immediate_day||"")===day?Number(q?.immediate_count||0):0;
    const wait=q?.immediate_last_at?Math.max(0,3600-(Math.floor(Date.now()/1000)-Number(q.immediate_last_at))):0;
    if(wait>0||used>=3){
      await telegramCall(env,"sendMessage",{chat_id:chatId,text:`بررسی فوری فعلاً مجاز نیست.\nزمان باقی‌مانده: ${wait?formatRemaining(wait):formatRemaining(await secondsUntilDailyReset())} تا شارژ ساعت ۸ صبح\nسهمیه باقی‌مانده: ${Math.max(0,3-used)} بار از ۳ بار\nریست سهمیه: ساعت ۸ صبح به وقت تهران`});return;
    }
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:`آیا بررسی فوری ${result.n} سریال فعال را تأیید می‌کنی؟\nبا تأیید یک نوبت از سهمیه مصرف می‌شود.\nسهمیه باقی‌مانده: ${Math.max(0,3-used)} از ۳ بار\nفاصله درخواست بعدی: ۱ ساعت\nریست سهمیه: ساعت ۸ صبح تهران`,reply_markup:{inline_keyboard:[[{text:"تأیید بررسی فوری",callback_data:"confirm_immediate_check"},{text:"لغو",callback_data:"cancel_immediate_check"}]]}});
    return;
  }
  if(["suggest_add","suggest_list","suggest_edit","suggest_delete","blocked","unblock","block"].includes(command)){
    const admin=isAdmin(env,telegramId);
    if(command==="suggest_add"&&!admin){await beginWizard(env,chatId,telegramId,"suggest_request_add");return;}
    if(command==="suggest_delete"&&!admin){await beginWizard(env,chatId,telegramId,"suggest_request_delete");return;}
    if(!admin){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این دستور برای مدیر در دسترس است."});return;}
    if(command==="suggest_add"){await beginWizard(env,chatId,telegramId,"suggest_add");return;}
    if(command==="suggest_edit") {await setWizardState(env,telegramId,{kind:"suggest_edit",step:"id",data:{}});await telegramCall(env,"sendMessage",{chat_id:chatId,text:"✏️ ویرایش مرحله‌ای پیشنهاد\nشناسه پیشنهاد را وارد کن. برای لغو هر زمان /cancel را بفرست."});return;}
    if(command==="suggest_list"){
     const rows=await env.DB.prepare("SELECT id,name,start_episode,follow_until,COALESCE(suggested_by,'مدیر') AS suggested_by FROM admin_series_suggestions ORDER BY id DESC").all();
     if(!rows.results?.length){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"هنوز پیشنهادی ثبت نشده است."});return;}
     const lines=rows.results.map(x=>`#${x.id} — ${x.name}\nپیشنهاد از: ${x.suggested_by||"مدیر"}\nشروع: ${x.start_episode} | پیگیری تا: ${Number(x.follow_until)===0?"نامحدود":x.follow_until}`);
     await telegramCall(env,"sendMessage",{chat_id:chatId,text:"⭐ پیشنهادهای ثبت‌شده:\n\n"+lines.join("\n\n")+"\n\nبرای حذف یک پیشنهاد: /suggest_delete شناسه"});return;
    }
    if(command==="block"){
     const target=String(args||"").trim();if(!/^\d{5,20}$/.test(target)){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت: /block آیدی_عددی_کاربر"});return;}
     if(target===String(env.ADMIN_ID)){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"مدیر ربات قابل مسدودسازی نیست."});return;}
     const existing=await getBlockedUser(env,target);if(existing){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این کاربر از قبل مسدود است."});return;}
     await setWizardState(env,telegramId,{kind:"admin_block",step:"reason",data:{target,request_id:0}});await telegramCall(env,"sendMessage",{chat_id:chatId,text:`دلیل مسدودسازی آیدی ${target} را بنویس. برای دلیل پیش‌فرض /skip را بفرست.`});return;
    }
    if(command==="blocked"){
     const rows=await env.DB.prepare("SELECT telegram_id,reason,blocked_at FROM blocked_users WHERE unblocked_at IS NULL ORDER BY blocked_at DESC").all();
     const lines=(rows.results||[]).map(x=>`${x.telegram_id} — ${x.reason}`);
     await telegramCall(env,"sendMessage",{chat_id:chatId,text:lines.length?"🚫 کاربران مسدودشده:\n\n"+lines.join("\n\n"):"فهرست کاربران مسدودشده خالی است."});return;
    }
    if(command==="unblock"){
     const target=String(args||"").trim();if(!/^\d{5,20}$/.test(target)){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت: /unblock آیدی_عددی_کاربر"});return;}
     const blocked=await getBlockedUser(env,target);if(!blocked){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این کاربر در حال حاضر مسدود نیست."});return;}
     await setWizardState(env,telegramId,{kind:"admin_unblock",step:"message",data:{target}});await telegramCall(env,"sendMessage",{chat_id:chatId,text:`برای رفع مسدودی کاربر ${target}، پیام دلخواهت را بنویس. برای بدون پیام /skip را بفرست.`});return;
    }
    const id=numberValue(args);if(!Number.isSafeInteger(id)||id<1){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت حذف پیشنهاد: /suggest_delete شناسه"});return;}
    const row=await env.DB.prepare("SELECT id,name FROM admin_series_suggestions WHERE id=?").bind(id).first();if(!row){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"پیشنهادی با این شناسه پیدا نشد."});return;}
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:`آیا پیشنهاد «${row.name}» حذف شود؟\nسریال‌های شخصی کاربران حذف نمی‌شوند.`,reply_markup:{inline_keyboard:[[{text:"بله، حذف شود",callback_data:`admin_suggestion_delete:${id}`},{text:"انصراف",callback_data:"admin_suggestion_delete_cancel"}]]}});return;
  }
  if(command==="add"){
    if(!args){await beginWizard(env,chatId,telegramId,"add");return;}
    const values=parsePipeArgs(args,4);
    if(!values){await sendTrackedPrompt(env,chatId,telegramId,{chat_id:chatId,text:"برای ثبت سریال، اطلاعات را در یک خط و با | جدا کن:\n\n/add نام سریال | الگوی لینک | قسمت شروع | پیگیری تا\n\nمثال:\n/add خاندان اژدها | https://site.com/Series**.mp4 | 1 | 20\n\nبرای پیگیری نامحدود، عدد آخر را ۰ بگذار."});return;}
    const [name,pattern,startText,untilText]=values;
    const checked=validateSeriesBody({name,url_pattern:pattern,start_episode:numberValue(startText),follow_until:numberValue(untilText)});
    if(checked.error){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"❌ "+checked.error});return;}
    const capacity=await canRegisterSeries(env,telegramId,true);if(!capacity.ok){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"❌ "+capacity.error});return;}
    const inserted=await env.DB.prepare("INSERT INTO tracked_series (telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active,last_episode_found_at) SELECT ?,?,?,?,?,?,?,1,CURRENT_TIMESTAMP WHERE (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(telegramId,checked.name,checked.pattern,null,checked.start,checked.until,checked.start,telegramId).run();
    if(!inserted.meta?.changes){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"حداکثر ۲۰ سریال می‌تواند هم‌زمان فعال باشد."});return;}
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:`✅ سریال «${checked.name}» ثبت شد.\nشروع از قسمت ${checked.start}\nپیگیری تا: ${checked.until===0?"نامحدود":checked.until}`});
    return;
  }
  if(command==="list"){
    const rows=await env.DB.prepare("SELECT id,name,start_episode,follow_until,next_episode,is_active,created_at,last_checked_at FROM tracked_series WHERE telegram_id=? ORDER BY id DESC").bind(telegramId).all();
    if(!rows.results?.length){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"هنوز سریالی ثبت نکرده‌ای."});return;}
    const lines=rows.results.map(s=>`#${s.id} — ${s.name}\nشروع: ${s.start_episode} | قسمت بعدی: ${s.next_episode} | تا: ${Number(s.follow_until)===0?"نامحدود":s.follow_until} | ${s.is_active?"🟢 فعال":"⏸ متوقف"}\nثبت: ${formatJalaliDateTime(s.created_at)} | آخرین بررسی: ${s.last_checked_at?formatJalaliDateTime(s.last_checked_at):"هنوز بررسی نشده"}`);
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:"📚 سوابق سریال‌های تو:\n\n"+lines.join("\n\n")+"\n\nبرای ویرایش از /edit و برای حذف از /delete استفاده کن."});
    return;
  }
  if(command==="edit"){
    if(!args){await beginWizard(env,chatId,telegramId,"edit");return;}
    const values=parsePipeArgs(args,5);
    if(!values){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت ویرایش:\n/edit شناسه | نام جدید | الگوی لینک | قسمت شروع | پیگیری تا\n\nمثال:\n/edit 12 | خاندان اژدها | https://site.com/Series**.mp4 | 1 | 20"});return;}
    const [idText,name,pattern,startText,untilText]=values, id=Number(idText);
    if(!Number.isSafeInteger(id)||id<1){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"❌ شناسه سریال نامعتبر است."});return;}
    const checked=validateSeriesBody({name,url_pattern:pattern,start_episode:numberValue(startText),follow_until:numberValue(untilText)});
    if(checked.error){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"❌ "+checked.error});return;}
    const old=await env.DB.prepare("SELECT start_episode,next_episode,is_active FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,telegramId).first();
    if(!old){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"❌ سریال پیدا نشد یا متعلق به حساب تو نیست."});return;}
    const next=Number(old.start_episode)!==checked.start?checked.start:Number(old.next_episode||checked.start);
    if(old.is_active && checked.until>0 && next>checked.until){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"برای توقف دستی از گزینه «توقف دستی» استفاده کن تا محدودیت فعال‌سازی اعمال شود."});return;}
    const active=Number(old.is_active);
    await env.DB.prepare("UPDATE tracked_series SET name=?,url_pattern=?,start_episode=?,follow_until=?,next_episode=?,is_active=? WHERE id=? AND telegram_id=?").bind(checked.name,checked.pattern,checked.start,checked.until,next,active,id,telegramId).run();
    await env.DB.prepare("UPDATE tracked_episodes SET series_name=? WHERE series_id=? AND telegram_id=? AND message_sent=0 AND txt_sent=0").bind(checked.name,id,telegramId).run();
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:`✅ اطلاعات سریال #${id} ویرایش شد.`});
    return;
  }
  if(command==="stop"){
    if(!args){await beginWizard(env,chatId,telegramId,"stop");return;}
    const id=numberValue(args);if(!Number.isSafeInteger(id)||id<1){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت: /stop شناسه"});return;}
    const row=await env.DB.prepare("SELECT id,name,is_active,manual_stop_count,manual_stop_window_start,manual_stop_prev_at,manual_stop_last_at FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,telegramId).first();
    if(!row||!row.is_active){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"سریال فعال پیدا نشد."});return;}
    const count=getManualStopCount(row);
    const warning=count>=3?"⚠️ این سومین توقف دستی در بازه هفت‌روزه است؛ با تأیید، فعال‌سازی تا ۱۰ روز ممکن نیست (۴۸ ساعت + ۸ روز).":"⚠️ با توقف دستی، تا ۴۸ ساعت امکان فعال‌سازی مجدد این سریال را نداری.";
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:warning+"\nآیا توقف را تأیید می‌کنی؟",reply_markup:{inline_keyboard:[[{text:"تأیید توقف",callback_data:`stop_series:${id}:${count}`},{text:"لغو",callback_data:"cancel_stop"}]]}});return;
  }
  if(command==="activate"){
    if(!args){await beginWizard(env,chatId,telegramId,"activate");return;}
    const id=numberValue(args);if(!Number.isSafeInteger(id)||id<1){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت: /activate شناسه"});return;}
    const row=await env.DB.prepare("SELECT id,name,reactivation_locked_until,is_active FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,telegramId).first();
    if(!row){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"سریال پیدا نشد."});return;}
    if(row.is_active){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این سریال از قبل فعال است."});return;}
    if(row.reactivation_locked_until&&Date.parse(row.reactivation_locked_until)>Date.now()){await telegramCall(env,"sendMessage",{chat_id:chatId,text:`فعال‌سازی این سریال هنوز مجاز نیست. زمان باقی‌مانده: ${formatRemaining((Date.parse(row.reactivation_locked_until)-Date.now())/1000)}.`});return;}
    const cap=await canRegisterSeries(env,telegramId,true);if(!cap.ok){await telegramCall(env,"sendMessage",{chat_id:chatId,text:cap.error});return;}
    const activated=await env.DB.prepare("UPDATE tracked_series SET is_active=1,last_episode_found_at=CURRENT_TIMESTAMP,stop_reason=NULL,reactivation_locked_until=NULL WHERE id=? AND telegram_id=? AND is_active=0 AND (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(id,telegramId,telegramId).run();
    if(!activated.meta?.changes){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"حداکثر ۲۰ سریال فعال داری یا وضعیت سریال تغییر کرده است."});return;}
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:`▶️ پیگیری «${row.name}» دوباره فعال شد.`});return;
  }
  if(command==="delete"){
    if(!args){await beginWizard(env,chatId,telegramId,"delete");return;}
    const id=numberValue(args);
    if(!Number.isSafeInteger(id)||id<1){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"فرمت حذف: /delete شناسه\nبرای دیدن شناسه‌ها /list را بزن."});return;}
    const exists=await env.DB.prepare("SELECT id,name FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,telegramId).first();
    if(!exists){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"❌ سریال پیدا نشد یا متعلق به حساب تو نیست."});return;}
    await env.DB.prepare("DELETE FROM tracked_episodes WHERE series_id=? AND telegram_id=?").bind(id,telegramId).run();
    await env.DB.prepare("DELETE FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,telegramId).run();
    await telegramCall(env,"sendMessage",{chat_id:chatId,text:`🗑 سریال «${exists.name}» حذف شد.`});
    return;
  }
  await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این دستور را نمی‌شناسم. /help را بزن."});
}
async function presentShare(env,chatId,telegramId,token){
 const row=await env.DB.prepare("SELECT token,series_snapshot,expires_at FROM series_shares WHERE token=?").bind(token).first();
 if(!row || Number(row.expires_at)<=Math.floor(Date.now()/1000)){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این لینک اشتراک‌گذاری منقضی شده یا معتبر نیست."});return;}
 const claimed=await env.DB.prepare("SELECT token FROM series_share_claims WHERE token=? AND telegram_id=?").bind(token,String(telegramId)).first();
 if(claimed){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این سریال قبلاً از همین لینک در حساب تو ثبت شده است."});return;}
 let snap;try{snap=JSON.parse(row.series_snapshot)}catch{await telegramCall(env,"sendMessage",{chat_id:chatId,text:"اطلاعات لینک قابل خواندن نیست."});return;}
 await sendTrackedPrompt(env,chatId,telegramId,{chat_id:chatId,text:`📚 یک سریال برایت به اشتراک گذاشته شده است:\n\nنام: ${snap.name}\nشروع از قسمت: ${snap.start_episode}\nقسمت بعدی: ${snap.next_episode}\nپیگیری تا: ${Number(snap.follow_until)===0?"نامحدود":snap.follow_until}\n\nبا تأیید، این سریال در حساب خودت ثبت و پیگیری آن مستقل می‌شود.`,reply_markup:{inline_keyboard:[[{text:"✅ تأیید و ثبت سریال",callback_data:`share_accept:${token}`}],[{text:"انصراف",callback_data:"share_cancel"}]]}});
}
async function acceptShare(env,chatId,telegramId,token){
 const row=await env.DB.prepare("SELECT token,series_snapshot,expires_at FROM series_shares WHERE token=?").bind(token).first();
 if(!row || Number(row.expires_at)<=Math.floor(Date.now()/1000)){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این لینک منقضی شده یا معتبر نیست."});return;}
 const prior=await env.DB.prepare("SELECT token FROM series_share_claims WHERE token=? AND telegram_id=?").bind(token,String(telegramId)).first();
 if(prior){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این لینک را قبلاً ثبت کرده‌ای."});return;}
 let snap;try{snap=JSON.parse(row.series_snapshot)}catch{await telegramCall(env,"sendMessage",{chat_id:chatId,text:"اطلاعات لینک معتبر نیست."});return;}
 const capacity=await canRegisterSeries(env,telegramId,true);if(!capacity.ok){await telegramCall(env,"sendMessage",{chat_id:chatId,text:capacity.error});return;}
 const inserted=await env.DB.prepare("INSERT INTO tracked_series (telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active,last_episode_found_at) SELECT ?,?,?,?,?,?,?,1,CURRENT_TIMESTAMP WHERE (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(String(telegramId),snap.name,snap.url_pattern,snap.auxiliary_url_pattern||null,Number(snap.start_episode),Number(snap.follow_until),Number(snap.next_episode||snap.start_episode),String(telegramId)).run();
 if(!inserted.meta?.changes){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"ظرفیت ۲۰ سریال فعال تکمیل است."});return;}
 const newId=Number(inserted.meta.last_row_id);
 try{await env.DB.prepare("INSERT INTO series_share_claims (token,telegram_id,claimed_at,series_id) VALUES (?,?,?,?)").bind(token,String(telegramId),Math.floor(Date.now()/1000),newId).run();}
 catch(e){await env.DB.prepare("DELETE FROM tracked_series WHERE id=? AND telegram_id=?").bind(newId,String(telegramId)).run();await telegramCall(env,"sendMessage",{chat_id:chatId,text:"این لینک را قبلاً ثبت کرده‌ای."});return;}
 await sendTrackedPrompt(env,chatId,telegramId,{chat_id:chatId,text:`✅ سریال «${snap.name}» با موفقیت به حساب تو اضافه شد.\nاز این پس پیگیری و اعلان‌های آن مستقل از فرستنده است.\n\nمی‌خواهی همین سریال هم‌اکنون بررسی شود؟`,reply_markup:{inline_keyboard:[[{text:"⚡ بله، بررسی فوری",callback_data:`share_immediate_yes:${newId}`},{text:"فعلاً نه",callback_data:"share_immediate_no"}]]}});
}
async function sendTrackedPrompt(env,chatId,telegramId,payload){
 const sent=await telegramCall(env,"sendMessage",payload);
 if(sent?.message_id){
  await ensureSchema(env);
  await env.DB.prepare("INSERT OR REPLACE INTO bot_prompts (telegram_id,chat_id,message_id) VALUES (?,?,?)").bind(String(telegramId),String(chatId),Number(sent.message_id)).run();
 }
 return sent;
}
async function clearBotPrompts(env,telegramId,chatId){
 if(!env.DB)return;
 await ensureSchema(env);
 const rows=await env.DB.prepare("SELECT message_id FROM bot_prompts WHERE telegram_id=? AND chat_id=?").bind(String(telegramId),String(chatId)).all();
 for(const row of rows.results||[]){
  await telegramCall(env,"deleteMessage",{chat_id:chatId,message_id:Number(row.message_id)}).catch(()=>{});
 }
 await env.DB.prepare("DELETE FROM bot_prompts WHERE telegram_id=? AND chat_id=?").bind(String(telegramId),String(chatId)).run();
}
async function deletePromptMessage(env,q){
 const chatId=q.message?.chat?.id,messageId=q.message?.message_id,uid=String(q.from?.id||"");
 if(!chatId||!messageId)return;
 await telegramCall(env,"deleteMessage",{chat_id:chatId,message_id:Number(messageId)}).catch(()=>{});
 if(env.DB&&uid){await ensureSchema(env);await env.DB.prepare("DELETE FROM bot_prompts WHERE telegram_id=? AND chat_id=? AND message_id=?").bind(uid,String(chatId),Number(messageId)).run();}
}
async function sendImmediateQueueFinished(env,telegramId){
 const failures=await env.DB.prepare("SELECT series_name,episode FROM immediate_failures WHERE telegram_id=? ORDER BY created_at,series_name").bind(String(telegramId)).all();
 if((failures.results||[]).length){
  const lines=failures.results.map(x=>`• ${x.series_name} — قسمت ${x.episode}`);
  await telegramCall(env,"sendMessage",{chat_id:telegramId,text:"⚠️ صف بررسی فوری تمام شد، اما بررسی سریال‌های زیر پس از ۳ تلاش ناموفق بود:\n\n"+lines.join("\n")});
  await env.DB.prepare("DELETE FROM immediate_failures WHERE telegram_id=?").bind(String(telegramId)).run();
 }else{
  await telegramCall(env,"sendMessage",{chat_id:telegramId,text:"✅ بررسی فوری تمام سریال‌های فعال درخواستی به پایان رسید."});
 }
}
async function handleBotPhoto(msg,env){
 const uid=String(msg.from?.id||""),chatId=msg.chat.id;await ensureSchema(env);
 if(!isAdmin(env,uid)){const blocked=await blockedMessage(env,uid);if(blocked)await telegramCall(env,"sendMessage",{chat_id:chatId,text:blocked});return;}
 const st=await getWizardState(env,uid);if(!st||st.kind!=="suggest_add"||st.step!=="poster"){await telegramCall(env,"sendMessage",{chat_id:chatId,text:"برای ثبت پوستر، ابتدا /suggest_add را اجرا کن و به مرحله تصویر برس."});return;}
 const photos=msg.photo||[],best=photos[photos.length-1];if(!best?.file_id)return;
 st.data.poster_file_id=best.file_id;st.step="notice";await setWizardState(env,uid,st);await telegramCall(env,"sendMessage",{chat_id:chatId,text:"✅ پوستر دریافت شد. حالا متن اطلاع‌رسانی اختیاری را بنویس یا /skip را بفرست."});
}
async function handleWebhook(request,env){
  if(env.WEBHOOK_SECRET && request.headers.get("X-Telegram-Bot-Api-Secret-Token")!==env.WEBHOOK_SECRET)return new Response("Forbidden",{status:403});
  const update=await request.json().catch(()=>null);
  if(update?.callback_query && env.BOT_TOKEN){
    try{await handleCallbackQuery(update.callback_query,env,new URL(request.url).origin);}
    catch(error){console.error("Callback failed",error?.message||error);await telegramCall(env,"answerCallbackQuery",{callback_query_id:update.callback_query.id,text:"عملیات ناموفق بود."}).catch(()=>{});}
  }
  if((update?.message?.text||update?.message?.photo?.length) && env.BOT_TOKEN){
    try{await clearBotPrompts(env,String(update.message.from?.id||""),update.message.chat.id);if(update.message.photo?.length)await handleBotPhoto(update.message,env);else await handleBotCommand(update.message,env,new URL(request.url).origin);}
    catch(error){console.error("Bot command failed",error?.message||error);await telegramCall(env,"sendMessage",{chat_id:update.message.chat.id,text:"❌ هنگام اجرای دستور خطایی رخ داد. کمی بعد دوباره تلاش کن."}).catch(()=>{});}
  }
  return new Response("ok");
}
async function handleCallbackQuery(q,env,baseUrl=""){
 await ensureSchema(env);const uid=String(q.from?.id||""),data=String(q.data||""),chatId=q.message?.chat?.id;
 if(!uid||!chatId)return;
 if(!isAdmin(env,uid)){const blocked=await blockedMessage(env,uid);if(blocked){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"دسترسی شما مسدود است.",show_alert:true});return;}}
 await deletePromptMessage(env,q);
 if(data==="check_membership"){
  const cfg=await getMembershipConfig(env);let member=false;try{member=!cfg.enabled||await isTelegramMember(env,uid,cfg.channel)}catch(e){}
  if(member){await env.DB.prepare("INSERT INTO membership_gate (telegram_id,prompted) VALUES (?,0) ON CONFLICT(telegram_id) DO UPDATE SET prompted=0").bind(uid).run();await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"عضویت تأیید شد؛ دسترسی ربات فعال شد."});await sendMainMenu(env,chatId,baseUrl);}
  else await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"هنوز عضویتت در کانال تأیید نشده است.",show_alert:true});return;
 }
 if(!await enforceMembershipForBot(env,chatId,uid)){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"ابتدا در کانال عضو شو.",show_alert:true});return;}
 const review=data.match(/^sreq:(\d+):(approve|reject|block)$/);
 if(review){if(!isAdmin(env,uid)){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"فقط مدیر مجاز است.",show_alert:true});return;}const req=await env.DB.prepare("SELECT id,status,requester_id FROM suggestion_requests WHERE id=?").bind(Number(review[1])).first();if(!req||req.status!=="pending"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"این درخواست قبلاً بررسی شده است.",show_alert:true});return;}if(review[2]==="block"){await setWizardState(env,uid,{kind:"admin_block",step:"reason",data:{target:req.requester_id,request_id:Number(review[1])}});await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"درخواست مسدودسازی انتخاب شد."});await telegramCall(env,"sendMessage",{chat_id:chatId,text:`دلیل مسدودسازی آیدی ${req.requester_id} را بنویس. برای دلیل پیش‌فرض /skip را بفرست.`});return;}await setWizardState(env,uid,{kind:"admin_review",step:"message",data:{request_id:Number(review[1]),decision:review[2]}});await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:review[2]==="approve"?"تأیید انتخاب شد.":"رد انتخاب شد."});await telegramCall(env,"sendMessage",{chat_id:chatId,text:`برای ${review[2]==="approve"?"تأیید":"رد"} درخواست #${review[1]}، پیام دلخواهت را بنویس یا /skip را برای بدون پیام بفرست.`});return;}
 const delSug=data.match(/^admin_suggestion_delete:(\d+)$/);
 if(delSug){if(!isAdmin(env,uid)){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"فقط مدیر مجاز است.",show_alert:true});return;}const row=await deleteSuggestionRecord(env,Number(delSug[1]));await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:row?"پیشنهاد حذف شد.":"پیشنهاد پیدا نشد."});if(row)await telegramCall(env,"sendMessage",{chat_id:chatId,text:"🗑 پیشنهاد حذف شد. سریال‌های شخصی کاربران دست‌نخورده باقی ماندند."});return;}
 if(data==="admin_suggestion_delete_cancel"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"حذف لغو شد."});return;}
 const posterSkip=data==="suggestposter:skip";
 if(posterSkip){const st=await getWizardState(env,uid);if(!st||!['suggest_add','suggest_request_add'].includes(st.kind)||st.step!=="poster"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"مرحله تصویر منقضی شده است.",show_alert:true});return;}st.data.poster_url=await verifyPosterUrl(env,"",st.kind==="suggest_add"?"پیشنهاد مدیر":"پیشنهاد کاربر");st.step=st.kind==="suggest_add"?"notice":"note";if(st.kind==="suggest_add"){st.data.notice_text="درحال پخش";st.data.notice_color="#4ade80";}await setWizardState(env,uid,st);await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:st.data.poster_url?"عکس پیش‌فرض انتخاب شد.":"عکس در دسترس نبود؛ مدیر مطلع شد."});await telegramCall(env,"sendMessage",{chat_id:chatId,text:st.kind==="suggest_add"?"متن اطلاع‌رسانی را وارد کن یا /skip را بفرست تا خالی/پیش‌فرض را انتخاب کنی.":"اگر پیامی برای مدیر داری بنویس؛ در غیر این صورت /skip را بفرست."});return;}
 const requesterNameChoice=data.match(/^sreqname:(yes|no)$/);
 if(requesterNameChoice){const st=await getWizardState(env,uid);if(!st||st.kind!=="suggest_request_add"||st.step!=="display_name"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"مرحله انتخاب نام منقضی شده است.",show_alert:true});return;}const display=requesterNameChoice[1]==="yes"?(q.from?.username?"@"+q.from.username:([q.from?.first_name,q.from?.last_name].filter(Boolean).join(" ")||"کاربر")):"کاربر مهمان";const ins=await env.DB.prepare("INSERT INTO suggestion_requests (requester_id,requester_username,requester_name,request_type,name,url_pattern,start_episode,follow_until,user_message,poster_url,requester_display) VALUES (?,?,?,?,?,?,?,?,?,?,?)").bind(uid,q.from?.username||"",[q.from?.first_name,q.from?.last_name].filter(Boolean).join(" "),"add",st.data.name,st.data.pattern,Number(st.data.start),Number(st.data.until),st.data.user_message||"",st.data.poster_url||null,display).run();await clearWizardState(env,uid);await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"درخواست ارسال شد."});await sendRequestToAdmin(env,ins.meta.last_row_id);await telegramCall(env,"sendMessage",{chat_id:chatId,text:"✅ درخواست افزودن پیشنهاد برای مدیر ارسال شد. پس از بررسی نتیجه را دریافت می‌کنی."});return;}
 if(data.startsWith("sugnotice:")){const st=await getWizardState(env,uid);if(!st||st.kind!=="suggest_add"||st.step!=="notice_skip_choice"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"این مرحله منقضی شده است.",show_alert:true});return;}if(data.endsWith(":default")){st.data.notice_text="درحال پخش";st.data.notice_color="#4ade80";}else{st.data.notice_text="";st.data.notice_color="#dbeafe";}st.step="preview";await setWizardState(env,uid,st);const preview=`پیش‌نمایش پیشنهاد\n\nعنوان: ${st.data.name}\nشروع: ${st.data.start} | پیگیری تا: ${Number(st.data.until)===0?"نامحدود":st.data.until}\nاطلاع‌رسانی: ${st.data.notice_text||"ندارد"}\nرنگ متن: ${st.data.notice_color}`;await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"انتخاب ثبت شد."});await telegramCall(env,"sendMessage",{chat_id:chatId,text:preview,reply_markup:{inline_keyboard:[[{text:"✅ ثبت نهایی",callback_data:"sugpublish:yes"},{text:"انصراف",callback_data:"sugpublish:no"}]]}});return;}
 const color=data.match(/^sugcolor:(red|green|blue|orange|purple|default)$/);
 if(color){if(!isAdmin(env,uid)){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"فقط مدیر مجاز است.",show_alert:true});return;}const st=await getWizardState(env,uid);if(!st||st.kind!=="suggest_add"||st.step!=="color"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"مرحله ثبت پیشنهاد منقضی شده است.",show_alert:true});return;}const colors={red:"#f87171",green:"#4ade80",blue:"#60a5fa",orange:"#fb923c",purple:"#c084fc",default:"#dbeafe"};st.data.notice_color=colors[color[1]];st.step="preview";await setWizardState(env,uid,st);const preview=`پیش‌نمایش پیشنهاد\n\nعنوان: ${st.data.name}\nشروع: ${st.data.start} | پیگیری تا: ${Number(st.data.until)===0?"نامحدود":st.data.until}\nاطلاع‌رسانی: ${st.data.notice_text||"ندارد"}\nرنگ متن: ${st.data.notice_color}`;await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"رنگ ثبت شد."});const markup={inline_keyboard:[[{text:"✅ ثبت نهایی",callback_data:"sugpublish:yes"},{text:"انصراف",callback_data:"sugpublish:no"}]]};if(st.data.poster_url||st.data.poster_file_id){await telegramCall(env,"sendPhoto",{chat_id:chatId,photo:st.data.poster_url||st.data.poster_file_id,caption:preview,reply_markup:markup});}else{await telegramCall(env,"sendMessage",{chat_id:chatId,text:preview+"\n\nپوستر: ندارد",reply_markup:markup});}return;}
 if(data.startsWith("sugpublish:")){if(!isAdmin(env,uid)){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"فقط مدیر مجاز است.",show_alert:true});return;}const st=await getWizardState(env,uid);if(!st||st.kind!=="suggest_add"||st.step!=="preview"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"پیش‌نمایش منقضی شده است.",show_alert:true});return;}if(data.endsWith(":no")){await clearWizardState(env,uid);await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"ثبت لغو شد."});return;}const ins=await env.DB.prepare("INSERT INTO admin_series_suggestions (name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,created_by,poster_url,poster_file_id,notice_text,notice_color,suggested_by) VALUES (?,?,?,?,?,?,?,?,?,?,?)").bind(st.data.name,st.data.pattern,st.data.auxiliary_url_pattern||null,Number(st.data.start),Number(st.data.until),uid,st.data.poster_url||null,st.data.poster_file_id||null,st.data.notice_text||null,st.data.notice_color||"#4ade80","مدیر").run();const newId=Number(ins.meta.last_row_id);if(st.data.poster_file_id&&env.SUGGESTION_IMAGES){try{const file=await telegramCall(env,"getFile",{file_id:st.data.poster_file_id});const res=await fetch(`https://api.telegram.org/file/bot${String(env.BOT_TOKEN).trim()}/${file.file_path}`);if(res.ok){const key=`suggestions/${newId}/${Date.now()}.jpg`;await env.SUGGESTION_IMAGES.put(key,await res.arrayBuffer(),{httpMetadata:{contentType:res.headers.get("content-type")||"image/jpeg"}});await env.DB.prepare("UPDATE admin_series_suggestions SET poster_key=?,poster_file_id=NULL WHERE id=?").bind(key,newId).run();}}catch(e){console.error("R2 poster copy failed",e?.message||e);}}await clearWizardState(env,uid);await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"پیشنهاد منتشر شد."});await telegramCall(env,"sendMessage",{chat_id:chatId,text:`✅ پیشنهاد «${st.data.name}» منتشر شد.`});return;}
 if(data==="menu_help"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id});await telegramCall(env,"sendMessage",{chat_id:chatId,text:botHelpText()});return;}
 if(data==="share_cancel"||data==="share_immediate_no"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id});await telegramCall(env,"sendMessage",{chat_id:chatId,text:data==="share_cancel"?"ثبت لغو شد.":"باشه؛ هر زمان خواستی بررسی فوری را از بخش سریال‌های من انجام بده."});return;}
 const shareAccept=data.match(/^share_accept:([a-f0-9]{32})$/);
 if(shareAccept){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"در حال ثبت سریال..."});await acceptShare(env,chatId,uid,shareAccept[1]);return;}
 const shareImmediate=data.match(/^share_immediate_yes:(\d+)$/);
 if(shareImmediate){
  const queued=await env.DB.prepare("SELECT COUNT(*) AS n FROM immediate_queue WHERE telegram_id=?").bind(uid).first();
  if(Number(queued?.n||0)>0){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"درخواست قبلی هنوز در صف است.",show_alert:true});return;}
  const row=await env.DB.prepare("SELECT id,telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active FROM tracked_series WHERE id=? AND telegram_id=? AND is_active=1").bind(Number(shareImmediate[1]),uid).first();
  if(!row){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"این سریال فعال پیدا نشد؛ سهمیه مصرف نشد.",show_alert:true});return;}
  const quota=await consumeImmediateQuota(env,uid);if(!quota.ok){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:quota.error,show_alert:true});return;}
  await enqueueImmediateSeries(env,uid,[row],quota);await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id});await telegramCall(env,"sendMessage",{chat_id:chatId,text:`بررسی فوری این سریال در صف قرار گرفت.\n\nسهمیه باقی‌مانده امروز: ${quota.remaining} نوبت از ۳ نوبت.`});return;
 }
 if(data==="cancel_immediate_check"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id});await telegramCall(env,"sendMessage",{chat_id:chatId,text:"بررسی لغو شد و سهمیه‌ای مصرف نشد."});return;}
 if(data==="cancel_stop"){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id});await telegramCall(env,"sendMessage",{chat_id:chatId,text:"توقف سریال لغو شد."});return;}
 if(data==="confirm_immediate_check"){
  const queued=await env.DB.prepare("SELECT COUNT(*) AS n FROM immediate_queue WHERE telegram_id=?").bind(uid).first();
  if(Number(queued?.n||0)>0){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"درخواست قبلی هنوز در صف است.",show_alert:true});return;}
  const rows=await env.DB.prepare("SELECT id FROM tracked_series WHERE telegram_id=? AND is_active=1 ORDER BY id").bind(uid).all();
  if(!(rows.results||[]).length){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"سریال فعالی وجود ندارد؛ سهمیه مصرف نشد.",show_alert:true});return;}
  const quota=await consumeImmediateQuota(env,uid);
  if(!quota.ok){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:quota.error,show_alert:true});return;}
  await enqueueImmediateSeries(env,uid,rows.results||[],quota);
  await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:`تأیید شد؛ ${quota.remaining} نوبت امروز باقی مانده.`});
  await telegramCall(env,"sendMessage",{chat_id:chatId,text:`درخواست بررسی فوری ${rows.results.length} سریال پذیرفته شد و به‌صورت مرحله‌ای در صف اجرا قرار گرفت تا فشار ناگهانی به سرور ربات وارد نشود.`});return;
 }
 const sm=data.match(/^stop_series:(\d+):(\d+)$/);if(sm){
  const id=Number(sm[1]),row=await env.DB.prepare("SELECT id,name,is_active,manual_stop_count,manual_stop_window_start,manual_stop_prev_at,manual_stop_last_at FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,uid).first();
  if(!row||!row.is_active){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"سریال فعال پیدا نشد.",show_alert:true});return;}
  const now=Date.now(),nextStop=nextManualStopTimestamps(row,now),count=nextStop.count,days=count>=3?10:2;
  if(Number(sm[2])!==count){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"تعداد دفعات توقف تغییر کرده؛ دوباره دستور /stop را بزن.",show_alert:true});return;}
  const lock=new Date(now+days*86400000).toISOString();
  const changed=await env.DB.prepare("UPDATE tracked_series SET is_active=0,manual_stop_count=?,manual_stop_prev_at=?,manual_stop_last_at=?,reactivation_locked_until=?,stop_reason='manual' WHERE id=? AND telegram_id=? AND is_active=1").bind(count,nextStop.prevAt,nextStop.lastAt,lock,id,uid).run();
  if(!changed.meta?.changes){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"وضعیت سریال تغییر کرده است.",show_alert:true});return;}
  await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id});await notifyStopped(env,uid,id,row.name,"manual");return;
 }
 const m=data.match(/^activate_series:(\d+)$/);if(m){
  const id=Number(m[1]),row=await env.DB.prepare("SELECT id,name,reactivation_locked_until,is_active FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,uid).first();
  if(!row){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"سریال پیدا نشد.",show_alert:true});return;}
  if(row.is_active){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"این سریال از قبل فعال است."});return;}
  if(row.reactivation_locked_until&&Date.parse(row.reactivation_locked_until)>Date.now()){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:`هنوز مجاز نیست؛ ${formatRemaining((Date.parse(row.reactivation_locked_until)-Date.now())/1000)} باقی مانده.`,show_alert:true});return;}
  const cap=await canRegisterSeries(env,uid,true);if(!cap.ok){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:cap.error,show_alert:true});return;}
  const activated=await env.DB.prepare("UPDATE tracked_series SET is_active=1,last_episode_found_at=CURRENT_TIMESTAMP,stop_reason=NULL,reactivation_locked_until=NULL WHERE id=? AND telegram_id=? AND is_active=0 AND (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(id,uid,uid).run();
  if(!activated.meta?.changes){await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"حداکثر ۲۰ سریال فعال داری یا وضعیت تغییر کرده است.",show_alert:true});return;}
  await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id});await telegramCall(env,"sendMessage",{chat_id:chatId,text:`▶️ پیگیری «${row.name}» دوباره فعال شد.`});return;
 }
 await telegramCall(env,"answerCallbackQuery",{callback_query_id:q.id,text:"دکمه ناشناخته است."});
}
async function telegramCall(env, method, payload){
  if(!env.BOT_TOKEN) throw new Error("BOT_TOKEN تنظیم نشده است.");
  const response = await fetch(`https://api.telegram.org/bot${String(env.BOT_TOKEN).trim()}/${method}`, {
    method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify(payload)
  });
  const data = await response.json().catch(()=>null);
  if(!response.ok || !data?.ok) throw new Error(data?.description || `Telegram API ${method} failed`);
  if((method==="sendMessage"||method==="sendPhoto") && env.DB && data.result?.message_id && !/https?:\/\//i.test(String(payload?.text||payload?.caption||""))){
    await ensureSchema(env);
    await env.DB.prepare("INSERT OR REPLACE INTO bot_prompts (telegram_id,chat_id,message_id) VALUES (?,?,?)")
      .bind(String(payload.chat_id),String(payload.chat_id),Number(data.result.message_id)).run();
  }
  return data.result;
}
function buildEpisodeUrl(pattern, episode){
  return pattern.replace(/\*+/g, stars => String(episode).padStart(stars.length,"0"));
}
function parseSize(response){
  const range=response.headers.get("content-range");
  if(response.status===206){
    const m=range&&range.match(/\/(\d+)$/);
    return m?Number(m[1]):null; // Content-Length on a 206 response is only the partial chunk.
  }
  if(range){const m=range.match(/\/(\d+)$/);if(m)return Number(m[1]);}
  const len=Number(response.headers.get("content-length")||0);
  return Number.isFinite(len)&&len>0?len:null;
}
function isHtmlResponse(response){
  return (response.headers.get("content-type")||"").toLowerCase().includes("text/html");
}
async function checkEpisode(url){
  try{
    let response=await fetch(url,{method:"HEAD",redirect:"follow",cf:{cacheTtl:0,cacheEverything:false}});
    let size=parseSize(response);
    if(response.ok && !isHtmlResponse(response) && size) return {valid:true,size};
    const headTransient=response.status===401||response.status===403||response.status===429||response.status>=500;
    if(response.body) await response.body.cancel().catch(()=>{});
    response=await fetch(url,{method:"GET",headers:{Range:"bytes=0-0"},redirect:"follow",cf:{cacheTtl:0,cacheEverything:false}});
    size=parseSize(response);
    const valid=(response.status===200 || response.status===206) && !isHtmlResponse(response);
    if(response.body) await response.body.cancel().catch(()=>{});
    const transient=headTransient||response.status===401||response.status===403||response.status===429||response.status>=500||isHtmlResponse(response);
    return {valid,size,error:transient};
  }catch{return {valid:false,size:null,error:true};}
}
function formatSize(bytes){
  if(bytes===null || bytes===undefined || !Number.isFinite(bytes))return "نامشخص";
  if(bytes>=1024**3)return (bytes/1024**3).toFixed(2)+" GB";
  if(bytes>=1024**2)return (bytes/1024**2).toFixed(1)+" MB";
  if(bytes>=1024)return (bytes/1024).toFixed(1)+" KB";
  return bytes+" B";
}
async function scanSeries(env, series){
 let episode=Number(series.next_episode||series.start_episode),checked=0,found=0,checkError=false;
 const end=Number(series.follow_until||0);
 if(end>0 && episode>end){
  await env.DB.prepare("UPDATE tracked_series SET is_active=0,stop_reason='follow_until' WHERE id=? AND telegram_id=?").bind(series.id,series.telegram_id).run();
  return {checked,found,checkError,ended:true};
 }
 for(let count=0;count<MAX_EPISODES_PER_RUN;count++,episode++){
  if(end>0 && episode>end)break;
  const url=buildEpisodeUrl(series.url_pattern,episode);
  const auxiliaryUrl=series.auxiliary_url_pattern?buildEpisodeUrl(series.auxiliary_url_pattern,episode):null;
  const check=await checkEpisode(url);checked++;
  if(!check.valid){checkError=!!check.error;break;} // Stop on the first unavailable episode; transient host failures do not count as absence.
  found++;
  const isFinal=end>0 && episode===end;
  await env.DB.prepare(`INSERT OR IGNORE INTO tracked_episodes
    (series_id,telegram_id,series_name,episode,url,size_bytes,tracking_ended,auxiliary_url)
    VALUES (?,?,?,?,?,?,?,?)`).bind(series.id,series.telegram_id,series.name,episode,url,check.size,isFinal?1:0,auxiliaryUrl).run();
  await env.DB.prepare("UPDATE tracked_series SET next_episode=?,is_active=?,last_checked_at=CURRENT_TIMESTAMP,last_episode_found_at=CURRENT_TIMESTAMP,stop_reason=CASE WHEN ?=1 THEN 'follow_until' ELSE stop_reason END WHERE id=? AND telegram_id=?")
    .bind(episode+1,isFinal?0:1,isFinal?1:0,series.id,series.telegram_id).run();
  if(isFinal)break;
 }
 await env.DB.prepare("UPDATE tracked_series SET last_checked_at=CURRENT_TIMESTAMP WHERE id=? AND telegram_id=?").bind(series.id,series.telegram_id).run();
 return {checked,found,checkError,limitReached:found===MAX_EPISODES_PER_RUN};
}
function getJalaliLatinDate(date=new Date()){
  try{
    const formatter=new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-latn",{timeZone:"Asia/Tehran",year:"numeric",month:"2-digit",day:"2-digit"});
    const parts=formatter.formatToParts(date);
    const year=parts.find(p=>p.type==="year")?.value||"0000";
    const month=parts.find(p=>p.type==="month")?.value||"00";
    const day=parts.find(p=>p.type==="day")?.value||"00";
    return `${year}-${month}-${day}`;
  }catch{
    return date.toISOString().slice(0,10);
  }
}
function buildShareBotUrl(env,episodeUrl){
  const base=String(env.SHARE_BOT_URL||"").trim();
  if(!base||!episodeUrl)return null;
  const candidate=base+episodeUrl;
  return candidate.length<=4000?candidate:null;
}
function formatJalaliDateTime(value){
 const d=value?new Date(String(value).replace(" ","T")+(/Z|[+-]\d\d:\d\d$/.test(String(value))?"":"Z")):new Date();
 try{return new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-latn",{timeZone:"Asia/Tehran",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(d).replace(/،/g," ");}catch{return getJalaliLatinDate(d);}
}

function escapeHtmlText(str){
  return String(str??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}
async function deliverNotifications(env, onlyTelegramId=null){
  let notifyFilter="";
  if(onlyTelegramId){
    const pref=await env.DB.prepare("SELECT notify_enabled FROM user_settings WHERE telegram_id=?").bind(String(onlyTelegramId)).first();
    if(pref && !pref.notify_enabled)notifyFilter=" AND tracking_ended=1";
  }else{
    notifyFilter=" AND (tracking_ended=1 OR telegram_id IN (SELECT telegram_id FROM user_settings WHERE notify_enabled=1))";
  }
  const pendingMessages=await env.DB.prepare(`SELECT id,series_id,telegram_id,series_name,episode,url,size_bytes,tracking_ended,auxiliary_url,detected_at
    FROM tracked_episodes WHERE message_sent=0 ${onlyTelegramId?"AND telegram_id=?":""}${notifyFilter} ORDER BY telegram_id,series_id,episode`).bind(...(onlyTelegramId?[String(onlyTelegramId)]:[])).all();
  for(const row of (pendingMessages.results||[])){
    const lines=[
      `🎬 ${row.series_name}`,
      `قسمت ${row.episode} | حجم: ${formatSize(row.size_bytes)}\n\n📅 تاریخ: ${formatJalaliDateTime(row.detected_at)}\n\n🔗 ${row.url}`
    ];
    if(row.tracking_ended)lines.push("✅ پیگیری این سریال به قسمت تعیین‌شده رسید و به‌صورت خودکار متوقف شد.");
    const keyboard=[];
    const shareUrl=buildShareBotUrl(env,row.url);
    if(shareUrl)keyboard.push([{text:"دانلود با تلگرام",url:shareUrl}]);
    keyboard.push([{text:"کپی لینک",copy_text:{text:row.url}}]);
    if(row.auxiliary_url)keyboard.push([{text:"لینک کمکی",url:row.auxiliary_url}]);
    if(row.tracking_ended)keyboard.push([{text:"▶️ فعال‌سازی مجدد",callback_data:`activate_series:${row.series_id}`}]);
    await telegramCall(env,"sendMessage",{
      chat_id:row.telegram_id,
      text:lines.join("\n\n"),
      disable_web_page_preview:true,
      ...(keyboard.length?{reply_markup:{inline_keyboard:keyboard}}:{})
    });
    await env.DB.prepare("UPDATE tracked_episodes SET message_sent=1 WHERE id=?").bind(row.id).run();
  }
}
async function deliverPendingTxt(env, onlyTelegramId=null){
  const pendingTxt=await env.DB.prepare(`SELECT id,telegram_id,series_name,episode,url,size_bytes,detected_at,tracking_ended
    FROM tracked_episodes WHERE txt_sent=0 ${onlyTelegramId?"AND telegram_id=?":""} ORDER BY telegram_id,detected_at,series_name,episode`).bind(...(onlyTelegramId?[String(onlyTelegramId)]:[])).all();
  const byUser=new Map();
  for(const row of (pendingTxt.results||[])){
    const key=String(row.telegram_id);
    if(!byUser.has(key))byUser.set(key,[]);
    byUser.get(key).push(row);
  }
  const jalaliDate=getJalaliLatinDate(new Date());
  for(const [telegramId,rows] of byUser){
    const content=rows.map(r=>r.url).filter(Boolean).join("\n");
    const caption=[
      `<b>📦 لینک‌های دانلود (${escapeHtmlText(jalaliDate)})</b>`,
      "💡 این فایل شامل لینک‌های مستقیم دانلود است و می‌توانید آن را در برنامه‌های مدیریت دانلود وارد کنید.",
      "",
      "📱 راهنمای اندروید",
      "• <a href=\"https://advanceddownloadmanager.com/blog/how-to-use-advanced-download-manager/\">ADM</a>",
      "",
      "💻 راهنمای ویندوز",
      "• <a href=\"https://www.internetdownloadmanager.com/support/import_downloads.html\">IDM</a>",
      "• <a href=\"https://www.freedownloadmanager.org/\">FDM</a>"
    ].join("\n").slice(0,1020);
    const form=new FormData();
    form.set("chat_id",telegramId);
    form.set("parse_mode","HTML");
    form.set("caption",caption);
    form.set("document",new Blob(["\uFEFF"+content],{type:"text/plain;charset=utf-8"}),`Series_Links_${jalaliDate}.txt`);
    const response=await fetch(`https://api.telegram.org/bot${String(env.BOT_TOKEN).trim()}/sendDocument`,{method:"POST",body:form});
    const data=await response.json().catch(()=>null);
    if(!response.ok || !data?.ok)throw new Error(data?.description||"ارسال فایل TXT ناموفق بود.");
    for(const row of rows)await env.DB.prepare("UPDATE tracked_episodes SET txt_sent=1 WHERE id=?").bind(row.id).run();
  }
}
async function runDailyCheck(env){
  if(!env.DB || !env.BOT_TOKEN)throw new Error("برای بررسی خودکار، اتصال DB و BOT_TOKEN باید تنظیم باشند.");
  await ensureSchema(env);
  const result=await env.DB.prepare("SELECT id,telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active FROM tracked_series WHERE is_active=1 ORDER BY id").all();
  for(const series of (result.results||[])){
    try{await scanSeries(env,series);}catch(error){console.error("Series scan failed",series.id,error?.message||error);}
  }
  await deliverNotifications(env);
  await deliverPendingTxt(env);
}
async function tehranParts(date=new Date()){
 const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Tehran",hour:"2-digit",minute:"2-digit",year:"numeric",month:"2-digit",day:"2-digit",hourCycle:"h23"}).formatToParts(date);
 const v=Object.fromEntries(parts.map(p=>[p.type,p.value]));
 const year=Number(v.year),month=Number(v.month),day=Number(v.day);
 const utcDate=new Date(Date.UTC(year,month-1,day));
 const weekday=utcDate.getUTCDay();
 const monday=new Date(Date.UTC(year,month-1,day-((weekday+6)%7)));
 const weekKey=`${monday.getUTCFullYear()}-${String(monday.getUTCMonth()+1).padStart(2,"0")}-${String(monday.getUTCDate()).padStart(2,"0")}`;
 return {time:`${v.hour}:${v.minute}`,date:`${v.year}-${v.month}-${v.day}`,weekday,weekKey};
}
async function processOneImmediateQueue(env){
 const job=await env.DB.prepare("SELECT q.id,q.telegram_id,q.series_id,s.id AS sid,s.name,s.url_pattern,s.auxiliary_url_pattern,s.start_episode,s.follow_until,s.next_episode,s.is_active FROM immediate_queue q LEFT JOIN tracked_series s ON s.id=q.series_id AND s.telegram_id=q.telegram_id ORDER BY q.created_at,q.id LIMIT 1").first();
 if(!job)return;
 if(!job.sid||!job.is_active){
  await env.DB.prepare("DELETE FROM immediate_queue WHERE id=?").bind(job.id).run();
  const left=await env.DB.prepare("SELECT COUNT(*) AS n FROM immediate_queue WHERE telegram_id=?").bind(job.telegram_id).first();
  if(Number(left?.n||0)===0)await sendImmediateQueueFinished(env,job.telegram_id);
  return;
 }
 try{
  const scan=await scanSeries(env,{id:job.sid,telegram_id:job.telegram_id,name:job.name,url_pattern:job.url_pattern,auxiliary_url_pattern:job.auxiliary_url_pattern,start_episode:job.start_episode,follow_until:job.follow_until,next_episode:job.next_episode,is_active:job.is_active});
  await deliverNotifications(env,job.telegram_id);
  if(scan?.checkError)throw new Error("Temporary source-server failure during queued scan.");
  if(scan?.limitReached){
   const latest=await env.DB.prepare("SELECT is_active FROM tracked_series WHERE id=? AND telegram_id=?").bind(job.series_id,job.telegram_id).first();
   if(latest?.is_active){
    await env.DB.prepare("UPDATE immediate_queue SET created_at=strftime('%Y-%m-%d %H:%M:%f','now'),attempts=0 WHERE id=?").bind(job.id).run();
    await deliverNotifications(env,job.telegram_id);
    return;
   }
  }
  await env.DB.prepare("DELETE FROM immediate_queue WHERE id=?").bind(job.id).run();
  const left=await env.DB.prepare("SELECT COUNT(*) AS n FROM immediate_queue WHERE telegram_id=?").bind(job.telegram_id).first();
  if(Number(left?.n||0)===0)await sendImmediateQueueFinished(env,job.telegram_id);
 }catch(error){
  console.error("Queued immediate scan failed",job.series_id,error?.message||error);
  const upd=await env.DB.prepare("UPDATE immediate_queue SET attempts=attempts+1 WHERE id=?").bind(job.id).run();
  const latest=await env.DB.prepare("SELECT attempts FROM immediate_queue WHERE id=?").bind(job.id).first();
  if(Number(latest?.attempts||0)>=3){
   await env.DB.prepare("INSERT OR REPLACE INTO immediate_failures (telegram_id,series_id,series_name,episode) VALUES (?,?,?,?)").bind(String(job.telegram_id),Number(job.series_id),String(job.name||"سریال نامشخص"),Number(job.next_episode||job.start_episode||0)).run();
   await env.DB.prepare("DELETE FROM immediate_queue WHERE id=?").bind(job.id).run();
   const left=await env.DB.prepare("SELECT COUNT(*) AS n FROM immediate_queue WHERE telegram_id=?").bind(job.telegram_id).first();
   if(Number(left?.n||0)===0)await sendImmediateQueueFinished(env,job.telegram_id);
  }
 }
}
async function autoStopOneStaleSeries(env){
 const row=await env.DB.prepare(`SELECT s.id,s.telegram_id,s.name,s.url_pattern,s.auxiliary_url_pattern,s.start_episode,s.follow_until,s.next_episode,s.is_active,s.last_episode_found_at FROM tracked_series s JOIN user_settings u ON u.telegram_id=s.telegram_id WHERE s.is_active=1 AND s.last_episode_found_at IS NOT NULL AND (s.last_checked_at IS NULL OR datetime(s.last_checked_at)<=datetime('now','-1 day')) AND datetime(s.last_episode_found_at, '+' || (CASE WHEN u.auto_stop_weeks BETWEEN 3 AND 6 THEN u.auto_stop_weeks ELSE 3 END * 7) || ' days')<=CURRENT_TIMESTAMP ORDER BY s.last_episode_found_at LIMIT 1`).first();
 if(!row)return false;
 const today=await tehranParts();
 try{
  const scan=await scanSeries(env,row);
  await env.DB.prepare("UPDATE tracked_series SET last_scheduled_check_date=? WHERE id=? AND telegram_id=?").bind(today.date,row.id,row.telegram_id).run();
  await deliverNotifications(env,row.telegram_id);
  if(scan?.checkError)return true;
 }catch(error){console.error("Stale-series verification failed",row.id,error?.message||error);return true;}
 const latest=await env.DB.prepare("SELECT is_active,last_episode_found_at FROM tracked_series WHERE id=? AND telegram_id=?").bind(row.id,row.telegram_id).first();
 if(latest?.is_active && latest.last_episode_found_at===row.last_episode_found_at){
  const changed=await env.DB.prepare("UPDATE tracked_series SET is_active=0,stop_reason='auto' WHERE id=? AND telegram_id=? AND is_active=1").bind(row.id,row.telegram_id).run();
  if(changed.meta?.changes)await notifyStopped(env,row.telegram_id,row.id,row.name,"auto");
 }
 return true;
}
async function runScheduledTasks(env){
 if(!env.DB||!env.BOT_TOKEN)throw new Error("اتصال DB و BOT_TOKEN تنظیم نشده است.");
 await ensureSchema(env);
 const staleSeriesProcessed=await autoStopOneStaleSeries(env);
 await processOneImmediateQueue(env);
 const now=await tehranParts();
 const toMinutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3,5));
 const users=await env.DB.prepare("SELECT telegram_id,check_time,txt_time,txt_day,daily_enabled,notify_enabled,txt_enabled,last_check_date,last_txt_date,last_txt_week FROM user_settings ORDER BY check_time,telegram_id").all();
 const dueUsers=[];
 for(const u of (users.results||[])){
  const elapsed=toMinutes(now.time)-toMinutes(u.check_time);
  if(u.daily_enabled && u.last_check_date!==now.date && elapsed>=0 && elapsed<60){
   const pending=await env.DB.prepare("SELECT id,telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active FROM tracked_series WHERE telegram_id=? AND is_active=1 AND (last_scheduled_check_date IS NULL OR last_scheduled_check_date<>?) ORDER BY id LIMIT 1").bind(u.telegram_id,now.date).first();
   if(pending)dueUsers.push({user:u,series:pending});
   else {
    const remaining=await env.DB.prepare("SELECT COUNT(*) AS n FROM tracked_series WHERE telegram_id=? AND is_active=1 AND (last_scheduled_check_date IS NULL OR last_scheduled_check_date<>?)").bind(u.telegram_id,now.date).first();
    if(Number(remaining?.n||0)===0){
     await env.DB.prepare("UPDATE user_settings SET last_check_date=? WHERE telegram_id=?").bind(now.date,u.telegram_id).run();
     if(u.notify_enabled)await deliverNotifications(env,u.telegram_id);
    }
   }
  }
 }
 // One daily series is scheduled per minute; an immediate-queue item may also be processed.
 // Each scan is capped at five episodes to keep outbound requests bounded.
 if(dueUsers.length && !staleSeriesProcessed){
  const chosen=dueUsers[0];
  try{await scanSeries(env,chosen.series);}
  catch(e){console.error("Scheduled scan failed",chosen.series.id,e?.message||e);}
  await env.DB.prepare("UPDATE tracked_series SET last_scheduled_check_date=? WHERE id=? AND telegram_id=?").bind(now.date,chosen.series.id,chosen.series.telegram_id).run();
  if(chosen.user.notify_enabled)await deliverNotifications(env,chosen.user.telegram_id);
  const remaining=await env.DB.prepare("SELECT COUNT(*) AS n FROM tracked_series WHERE telegram_id=? AND is_active=1 AND (last_scheduled_check_date IS NULL OR last_scheduled_check_date<>?)").bind(chosen.user.telegram_id,now.date).first();
  if(Number(remaining?.n||0)===0)await env.DB.prepare("UPDATE user_settings SET last_check_date=? WHERE telegram_id=?").bind(now.date,chosen.user.telegram_id).run();
 }
 // Weekly TXT is sent once on each user's selected Tehran weekday and time,
 // after that day's scheduled scan has completed.
 for(const u of (users.results||[])){
  if(u.txt_enabled && Number(u.txt_day??4)===now.weekday && u.txt_time<=now.time && u.last_txt_week!==now.weekKey){
   if(!u.daily_enabled || u.last_check_date===now.date){
    await deliverPendingTxt(env,u.telegram_id);
    await env.DB.prepare("UPDATE user_settings SET last_txt_week=?,last_txt_date=? WHERE telegram_id=?").bind(now.weekKey,now.date,u.telegram_id).run();
   }
  }
 }
}
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  if(url.pathname==="/app")return new Response(APP,{headers:{"content-type":"text/html; charset=UTF-8","cache-control":"no-store"}});
  if(url.pathname==="/webhook" && request.method==="POST")return handleWebhook(request,env);
  if(url.pathname==="/setup-webhook"){
   if(url.searchParams.get("key")!==env.WEBHOOK_SECRET || !env.WEBHOOK_SECRET || !env.BOT_TOKEN)return new Response("Forbidden",{status:403});
   const base=`https://api.telegram.org/bot${String(env.BOT_TOKEN).trim()}/`;
   const result=await fetch(base+"setWebhook",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({url:`${url.origin}/webhook`,secret_token:env.WEBHOOK_SECRET})});
   const webhookResult=await result.json().catch(()=>({ok:false,description:"پاسخ setWebhook قابل خواندن نیست"}));
   const appBase=String(env.APP_URL||url.origin).replace(/\/$/,"");
   const botName=await fetch(base+"setMyName",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:"پایش لینک مستقیم دانلود"})});
   const botNameResult=await botName.json().catch(()=>({ok:false,description:"پاسخ setMyName قابل خواندن نیست"}));
   const menu=await fetch(base+"setChatMenuButton",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({menu_button:{type:"web_app",text:"🔗 پایش لینک مستقیم دانلود",web_app:{url:appBase+"/app"}}})});
   const menuResult=await menu.json().catch(()=>({ok:false,description:"پاسخ تنظیم منوی پیش‌فرض قابل خواندن نیست"}));
   const commands=await fetch(base+"setMyCommands",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({commands:[{command:"start",description:"شروع و نمایش راهنما"},{command:"add",description:"ثبت سریال جدید"},{command:"list",description:"نمایش سوابق سریال‌ها"},{command:"edit",description:"ویرایش سریال"},{command:"delete",description:"حذف سریال"},{command:"stop",description:"توقف دستی پیگیری"},{command:"activate",description:"فعال‌سازی مجدد"},{command:"check",description:"بررسی فوری همه سریال‌ها"},{command:"suggestions",description:"نمایش پیشنهادهای مدیر برای همه"},{command:"help",description:"راهنمای دستورات"},{command:"suggest_add",description:"درخواست افزودن پیشنهاد"},{command:"suggest_delete",description:"درخواست حذف پیشنهاد"}]})});
   const commandsResult=await commands.json().catch(()=>({ok:false,description:"پاسخ setMyCommands قابل خواندن نیست"}));
   return json({webhook:webhookResult,bot_name:botNameResult,menu:menuResult,commands:commandsResult},webhookResult.ok&&menuResult.ok&&botNameResult.ok?200:502);
  }
  const suggestionImage=url.pathname.match(/^\/api\/suggestion-image\/(\d+)$/);
  if(suggestionImage&&request.method==="GET"){
   if(!env.DB)return new Response("Not found",{status:404});await ensureSchema(env);const row=await env.DB.prepare("SELECT poster_key,poster_file_id FROM admin_series_suggestions WHERE id=?").bind(Number(suggestionImage[1])).first();if(!row)return new Response("Not found",{status:404});
   if(row.poster_key&&env.SUGGESTION_IMAGES){const obj=await env.SUGGESTION_IMAGES.get(row.poster_key);if(obj)return new Response(obj.body,{headers:{"content-type":obj.httpMetadata?.contentType||"image/jpeg","cache-control":"public, max-age=3600"}});}
   if(row.poster_file_id){try{const f=await telegramCall(env,"getFile",{file_id:row.poster_file_id});const res=await fetch(`https://api.telegram.org/file/bot${String(env.BOT_TOKEN).trim()}/${f.file_path}`);if(res.ok)return new Response(res.body,{headers:{"content-type":res.headers.get("content-type")||"image/jpeg","cache-control":"public, max-age=3600"}});}catch(e){console.error("Poster proxy failed",e?.message||e);}}
   await reportPosterFailure(env,`پوستر پیشنهاد #${suggestionImage[1]}`,"فایل تصویر پیدا نشد یا از منبع تصویر قابل دریافت نبود.");
   return new Response("Not found",{status:404});
  }
  const adminSuggestionMatch=url.pathname.match(/^\/api\/suggestions\/(\d+)$/);
  if(adminSuggestionMatch && request.method==="PUT"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},401);
   if(!isAdmin(env,identity.telegramId))return json({error:"فقط مدیر مجاز به ویرایش پیشنهادهاست."},403);
   await ensureSchema(env);const id=Number(adminSuggestionMatch[1]);const old=await env.DB.prepare("SELECT id FROM admin_series_suggestions WHERE id=?").bind(id).first();if(!old)return json({error:"پیشنهاد پیدا نشد."},404);
   const b=await request.json().catch(()=>({}));const checked=validateSeriesBody({name:b.name,url_pattern:b.url_pattern,start_episode:b.start_episode,follow_until:b.follow_until});if(checked.error)return json({error:checked.error},400);let aux;try{aux=validateAuxPattern(b.auxiliary_url_pattern);}catch(e){return json({error:e.message},400);}
   let posterSql="",posterValue=null;if(Object.prototype.hasOwnProperty.call(b,"poster_url")){const poster=await verifyPosterUrl(env,String(b.poster_url||""),"ویرایش پوستر پیشنهاد مدیر");posterSql=",poster_url=?,poster_file_id=NULL,poster_key=NULL";posterValue=poster||null;}
   if(posterSql)await env.DB.prepare("UPDATE admin_series_suggestions SET name=?,url_pattern=?,auxiliary_url_pattern=?,start_episode=?,follow_until=?"+posterSql+" WHERE id=?").bind(checked.name,checked.pattern,aux,checked.start,checked.until,posterValue,id).run();
   else await env.DB.prepare("UPDATE admin_series_suggestions SET name=?,url_pattern=?,auxiliary_url_pattern=?,start_episode=?,follow_until=? WHERE id=?").bind(checked.name,checked.pattern,aux,checked.start,checked.until,id).run();
   return json({ok:true,message:"اطلاعات پیشنهاد به‌روزرسانی شد."});
  }
  if(url.pathname==="/api/suggestions" && request.method==="GET"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},identity.membershipRequired?403:401);
   await ensureSchema(env);
   const rows=await env.DB.prepare("SELECT id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,poster_url,poster_file_id,poster_key,notice_text,notice_color,COALESCE(suggested_by,'مدیر') AS suggested_by FROM admin_series_suggestions ORDER BY id DESC").all();
   return json({is_admin:isAdmin(env,identity.telegramId),suggestions:(rows.results||[]).map(x=>({...x,has_poster:!!(x.poster_url||x.poster_file_id||x.poster_key)}))});
  }
  if(url.pathname==="/api/suggestions/from-series" && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},identity.membershipRequired?403:401);
   await ensureSchema(env);const body=await request.json().catch(()=>({}));const id=numberValue(body?.series_id);
   if(!Number.isSafeInteger(id)||id<1)return json({error:"شناسه سریال معتبر نیست."},400);
   const row=await env.DB.prepare("SELECT id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,identity.telegramId).first();
   if(!row)return json({error:"سریال پیدا نشد یا متعلق به حساب شما نیست."},404);
   const dup=await env.DB.prepare("SELECT id FROM admin_series_suggestions WHERE url_pattern=? OR name=?").bind(row.url_pattern,row.name).first();
   if(dup)return json({ok:true,already_exists:true,message:"این سریال از قبل در فهرست پیشنهادی وجود دارد."});
   const display=identity.username?"@"+identity.username:(identity.firstName||"کاربر");
   const ins=await env.DB.prepare("INSERT INTO admin_series_suggestions (name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,created_by,suggested_by) VALUES (?,?,?,?,?,?,?)").bind(row.name,row.url_pattern,row.auxiliary_url_pattern||null,Number(row.start_episode),Number(row.follow_until),identity.telegramId,display).run();
   return json({ok:true,id:Number(ins.meta?.last_row_id||0),message:"سریال مستقیماً به فهرست پیشنهادی اضافه شد."});
  }
  if(url.pathname==="/api/suggestion-requests" && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},identity.membershipRequired?403:401);
   await ensureSchema(env);const b=await request.json().catch(()=>({}));const type=String(b?.request_type||"add");
   if(type==="add"){
    const checked=validateSeriesBody({name:b.name,url_pattern:b.url_pattern,start_episode:b.start_episode,follow_until:b.follow_until});if(checked.error)return json({error:checked.error},400);let aux;try{aux=validateAuxPattern(b.auxiliary_url_pattern);}catch(e){return json({error:e.message},400);}
    const poster=await verifyPosterUrl(env,String(b.poster_url||""),"پیشنهاد کاربر در مینی‌اپ");
    const display=b.show_name===true?(identity.username?"@"+identity.username:(identity.firstName||"کاربر")):"کاربر مهمان";
    const ins=await env.DB.prepare("INSERT INTO suggestion_requests (requester_id,requester_username,requester_name,request_type,name,url_pattern,start_episode,follow_until,user_message,poster_url,requester_display) VALUES (?,?,?,?,?,?,?,?,?,?,?)").bind(identity.telegramId,identity.username||"",identity.firstName||"","add",checked.name,checked.pattern,checked.start,checked.until,String(b.user_message||"").slice(0,1000),poster||null,display).run();
    await sendRequestToAdmin(env,ins.meta.last_row_id);return json({ok:true,message:"درخواست برای مدیر ارسال شد."});
   }
   if(type==="delete"){
    const id=numberValue(b.suggestion_id);if(!Number.isSafeInteger(id)||id<1)return json({error:"شناسه پیشنهاد معتبر نیست."},400);
    const row=await env.DB.prepare("SELECT id,name FROM admin_series_suggestions WHERE id=?").bind(id).first();if(!row)return json({error:"این پیشنهاد پیدا نشد."},404);
    const ins=await env.DB.prepare("INSERT INTO suggestion_requests (requester_id,requester_username,requester_name,request_type,suggestion_id,name,user_message,requester_display) VALUES (?,?,?,?,?,?,?,?)").bind(identity.telegramId,identity.username||"",identity.firstName||"","delete",id,row.name,String(b.user_message||"").slice(0,1000),"کاربر مهمان").run();
    await sendRequestToAdmin(env,ins.meta.last_row_id);return json({ok:true,message:"درخواست حذف برای مدیر ارسال شد."});
   }
   return json({error:"نوع درخواست معتبر نیست."},400);
  }
  if(url.pathname==="/api/suggestion-image-error" && request.method==="POST"){
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},401);
   const b=await request.json().catch(()=>({}));const id=numberValue(b?.suggestion_id);const row=await env.DB.prepare("SELECT name,poster_url FROM admin_series_suggestions WHERE id=?").bind(id).first();
   if(row)await reportPosterFailure(env,`پیشنهاد «${row.name}»`,"تصویر در مینی‌اپ بارگذاری نشد: "+(row.poster_url||"آدرس پوستر/فایل ذخیره‌شده"));
   return json({ok:true});
  }
  const suggestionAdd=url.pathname.match(/^\/api\/suggestions\/(\d+)\/add$/);
  if(suggestionAdd && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},identity.membershipRequired?403:401);
   await ensureSchema(env);const id=numberValue(suggestionAdd[1]);
   const suggestion=await env.DB.prepare("SELECT id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until FROM admin_series_suggestions WHERE id=?").bind(id).first();
   if(!suggestion)return json({error:"این پیشنهاد دیگر وجود ندارد یا توسط مدیر حذف شده است."},404);
   const body=await request.json().catch(()=>({}));
   const mine=await env.DB.prepare("SELECT id,name,url_pattern FROM tracked_series WHERE telegram_id=? ORDER BY id DESC").bind(identity.telegramId).all();
   const targetPattern=normalizeSeriesPattern(suggestion.url_pattern);
   const duplicate=(mine.results||[]).find(x=>normalizeSeriesPattern(x.url_pattern)===targetPattern);
   if(duplicate)return json({error:`این سریال قبلاً در فهرست شما ثبت شده است. سریال ثبت‌شده: «${duplicate.name}»؛ لینک مستقیم این پیشنهاد با لینک آن یکسان است.`,reason:"duplicate_link",existing_name:duplicate.name},409);
   const similar=(mine.results||[]).find(x=>similarSeriesName(x.name,suggestion.name));
   if(similar && body?.force_similar!==true)return json({error:`یک سریال با نام مشابه «${similar.name}» اما با لینک متفاوت در فهرست شما وجود دارد.`,reason:"similar_name",existing_name:similar.name},409);
   const capacity=await canRegisterSeries(env,identity.telegramId,true);if(!capacity.ok)return json({error:capacity.error},403);
   const inserted=await env.DB.prepare("INSERT INTO tracked_series (telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active,last_episode_found_at) SELECT ?,?,?,?,?,?,?,1,CURRENT_TIMESTAMP WHERE (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(identity.telegramId,suggestion.name,suggestion.url_pattern,suggestion.auxiliary_url_pattern||null,Number(suggestion.start_episode),Number(suggestion.follow_until),Number(suggestion.start_episode),identity.telegramId).run();
   if(!inserted.meta?.changes)return json({error:"حداکثر ۲۰ سریال فعال داری؛ ابتدا یکی را متوقف کن."},403);
   return json({ok:true,message:`سریال «${suggestion.name}» اضافه شد.`});
  }
  const shareMatch=url.pathname.match(/^\/api\/series\/(\d+)\/share$/);
  if(shareMatch && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},identity.membershipRequired?403:401);
   await ensureSchema(env);const id=Number(shareMatch[1]);
   const row=await env.DB.prepare("SELECT id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,identity.telegramId).first();
   if(!row)return json({error:"سریال پیدا نشد یا متعلق به حساب شما نیست."},404);
   const token=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");
   const now=Math.floor(Date.now()/1000),expires=now+7*86400;
   const snapshot={name:row.name,url_pattern:row.url_pattern,auxiliary_url_pattern:row.auxiliary_url_pattern||null,start_episode:Number(row.start_episode),follow_until:Number(row.follow_until),next_episode:Number(row.next_episode||row.start_episode)};
   await env.DB.prepare("INSERT INTO series_shares (token,owner_telegram_id,series_snapshot,created_at,expires_at) VALUES (?,?,?,?,?)").bind(token,identity.telegramId,JSON.stringify(snapshot),now,expires).run();
   const username=await getBotUsername(env);
   return json({ok:true,token,expires_at:expires,link:`https://t.me/${username}?start=share_${token}`});
  }
  if(url.pathname==="/api/check-pattern" && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},401);
   await ensureSchema(env);
   const userCapacity=await canRegisterSeries(env,identity.telegramId,false);if(!userCapacity.ok)return json({error:userCapacity.error},403);
   const now=Math.floor(Date.now()/1000),rate=await env.DB.prepare("SELECT last_pattern_check_at FROM user_settings WHERE telegram_id=?").bind(identity.telegramId).first();
   const wait=rate?.last_pattern_check_at?Math.max(0,60-(now-Number(rate.last_pattern_check_at))):0;
   if(wait>0)return json({error:`برای بررسی دوباره الگوی لینک ${formatRemaining(wait)} صبر کن.`},429);
   const rateUpdate=await env.DB.prepare("UPDATE user_settings SET last_pattern_check_at=? WHERE telegram_id=? AND (last_pattern_check_at IS NULL OR last_pattern_check_at<=?)").bind(now,identity.telegramId,now-60).run();
   if(!rateUpdate.meta?.changes)return json({error:"درخواست بررسی الگو خیلی زود تکرار شده؛ یک دقیقه صبر کن."},429);
   const b=await request.json().catch(()=>null),pattern=String(b?.pattern||"").trim(),start=Number(b?.start||1);
   if(!/^https?:\/\//i.test(pattern)||!pattern.includes("*")||!Number.isInteger(start)||start<1)return json({error:"الگوی لینک یا شماره شروع معتبر نیست."},400);
   let last=0,checked=0;for(let ep=start;ep<start+10;ep++){const r=await checkEpisode(buildEpisodeUrl(pattern,ep));checked++;if(!r.valid)break;last=ep;}
   return json({ok:true,last_found:last||null,next_episode:last?last+1:start,checked,limit_reached:checked===10&&last===start+9});
  }
  if(url.pathname==="/api/check-now" && request.method==="GET"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},401);
   await ensureSchema(env);
   const active=await env.DB.prepare("SELECT COUNT(*) AS n FROM tracked_series WHERE telegram_id=? AND is_active=1").bind(identity.telegramId).first();
   const queued=await env.DB.prepare("SELECT COUNT(*) AS n FROM immediate_queue WHERE telegram_id=?").bind(identity.telegramId).first();
   const day=await quotaDayKey(),q=await env.DB.prepare("SELECT immediate_count,immediate_day,immediate_last_at FROM user_settings WHERE telegram_id=?").bind(identity.telegramId).first();
   const used=String(q?.immediate_day||"")===day?Number(q?.immediate_count||0):0,remaining=Math.max(0,3-used),now=Math.floor(Date.now()/1000),wait=q?.immediate_last_at?Math.max(0,3600-(now-Number(q.immediate_last_at))):0;
   const error=wait?`برای بررسی فوری بعدی ${formatRemaining(wait)} صبر کن. سهمیه باقی‌مانده: ${remaining} بار از ۳ بار. شارژ مجدد ساعت ۸ صبح تهران.`:remaining<=0?`سهمیه امروز تمام شده است؛ ۰ بار از ۳ بار باقی مانده. زمان تا شارژ مجدد: ${formatRemaining(await secondsUntilDailyReset())}.`:null;
   return json({active_count:Number(active?.n||0),queued_count:Number(queued?.n||0),remaining,wait,error});
  }
  if(url.pathname==="/api/check-now" && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},401);
   await ensureSchema(env);
   const body=await request.json().catch(()=>null);if(body?.confirmed!==true)return json({error:"ابتدا تأیید بررسی فوری لازم است."},400);
   const queued=await env.DB.prepare("SELECT COUNT(*) AS n FROM immediate_queue WHERE telegram_id=?").bind(identity.telegramId).first();
   if(Number(queued?.n||0)>0)return json({error:"درخواست بررسی فوری قبلی هنوز در صف است؛ پس از پایان آن دوباره درخواست بده."},409);
   const rows=await env.DB.prepare("SELECT id,telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active FROM tracked_series WHERE telegram_id=? AND is_active=1 ORDER BY id").bind(identity.telegramId).all();
   if(!(rows.results||[]).length)return json({ok:true,message:"سریال فعالی برای بررسی وجود ندارد؛ سهمیه‌ای مصرف نشد."});
   const quota=await consumeImmediateQuota(env,identity.telegramId);if(!quota.ok)return json({error:quota.error,remaining:quota.remaining,wait:quota.wait},quota.status||429);
   await enqueueImmediateSeries(env,identity.telegramId,rows.results||[],quota);
   return json({ok:true,remaining:quota.remaining,message:`درخواست بررسی ${rows.results.length} سریال پذیرفته شد و به‌صورت مرحله‌ای در صف اجرا قرار گرفت تا فشار ناگهانی به سرور ربات وارد نشود. سهمیه باقی‌مانده امروز: ${quota.remaining} بار از ۳ بار.`});
  }
  if(url.pathname==="/api/settings" && (request.method==="GET"||request.method==="PUT")){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},401);
   await ensureSchema(env);
   if(request.method==="GET"){
    const existing=await env.DB.prepare("SELECT telegram_id FROM user_settings WHERE telegram_id=?").bind(identity.telegramId).first();
    if(!existing){
     await env.DB.prepare("INSERT OR IGNORE INTO user_settings (telegram_id) VALUES (?)").bind(identity.telegramId).run();
    }
    const settings=await env.DB.prepare("SELECT check_time,txt_time,txt_day,daily_enabled,notify_enabled,txt_enabled,auto_stop_weeks FROM user_settings WHERE telegram_id=?").bind(identity.telegramId).first();return json({settings});
   }
   const existingUser=await env.DB.prepare("SELECT telegram_id FROM user_settings WHERE telegram_id=?").bind(identity.telegramId).first();
   if(!existingUser){
    await env.DB.prepare("INSERT OR IGNORE INTO user_settings (telegram_id) VALUES (?)").bind(identity.telegramId).run();
   }
   const b=await request.json().catch(()=>null);const ct=String(b?.check_time||""),tt=String(b?.txt_time||""),td=Number(b?.txt_day??4),weeks=Number(b?.auto_stop_weeks||3);
   const toMinutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3,5));
   if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(ct)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(tt)||toMinutes(tt)<toMinutes(ct)+60)return json({error:"ساعت TXT نباید قبل از پایان بازه یک‌ساعته بررسی روزانه باشد."},400);
   if(!Number.isInteger(td)||td<0||td>6)return json({error:"روز ارسال هفتگی معتبر نیست."},400);
   if(!Number.isInteger(weeks)||weeks<3||weeks>6)return json({error:"مدت توقف خودکار باید بین ۳ تا ۶ هفته باشد."},400);
   await env.DB.prepare("INSERT INTO user_settings (telegram_id,check_time,txt_time,txt_day,daily_enabled,notify_enabled,txt_enabled,auto_stop_weeks) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(telegram_id) DO UPDATE SET check_time=excluded.check_time,txt_time=excluded.txt_time,txt_day=excluded.txt_day,daily_enabled=excluded.daily_enabled,notify_enabled=excluded.notify_enabled,txt_enabled=excluded.txt_enabled,auto_stop_weeks=excluded.auto_stop_weeks").bind(identity.telegramId,ct,tt,td,b.daily_enabled?1:0,b.notify_enabled?1:0,b.txt_enabled?1:0,weeks).run();try{await telegramCall(env,"sendMessage",{chat_id:identity.telegramId,text:"✅ تنظیمات با موفقیت ذخیره شد."});}catch(e){console.error("Settings confirmation message failed",e?.message||e);}return json({ok:true});
  }
  const stopMatch=url.pathname.match(/^\/api\/series\/(\d+)\/stop$/);
  if(stopMatch && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},401);
   await ensureSchema(env);const id=Number(stopMatch[1]);
   const row=await env.DB.prepare("SELECT id,name,is_active,manual_stop_count,manual_stop_window_start,manual_stop_prev_at,manual_stop_last_at FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,identity.telegramId).first();
   if(!row)return json({error:"سریال پیدا نشد."},404);if(!row.is_active)return json({error:"این سریال از قبل متوقف شده است."},409);
   const now=Date.now(),nextStop=nextManualStopTimestamps(row,now),count=nextStop.count,days=count>=3?10:2;
   const warning=count>=3?"این سومین غیرفعال‌سازی دستی در بازه هفت‌روزه است؛ با تأیید، فعال‌سازی مجدد تا ۱۰ روز ممکن نیست (۴۸ ساعت + ۸ روز).":"با غیرفعال‌سازی دستی، تا ۴۸ ساعت امکان فعال‌سازی مجدد این سریال را نخواهی داشت.";
   const body=await request.json().catch(()=>null);if(body?.confirmed!==true)return json({warning,lock_days:days,stop_number:count});
   if(Number(body.expected_stop_number)!==count)return json({error:"تعداد دفعات توقف تغییر کرده؛ دوباره تلاش کن تا هشدار به‌روز نمایش داده شود."},409);
   const lock=new Date(now+days*86400000).toISOString();
   const changed=await env.DB.prepare("UPDATE tracked_series SET is_active=0,manual_stop_count=?,manual_stop_prev_at=?,manual_stop_last_at=?,reactivation_locked_until=?,stop_reason='manual' WHERE id=? AND telegram_id=? AND is_active=1").bind(count,nextStop.prevAt,nextStop.lastAt,lock,id,identity.telegramId).run();
   if(!changed.meta?.changes)return json({error:"وضعیت سریال تغییر کرده است؛ فهرست را تازه‌سازی کن."},409);
   await notifyStopped(env,identity.telegramId,id,row.name,"manual");return json({ok:true,message:"پیگیری متوقف شد و اعلان ارسال شد."});
  }
  const activateMatch=url.pathname.match(/^\/api\/series\/(\d+)\/activate$/);
  if(activateMatch && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);if(identity.error)return json({error:identity.error},401);
   await ensureSchema(env);const id=Number(activateMatch[1]);
   const row=await env.DB.prepare("SELECT id,name,is_active,reactivation_locked_until FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,identity.telegramId).first();
   if(!row)return json({error:"سریال پیدا نشد."},404);if(row.is_active)return json({ok:true,message:"این سریال از قبل فعال است."});
   if(row.reactivation_locked_until&&Date.parse(row.reactivation_locked_until)>Date.now())return json({error:`فعال‌سازی هنوز مجاز نیست؛ ${formatRemaining((Date.parse(row.reactivation_locked_until)-Date.now())/1000)} باقی مانده.`},429);
   const cap=await canRegisterSeries(env,identity.telegramId,true);if(!cap.ok)return json({error:cap.error},403);
   const activated=await env.DB.prepare("UPDATE tracked_series SET is_active=1,last_episode_found_at=CURRENT_TIMESTAMP,stop_reason=NULL,reactivation_locked_until=NULL WHERE id=? AND telegram_id=? AND is_active=0 AND (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(id,identity.telegramId,identity.telegramId).run();
   if(!activated.meta?.changes)return json({error:"حداکثر ۲۰ سریال فعال داری یا وضعیت تغییر کرده است."},403);
   try{await telegramCall(env,"sendMessage",{chat_id:identity.telegramId,text:`▶️ پیگیری «${row.name}» دوباره فعال شد.`});}catch(e){console.error("Activation confirmation message failed",e?.message||e);}
   return json({ok:true,message:"پیگیری دوباره فعال شد."});
  }
  if(url.pathname==="/api/series" && request.method==="GET" || url.pathname.startsWith("/api/series/") || url.pathname==="/api/series" && request.method==="POST"){
   if(!env.DB)return json({error:"اتصال D1 با نام DB پیدا نشد."},500);
   const identity=await getTelegramUser(request,env);
   if(identity.error)return json({error:identity.error},401);
   await ensureSchema(env);
  if(url.pathname==="/api/series" && request.method==="GET"){
    const rows=await env.DB.prepare("SELECT id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active,created_at,last_checked_at,manual_stop_count,reactivation_locked_until,stop_reason FROM tracked_series WHERE telegram_id=? ORDER BY id DESC").bind(identity.telegramId).all();
    return json({series:rows.results||[]});
   }
   if(url.pathname==="/api/series" && request.method==="POST"){
    const body=await request.json().catch(()=>null), checked=validateSeriesBody(body);
    if(checked.error)return json({error:checked.error},400);
    const capacity=await canRegisterSeries(env,identity.telegramId);if(!capacity.ok)return json({error:capacity.error},403);
    const {name,pattern,start,until}=checked;let aux;try{aux=validateAuxPattern(body?.auxiliary_url_pattern);}catch(e){return json({error:e.message},400);}
    const inserted=await env.DB.prepare("INSERT INTO tracked_series (telegram_id,name,url_pattern,auxiliary_url_pattern,start_episode,follow_until,next_episode,is_active,last_episode_found_at) SELECT ?,?,?,?,?,?,?,1,CURRENT_TIMESTAMP WHERE (SELECT COUNT(*) FROM tracked_series WHERE telegram_id=? AND is_active=1)<20").bind(identity.telegramId,name,pattern,aux,start,until,start,identity.telegramId).run();
    if(!inserted.meta?.changes)return json({error:"حداکثر ۲۰ سریال می‌تواند هم‌زمان فعال باشد."},403);
    return json({ok:true,id:Number(inserted.meta?.last_row_id||0)});
   }
   const match=url.pathname.match(/^\/api\/series\/(\d+)$/);
   if(match){
    const id=Number(match[1]);
    if(!Number.isSafeInteger(id)||id<1)return json({error:"شناسه سریال نامعتبر است."},400);
    if(request.method==="PUT"){
     const body=await request.json().catch(()=>null), checked=validateSeriesBody(body);
     if(checked.error)return json({error:checked.error},400);
     const {name,pattern,start,until}=checked;let aux;try{aux=validateAuxPattern(body?.auxiliary_url_pattern);}catch(e){return json({error:e.message},400);}
     const old=await env.DB.prepare("SELECT start_episode,next_episode,follow_until,is_active FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,identity.telegramId).first();
     if(!old)return json({error:"سریال پیدا نشد یا متعلق به حساب شما نیست."},404);
     const startChanged=Number(old.start_episode)!==start;
     const next=startChanged?start:Number(old.next_episode||start);
     if(old.is_active && until>0 && next>until)return json({error:"برای توقف دستی از گزینه «توقف دستی» استفاده کن تا محدودیت فعال‌سازی اعمال شود."},400);
     const active=Number(old.is_active);
     await env.DB.prepare("UPDATE tracked_series SET name=?,url_pattern=?,auxiliary_url_pattern=?,start_episode=?,follow_until=?,next_episode=?,is_active=? WHERE id=? AND telegram_id=?")
       .bind(name,pattern,aux,start,until,next,active,id,identity.telegramId).run();
     await env.DB.prepare("UPDATE tracked_episodes SET series_name=? WHERE series_id=? AND telegram_id=? AND message_sent=0 AND txt_sent=0")
       .bind(name,id,identity.telegramId).run();
     return json({ok:true});
    }
    if(request.method==="DELETE"){
     await env.DB.prepare("DELETE FROM immediate_queue WHERE series_id=? AND telegram_id=?").bind(id,identity.telegramId).run();
     await env.DB.prepare("DELETE FROM tracked_episodes WHERE series_id=? AND telegram_id=?").bind(id,identity.telegramId).run();
     const result=await env.DB.prepare("DELETE FROM tracked_series WHERE id=? AND telegram_id=?").bind(id,identity.telegramId).run();
     if(!result.meta?.changes)return json({error:"سریال پیدا نشد یا متعلق به حساب شما نیست."},404);
     return json({ok:true});
    }
   }
   return json({error:"مسیر پیدا نشد."},404);
  }
  return new Response("Series Tracker is running!");
 },
 async scheduled(controller,env,ctx){
  ctx.waitUntil(runScheduledTasks(env).catch(error=>console.error("Scheduled Series Tracker run failed",error?.message||error)));
 }
};
