/* GA4 consent-gated analytics for the public portfolio.
 * Never send SQL text, user names, emails, or account identifiers.
 * The private preview does not load this tag. */
(()=>{'use strict';
const ID='G-2912KD54LW', CONSENT_KEY='satyam-ga4-consent-v1';
if(location.hostname!=='satyam7869.github.io')return;
const allowed={
 resume_download:/^portfolio$/,
 project_open:/^(sales-etl|dirty-cafe|lakehouse)$/,
 demo_complete:/^etl-story$/,
 lesson_complete:/^day-(0[1-9]|1[0-9]|2[01])$/,
 exercise_complete:/^(sql-filter|sql-duplicates|sql-revenue|sql-quality|weekly)$/,
 return_visit:/^portfolio$/
};
let isFrame=false;
try{isFrame=window.top!==window&&window.parent.location.origin===location.origin}catch{return}
function readChoice(){try{return localStorage.getItem(CONSENT_KEY)}catch{return null}}
let choice=readChoice(), started=false;
const disabled='ga-disable-'+ID;
window[disabled]=true;
function g(){window.dataLayer.push(arguments)}
function cleanUrl(input){if(!input)return '';try{const u=new URL(input,location.origin);return u.origin+u.pathname}catch{return ''}}
function start(){
 if(choice!=='granted')return;
 window[disabled]=false;
 if(started){window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});return}
 started=true;
 window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||g;
 window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 window.gtag('js',new Date());
 window.gtag('config',ID,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,page_location:cleanUrl(location.href),page_referrer:cleanUrl(document.referrer)});
 const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(script);
}
function removeGaCookies(){
 for(const cookie of document.cookie.split(';')){
  const name=cookie.split('=')[0].trim();if(name==='_ga'||name==='_ga_'+ID.slice(2)){
   document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax; Secure';
   document.cookie=name+'=; Max-Age=0; path=/; domain='+location.hostname+'; SameSite=Lax; Secure';
  }
 }
}
function decide(value){choice=value;try{localStorage.setItem(CONSENT_KEY,value)}catch{}
 if(value==='granted')start();else{
  window[disabled]=true;if(started&&window.gtag)window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});removeGaCookies();
 }
 if(banner)banner.hidden=true;
}
function event(name,subject){
 if(!Object.hasOwn(allowed,name)||typeof subject!=='string'||!allowed[name].test(subject))return;
 if(isFrame){try{window.parent.portfolioGA4?.record(name,subject)}catch{}return}
 if(choice!=='granted'||!started||window[disabled]||typeof window.gtag!=='function')return;
 window.gtag('event',name==='return_visit'?'return_day_signal':name,{content_subject:subject,send_to:ID});
}
window.portfolioGA4={record:event};
window.addEventListener('portfolio:engagement',e=>{if(e.detail)event(e.detail.name,e.detail.subject)});
if(isFrame)return; // Parent handles popup events and consent without duplicate pageviews.
let banner;
const style=document.createElement('style');style.textContent=`
.ga-privacy{position:fixed;bottom:16px;left:16px;width:min(440px,calc(100vw - 32px));max-width:440px;box-sizing:border-box;padding:16px 17px;z-index:220;background:var(--panel,#142132);color:var(--text,#f1f5f9);border:1px solid var(--line,#42526a);border-radius:14px;box-shadow:0 12px 40px #0005;font:inherit;font-size:14px;line-height:1.5}
.ga-privacy[hidden]{display:none!important}.ga-privacy strong{display:block;font-size:16px;margin-bottom:5px;color:inherit}.ga-privacy p{margin:0 0 12px;color:var(--muted,#bbc4d2);font-size:13px}.ga-privacy a{color:var(--accent,#55d9ec)}.ga-privacy-actions{display:flex;gap:8px;flex-wrap:wrap}.ga-privacy-actions button{font:inherit;font-size:13px;line-height:1.3;padding:9px 12px;border:1px solid var(--line,#566780);border-radius:8px;color:inherit;background:transparent;cursor:pointer;flex:1}.ga-privacy-actions button:focus-visible,.ga-privacy-toggle:focus-visible{outline:2px solid var(--accent,#55d9ec)}.ga-privacy-toggle{font:inherit;font-size:12px;padding:4px 7px;color:var(--muted,#8598ac);border:0;background:transparent;cursor:pointer;text-decoration:underline;white-space:nowrap}.ga-privacy-toggle:hover{color:var(--accent,#55d9ec)}
@media(max-width:520px){.ga-privacy{left:12px;bottom:10px;width:calc(100vw - 24px);padding:14px}}
`;document.head.append(style);
banner=document.createElement('section');banner.className='ga-privacy';banner.setAttribute('aria-label','Analytics preferences');
banner.innerHTML='<strong>Analytics preferences</strong><p>This portfolio uses optional Google Analytics cookies to understand visits, downloads and learning activity. Allow or decline analytics; the website and practice tools work either way. Advertising features are disabled. Cloudflare Web Analytics measures basic traffic separately. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">Google privacy details</a>.</p><div class="ga-privacy-actions"><button type="button" data-choice="granted">Allow analytics</button><button type="button" data-choice="denied">Decline analytics</button></div>';
banner.hidden=choice==='granted'||choice==='denied';document.body.append(banner);
banner.querySelectorAll('button[data-choice]').forEach(b=>b.addEventListener('click',()=>decide(b.dataset.choice)));
const toggle=document.createElement('button');toggle.type='button';toggle.className='ga-privacy-toggle';toggle.textContent='Analytics preferences';toggle.addEventListener('click',()=>{banner.hidden=!banner.hidden;if(!banner.hidden)banner.querySelector('button')?.focus()});
const footer=document.querySelector('footer');if(footer)footer.append(toggle);else document.body.append(toggle);
if(choice==='granted')start();
addEventListener('storage',e=>{if(e.key!==CONSENT_KEY)return;if(e.newValue==='granted'||e.newValue==='denied'){choice=e.newValue;if(choice==='granted')start();else{window[disabled]=true;if(started&&window.gtag)window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});removeGaCookies()}banner.hidden=true}});
})();