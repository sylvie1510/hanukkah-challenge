// shared data + helpers for the kit
const KIT = {
  codes: ["זוזי", "zuzi"],
  nights: [
    {n:0, title:"לפני היום הראשון", sub:"הלוואי ש...", audio:"intro", img:["wish-card"], task:"../halevai/", store:"halevai-v1"},
    {n:1, title:"תפילת הגשטלט", sub:"מחובה לבחירה", audio:"night1", img:["night1-card","night1-task"], task:"../night1/", store:"night1-v1"},
    {n:2, title:"אנחנו לא יודעים הכול", sub:"מסימני קריאה לסימני שאלה", audio:"night2", img:["night2-task"], task:"../night2/", store:"night2-v1"},
    {n:3, title:"מה אני אוהבת בו", sub:"מלחשוב טוב, להגיד טוב", audio:"night3", img:["night3-task"], task:"../night3/", store:"night3-v2"},
    {n:4, title:"פשוט תודה", sub:"כלום לא מובן מאליו. הכול נס.", audio:"night4", img:[], task:"../night4/", store:"night4-v4"},
    {n:5, title:"הזמנות לחיבור", sub:"לראות את ההזמנה ולהיענות", audio:"night5", img:[], task:"../night5/", store:"night5-v1"},
    {n:6, title:"לבקש מה כן", sub:"מתלונה לבקשה", audio:"night6", img:[], task:"../night6/", store:"night6-v1"},
    {n:7, title:"הסיפור שאני מספרת", sub:"מעובדה לפרשנות נדיבה", audio:"night7", img:[], task:"../night7b/", store:"night7c-v1", alt:{label:"גרסת הדלתות המסתובבות", href:"../night7/"}},
    {n:8, title:"ויהי אור", sub:"פתק של משאלה, ליד האור", audio:"night8", img:[], task:"../night8/", store:"night8-v2"},
    {n:9, title:"הסיכום שלי", sub:"זוזי, את לא עץ", audio:null, img:[], task:"../summary/", store:"summary-v1"}
  ],
  get(k){try{return JSON.parse(localStorage.getItem(k)||"null")}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
  state(){return Object.assign({ok:false,start:null,done:[]},KIT.get("kit-state")||{})},
  save(s){KIT.set("kit-state",s)},
  dayIndex(s){if(!s.start)return -1;const a=new Date(s.start);a.setHours(0,0,0,0);const b=new Date();b.setHours(0,0,0,0);return Math.round((b-a)/864e5)},
  unlockDay(n){return n<=1?0:n-1},            // intro+1 on day 0, night n on day n-1, summary with night 8
  isOpen(s,n){const d=KIT.dayIndex(s);const u=n===9?7:KIT.unlockDay(n);return d>=u},
  openDate(s,n){const d=new Date(s.start);d.setDate(d.getDate()+(n===9?7:KIT.unlockDay(n)));return d},
  autoDone(n){const st=KIT.get(KIT.nights[n].store);if(!st)return false;
    switch(n){
      case 0:return !!st.did; case 1:return !!st.did; case 2:return !!st.did;
      case 3:return !!st.said; case 4:return !!(st.cats&&Object.values(st.cats).flat().some(x=>x&&x.said))||!!st.sent;
      case 5:return !!st.did||!!(st.log&&st.log.some(x=>x.r)); case 6:return !!st.did; case 7:return !!st.did;
      case 8:return !!st.folded; case 9:return !!st.did;}
    return false},
  isDone(s,n){return s.done.includes(n)||KIT.autoDone(n)}
};
