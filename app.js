{
const T = {
 en:{tag:'Custom-rules Ludo',lang:'Language',players:'Players',name:'Player',start:'Start game',resume:'Resume saved game',rules:'Rules',menu:'Menu',
  roll:'Roll',rollAgain:'Six! Roll again',turn:"{n}'s turn",pick:'Pick a roll, tap a piece',rollHint:'Tap Roll. All rolls are collected first, then you move.',
  triple:'Triple 6 cancelled — roll again',needSix:'Roll cancelled: a 6 is needed to open a piece',wall:'Roll cancelled: opponent Double wall',exact:'Roll cancelled: exact roll needed to enter home',odd:'Roll cancelled: a Double moves only with 2, 4 or 6',noMove:'Roll cancelled: no valid move for all rolls',
  invalid:'That move is not allowed with this roll',pickWho:'Which piece to move?',partner:'partner',penalty:'Must Kata missed! Penalty — your piece was cut',cap:'Cut! No bonus roll',formed:'Double formed',broke:'Double split on the stoppage',home:'A piece reached home',
  fin:'{n} finished — place {p}',over:'Game over',sound:'Settings',music:'Music',sfx:'Sound effects',voice:'Voice announcements',sNote:'Voice uses your phone’s text-to-speech. For Bangla, install the Bangla voice in Google Text-to-speech settings.',
  v_six:'Six! Roll again',v_turn:'{n}, your turn',v_triple:'Three sixes! Cancelled, roll again',v_cap:'Cut! Sent back home',v_penalty:'Must Kata missed! Your piece is cut. Weren’t you watching?',v_home:'Home!',v_formed:'Double!',v_broke:'Double broken',v_invalid:'Not allowed',v_over:'Game over! {n} wins',newGame:'New game',dupe:'Each player needs a different colour',close:'Got it',
  teamUp:'Team Up (2 vs 2)',teamNote:'Needs 4 players. Partners sit diagonally: Red + Yellow vs Green + Blue. Applies to new games.',team:'Team {n}',
  shareOn:'All your pieces are out — your rolls can now move your partner’s pieces too',v_share:'You can now move your partner’s pieces too',share:'Can move partner',
  pickTeam:'Pick a roll, tap your or partner’s piece',partnerPenalty:'Must Kata missed! Penalty — your partner’s piece was cut',v_partnerPenalty:'Must Kata missed! Your partner’s piece is cut. Weren’t you watching?',
  teamWin:'Team {n} wins!',
  teamRule:'Team Up (4 players): partners sit diagonally, Red + Yellow vs Green + Blue. Once all 4 of your pieces are out of the yard, your rolls can also move your partner’s pieces. Partners never cut each other or make a Double together, and a partner’s Double is not a wall. Must Kata counts only against the other team. A team wins when all 8 of its pieces are home.',
  colors:['Red','Green','Yellow','Blue'],place:['1st','2nd','3rd','4th'],
  rulesList:['Roll first, move after: 6 gives another roll; all rolls are collected, then used one by one (on one piece or several).','Every roll must be usable. If not, the whole set is cancelled and the turn passes.','Three 6s in a row are cancelled, but you roll again.','No bonus rolls — not for cutting, reaching home, or a penalty.','Must Kata: if you can cut an opponent and you don’t, the piece that could have cut goes back to its yard. There are no hints.','Two of your pieces on a normal square make a Double (not on stoppages). A Double moves only with 2, 4 or 6 at half the count (6 = 3 squares) and cannot move in the same set it was formed.','A Double splits when it lands on a stoppage. An opponent’s Double is a wall for single pieces: land on it exactly, pass next turn. Only a Double can cut a Double.','Last 5 squares: no cutting, no Double rules. Enter home with the exact roll.','A 6 brings a piece out onto its start square.']},
 bn:{tag:'নিজস্ব নিয়মের লুডু',lang:'ভাষা',players:'খেলোয়াড়',name:'খেলোয়াড়',start:'খেলা শুরু',resume:'আগের খেলা চালু করুন',rules:'নিয়ম',menu:'মেনু',
  roll:'দান মারুন',rollAgain:'ছক্কা! আবার মারুন',turn:'{n}-এর পালা',pick:'দান বাছুন, গুটিতে চাপ দিন',rollHint:'দান মারুন। আগে সব দান জমা হবে, তারপর চালবেন।',
  triple:'পরপর তিন ৬ বাতিল, আবার দান',needSix:'দান বাতিল: গুটি খুলতে ৬ লাগবে',wall:'দান বাতিল: সামনে প্রতিপক্ষের ডাবলের দেয়াল',exact:'দান বাতিল: ঘরে ঢুকতে ঠিক দান লাগবে',odd:'দান বাতিল: ডাবল শুধু ২, ৪, ৬ দিয়ে চলে',noMove:'দান বাতিল: সব দান চালার মতো চাল নেই',
  invalid:'এই দান দিয়ে এই চাল হবে না',pickWho:'কোন গুটি চালবেন?',partner:'পার্টনার',penalty:'মাস্ট কাটা মিস! পেনাল্টি কার্যকর — আপনার গুটি কাটা গেল',cap:'কাটা! কোনো বোনাস দান নেই',formed:'ডাবল তৈরি হলো',broke:'স্টপেজে ডাবল ভেঙে গেল',home:'গুটি ঘরে ঢুকেছে',
  fin:'{n} শেষ করেছে — {p}',over:'খেলা শেষ',sound:'সেটিংস',music:'মিউজিক',sfx:'সাউন্ড ইফেক্ট',voice:'কণ্ঠে ঘোষণা',sNote:'কণ্ঠ আপনার ফোনের টেক্সট-টু-স্পিচ দিয়ে চলে। বাংলার জন্য Google Text-to-speech সেটিংসে বাংলা ভয়েস ইনস্টল করুন।',
  v_six:'ছক্কা উঠেছে! আবার মারুন',v_turn:'{n}, আপনার পালা',v_triple:'পরপর তিন ছক্কা বাতিল, আবার মারুন',v_cap:'কেটে দিয়েছে! ঘরে ফেরত',v_penalty:'মাস্ট কাটা মিস! আপনার গুটি কাটা গেল, খেয়াল করেননি?',v_home:'গুটি ঘরে ঢুকেছে!',v_formed:'ডাবল হয়েছে!',v_broke:'ডাবল ভেঙে গেছে',v_invalid:'এই চাল হবে না',v_over:'খেলা শেষ! {n} জিতেছে',newGame:'নতুন খেলা',dupe:'প্রত্যেকের আলাদা রঙ লাগবে',close:'বুঝেছি',
  teamUp:'টিম আপ (২ বনাম ২)',teamNote:'শুধু ৪ জন খেললে চালু হবে। পার্টনার কোনাকুনি বসবে: লাল + হলুদ বনাম সবুজ + নীল। নতুন খেলায় কার্যকর।',team:'দল {n}',
  shareOn:'আপনার সব গুটি বের হয়েছে — এখন আপনার দানে পার্টনারের গুটিও চালানো যাবে',v_share:'এখন পার্টনারের গুটিও চালাতে পারবেন',share:'পার্টনারের গুটিও চলবে',
  pickTeam:'দান বাছুন, নিজের বা পার্টনারের গুটিতে চাপ দিন',partnerPenalty:'মাস্ট কাটা মিস! পেনাল্টি — পার্টনারের গুটি কাটা গেল',v_partnerPenalty:'মাস্ট কাটা মিস! পার্টনারের গুটি কাটা গেল, খেয়াল করেননি?',
  teamWin:'দল {n} জিতেছে!',
  teamRule:'টিম আপ (৪ জন): পার্টনার কোনাকুনি বসে, লাল + হলুদ বনাম সবুজ + নীল। আপনার ৪টি গুটিই ঘর থেকে বের হয়ে গেলে আপনার দানে পার্টনারের গুটিও চালানো যাবে। পার্টনার একে অপরকে কাটে না, একসাথে ডাবলও হয় না, আর পার্টনারের ডাবল দেয়াল নয়। মাস্ট কাটা শুধু প্রতিপক্ষ দলের বিরুদ্ধে। দলের ৮টি গুটিই ঘরে ঢুকলে সেই দল জিতবে।',
  colors:['লাল','সবুজ','হলুদ','নীল'],place:['১ম','২য়','৩য়','৪র্থ'],
  rulesList:['আগে দান, পরে চাল: ৬ উঠলে আবার মারবেন; সব দান জমা হলে একটা একটা করে চালবেন (এক গুটিতে বা আলাদা গুটিতে)।','সব দান চালার মতো বৈধ চাল থাকতে হবে, না থাকলে পুরো দান বাতিল, পরের জনের পালা।','পরপর তিন ৬ বাতিল, কিন্তু আবার মারবেন।','কোনো বোনাস দান নেই — কাটলে, ঘরে ঢুকলে বা পেনাল্টিতেও না।','মাস্ট কাটা: কাটার সুযোগ থাকলে কাটতেই হবে। না কাটলে যে গুটি কাটতে পারত সেটি ঘরে ফেরত যাবে। কোনো ইঙ্গিত দেখানো হবে না।','সাধারণ ঘরে নিজের দুই গুটি এক হলে ডাবল (স্টপেজে নয়)। ডাবল শুধু ২, ৪, ৬ দিয়ে অর্ধেক ঘর চলে (৬ = ৩ ঘর), আর যে সেটে তৈরি হলো সেই সেটে চলবে না।','ডাবল স্টপেজে বসলে ভেঙে যায়। প্রতিপক্ষের ডাবল সিঙ্গেল গুটির জন্য দেয়াল: ঠিক তার ওপর বসুন, পরের পালায় পার হন। ডাবল কাটতে ডাবল লাগে।','শেষ ৫ ঘরে কাটাকাটি বা ডাবলের নিয়ম নেই। ঘরে ঢুকতে ঠিক দান লাগবে।','৬ উঠলে একটি গুটি নিজের শুরুর ঘরে বের হয়।']},
 nk:{tag:'আঙ্গো নিয়মে লুডু',lang:'ভাষা',players:'কয়জন খেলবো',name:'খেলুইড়া',start:'খেলা শুরু করেন',resume:'আগের খেলাডা চালান',rules:'নিয়ম',menu:'মেনু',
  roll:'দান মারেন',rollAgain:'ছক্কা উইটছে! আবার মারেন',turn:'{n}-এর পালা',pick:'দান বাছি গুডিত টিপ দেন',rollHint:'দান মারেন। আগে হগল দান জমা অইবো, হেরপর চাইলবেন।',
  triple:'তিনডা ছক্কা উডি গেছে, আবার মারো',needSix:'দান বাদ: ছক্কা ন উইটলে গুডি বাইর অইতো ন',wall:'দান বাদ: সামনে হেতাগো ডাবলের দেয়াল',exact:'দান বাদ: এক্কেরে ঠিক দান লাগবো',odd:'দান বাদ: ডাবল খালি ২, ৪, ৬ দি চলে',noMove:'দান বাদ: হগল দান চালানির জাগা নাই',
  invalid:'এই দানে এই চাল চইলতো ন',pickWho:'কোন গুডি চালবেন?',partner:'পার্টনার',penalty:'কাডা মিস কইচ্ছেন! জরিমানায় আন্নের গুডি কাডা গেছে',cap:'কাডি দিছে! বোনাস দান নাই কিন্তু',formed:'ডাবল অই গেছে',broke:'স্টপেজে ডাবল ভাঙ্গি গেছে',home:'গুডি ঘরে হান্দাই গেছে',
  fin:'{n} খেলা শেষ কইচ্ছে — {p}',over:'খেলা খতম',sound:'সেটিংস',music:'গান-বাজনা',sfx:'খটখটি আওয়াজ',voice:'মুখে কইবো',sNote:'কথা কয় আন্নের ফোনের টেক্সট-টু-স্পিচ দি। বাংলার লাই Google Text-to-speech-এ বাংলা ভয়েস লামাই লন।',
  v_six:'আন্নের ছক্কা উইটছে! আবার মারেন',v_turn:'{n}, আন্নের পালা',v_triple:'তিনডা ছক্কা উডি গেছে, আবার মারো',v_cap:'কাডি দিছে রে! ঘরে হাডাই দিছে',v_penalty:'আন্নের গুডি মাস্ট কাডা গেছে-গই, খেয়াল করেন ন?',v_home:'গুডি ঘরে হান্দাই গেছে!',v_formed:'ডাবল অই গেছে!',v_broke:'ডাবল ভাঙ্গি গেছে',v_invalid:'এই চাল চইলতো ন',v_over:'খেলা খতম! {n} জিতি গেছে',newGame:'আবার খেলুম',dupe:'হগলের আলাদা রং লাগবো',close:'বুইঝছি',
  teamUp:'জুডি খেলা (২ বনাম ২)',teamNote:'চাইরজন খেইললে চালু অইবো। পার্টনার কোনাকুনি বইবো: লাল + হলুদ বনাম সবুজ + নীল। নতুন খেলায় লাইগবো।',team:'দল {n}',
  shareOn:'আন্নের হগল গুডি বাইর অই গেছে — অন আন্নের দানে পার্টনারের গুডিও চাইলতে হাইরবেন',v_share:'অন পার্টনারের গুডিও চাইলতে হাইরবেন',share:'পার্টনারের গুডিও চইলবো',
  pickTeam:'দান বাছি নিজের বা পার্টনারের গুডিত টিপ দেন',partnerPenalty:'কাডা মিস কইচ্ছেন! জরিমানায় পার্টনারের গুডি কাডা গেছে',v_partnerPenalty:'পার্টনারের গুডি মাস্ট কাডা গেছে-গই, খেয়াল করেন ন?',
  teamWin:'দল {n} জিতি গেছে!',
  teamRule:'জুডি খেলা (চাইরজন): পার্টনার কোনাকুনি বয়, লাল + হলুদ বনাম সবুজ + নীল। আন্নের চাইরডা গুডিই ঘর তুন বাইর অই গেলে আন্নের দানে পার্টনারের গুডিও চাইলতে হাইরবেন। পার্টনার এক্কেনে আরেক্কেনরে কাডে না, এক লগে ডাবলও অয় না, আর পার্টনারের ডাবল দেয়াল না। মাস্ট কাডা খালি হেতাগো দলের লাই। দলের আষ্টডা গুডিই ঘরে হান্দাইলে হেই দল জিতবো।',
  colors:['লাল','সবুজ','হলুদ','নীল'],place:['১ম','২য়','৩য়','৪র্থ'],
  rulesList:['আগে দান, হেরপর চাল: ৬ উইটলে আবার মারবেন; হগল দান জমা অইলে একটা একটা করি চালাইবেন।','হগল দান চালানির মতো চাল থাকন লাগবো, নইলে পুরা দান বাদ, পরের জনের পালা।','পরপর তিনডা ছক্কা বাদ, কিন্তু আবার মারন যাইবো।','কোনো বোনাস দান নাই — কাইটলেও না, ঘরে হান্দাইলেও না।','মাস্ট কাডা: কাডনের সুযোগ থাইকলে কাডন লাইগবো। ন কাইটলে যেই গুডি কাইটতে হাইরতো হেইডা ঘরে ফেরত যাইবো। কেউ দেখাই দিতো ন।','সাধারণ ঘরে নিজের দুইডা গুডি এক অইলে ডাবল (স্টপেজে না)। ডাবল খালি ২, ৪, ৬ দি অর্ধেক ঘর চলে (৬ = ৩ ঘর), আর যেই সেটে বাইনছেন হেই সেটে চইলতো ন।','ডাবল স্টপেজে বইলে ভাঙ্গি যায়। হেতাগো ডাবল সিঙ্গেল গুডির লাই দেয়াল: ঠিক উপরে বইয়েন, পরের পালায় পার অইয়েন। ডাবল কাইটতে ডাবল লাগে।','শেষ ৫ ঘরে কাডাকাডি নাই, ডাবলের নিয়মও নাই। ঘরে হান্দাইতে এক্কেরে ঠিক দান লাগবো।','ছক্কা উইটলে একটা গুডি শুরুর ঘরে বাইর অয়।']}
};
Object.assign(T.en, {
 lMode:'How to play', mLocal:'One phone', mCpu:'vs Computer', mOnline:'Online',
 k_human:'Human', k_cpu:'Computer', k_online:'Online friend', cpuName:'Computer', onlineTag:'Online', onlinePh:'Joins online',
 cpuPlay:'Computer is playing…', waitPl:'Waiting for {n}…',
 online:'Online game', createRoom:'Create room', joinRoom:'Join a room', onNote:'Online needs internet. Friends join with your room code on their own phones.',
 shareCode:'Share this code with your friends', copy:'Copy code', copied:'Copied', seatYou:'You', seatWait:'Waiting…', host:'Host',
 connecting:'Connecting…', waitJoin:'Waiting for friends to join…', waitHost:'Waiting for the host to start…', leave:'Leave',
 jTitle:'Join a room', yourName:'Your name', codePh:'Room code', join:'Join',
 noRoom:'Room not found. Check the code and try again.', roomFull:'This room is full or already started.', netErr:'Could not connect. Check your internet and try again.',
 hostLeft:'The host left, so the game ended.', playerLeft:'{n} left — the computer plays for them now.', needHuman:'At least one player must be Human.', needCode:'Enter the 5-letter room code.'
});
Object.assign(T.bn, {
 lMode:'কীভাবে খেলবেন', mLocal:'এক ফোনে', mCpu:'কম্পিউটারের সাথে', mOnline:'অনলাইন',
 k_human:'মানুষ', k_cpu:'কম্পিউটার', k_online:'অনলাইন বন্ধু', cpuName:'কম্পিউটার', onlineTag:'অনলাইন', onlinePh:'অনলাইনে যোগ দেবে',
 cpuPlay:'কম্পিউটার খেলছে…', waitPl:'{n}-এর জন্য অপেক্ষা…',
 online:'অনলাইন খেলা', createRoom:'রুম খুলুন', joinRoom:'রুমে যোগ দিন', onNote:'অনলাইনে খেলতে ইন্টারনেট লাগবে। বন্ধুরা নিজের ফোনে আপনার রুম কোড দিয়ে যোগ দেবে।',
 shareCode:'এই কোডটি বন্ধুদের দিন', copy:'কোড কপি', copied:'কপি হয়েছে', seatYou:'আপনি', seatWait:'অপেক্ষায়…', host:'হোস্ট',
 connecting:'সংযোগ হচ্ছে…', waitJoin:'বন্ধুদের যোগ দেওয়ার অপেক্ষা…', waitHost:'হোস্ট খেলা শুরু করার অপেক্ষা…', leave:'বেরিয়ে যান',
 jTitle:'রুমে যোগ দিন', yourName:'আপনার নাম', codePh:'রুম কোড', join:'যোগ দিন',
 noRoom:'রুম পাওয়া যায়নি। কোডটি আবার দেখুন।', roomFull:'রুম ভরে গেছে বা খেলা শুরু হয়ে গেছে।', netErr:'সংযোগ হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।',
 hostLeft:'হোস্ট বেরিয়ে গেছে, তাই খেলা শেষ।', playerLeft:'{n} বেরিয়ে গেছে — এখন কম্পিউটার তার হয়ে খেলবে।', needHuman:'অন্তত একজন খেলোয়াড় মানুষ হতে হবে।', needCode:'৫ অক্ষরের রুম কোড দিন।'
});
Object.assign(T.nk, {
 lMode:'কেম্নে খেলবেন', mLocal:'এক ফোনে', mCpu:'কম্পিউটারের লগে', mOnline:'অনলাইন',
 k_human:'মানুষ', k_cpu:'কম্পিউটার', k_online:'অনলাইন দোস্ত', cpuName:'কম্পিউটার', onlineTag:'অনলাইন', onlinePh:'অনলাইনে আইবো',
 cpuPlay:'কম্পিউটার খেইলতাছে…', waitPl:'{n}-র লাই বইয়া আছি…',
 online:'অনলাইন খেলা', createRoom:'রুম খুলেন', joinRoom:'রুমে ঢুকেন', onNote:'অনলাইনে খেলনের লাই ইন্টারনেট লাগবো। দোস্তরা নিজের ফোনে আন্নের রুম কোড দি ঢুকবো।',
 shareCode:'এই কোডডা দোস্তগো দেন', copy:'কোড কপি', copied:'কপি অইছে', seatYou:'আন্নে', seatWait:'বইয়া আছি…', host:'হোস্ট',
 connecting:'জুড়তাছে…', waitJoin:'দোস্তরা আইব, বইয়া থাকেন…', waitHost:'হোস্ট শুরু করবো, বইয়া থাকেন…', leave:'বাইর অন',
 jTitle:'রুমে ঢুকেন', yourName:'আন্নের নাম', codePh:'রুম কোড', join:'ঢুকেন',
 noRoom:'রুম পাইলাম ন। কোডডা আবার দেখেন।', roomFull:'রুম ভরি গেছে নাইলে খেলা শুরু অই গেছে।', netErr:'জুড়ন গেল ন। ইন্টারনেট দেখি আবার চেষ্টা করেন।',
 hostLeft:'হোস্ট চলি গেছে, তাই খেলা খতম।', playerLeft:'{n} চলি গেছে — অন কম্পিউটার তার লাই খেইলবো।', needHuman:'কমপক্ষে একজন মানুষ লাগবো।', needCode:'৫ অক্ষরের রুম কোড দেন।'
});
const BN = '০১২৩৪৫৬৭৮৯';
let L = 'bn';
const num = s => L === 'en' ? String(s) : String(s).replace(/\d/g, d => BN[d]);
const t = (k, v = {}) => T[L][k].replace(/\{(\w)\}/g, (_, x) => num(v[x] ?? ''));
const $ = id => document.getElementById(id);
const COL = ['var(--c0)', 'var(--c1)', 'var(--c2)', 'var(--c3)'];
const HEX = ['#d8332a', '#1f9d55', '#f0b400', '#2a6fdb'];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

/* ---------- board geometry ---------- */
const TRACK = [[1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[14,7],[14,8],[13,8],[12,8],[11,8],[10,8],[9,8],[8,9],[8,10],[8,11],[8,12],[8,13],[8,14],[7,14],[6,14],[6,13],[6,12],[6,11],[6,10],[6,9],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8],[0,7],[0,6]];
const HOMECOL = c => [1,2,3,4,5].map(k => [[k,7],[7,k],[14-k,7],[7,14-k]][c]);
const YARD = [[0,0],[9,0],[9,9],[0,9]];
const FIN = [[6.55,7.5],[7.5,6.55],[8.45,7.5],[7.5,8.45]];
function cellOf(c, i, s) {
  if (s === -1) { const [x, y] = YARD[c]; return [x + 2 + (i % 2) * 2, y + 2 + (i >> 1) * 2, 'y' + c + i]; }
  if (s === 56) return [...FIN[c], 'f' + c];
  if (s > 50) { const [x, y] = HOMECOL(c)[s - 51]; return [x + .5, y + .5, 'h' + c + s]; }
  const q = E.sq(c, s), [x, y] = TRACK[q]; return [x + .5, y + .5, 't' + q];
}
const STAR = 'M0,-.36 L.1,-.12 .35,-.11 .16,.05 .22,.3 0,.16 -.22,.3 -.16,.05 -.35,-.11 -.1,-.12Z';
function drawBoard() {
  let s = '<defs><radialGradient id="gl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>';
  YARD.forEach(([x, y], c) => {
    s += `<rect x="${x}" y="${y}" width="6" height="6" fill="${HEX[c]}"/><rect x="${x+.8}" y="${y+.8}" width="4.4" height="4.4" rx=".5" fill="#fffaf0"/>`;
    for (let i = 0; i < 4; i++) s += `<circle cx="${x+2+(i%2)*2}" cy="${y+2+(i>>1)*2}" r=".62" fill="${HEX[c]}" opacity=".28"/>`;
  });
  TRACK.forEach(([x, y], q) => {
    const st = E.START.indexOf(q);
    s += `<rect x="${x}" y="${y}" width="1" height="1" fill="${st >= 0 ? HEX[st] : '#fffaf0'}" stroke="#8a7350" stroke-width=".04"/>`;
    if (E.SAFE.has(q)) s += `<path d="${STAR}" transform="translate(${x+.5} ${y+.5})" fill="${st >= 0 ? '#fff' : '#b99a5c'}"/>`;
  });
  for (let c = 0; c < 4; c++) HOMECOL(c).forEach(([x, y]) => { s += `<rect x="${x}" y="${y}" width="1" height="1" fill="${HEX[c]}" stroke="#8a7350" stroke-width=".04"/>`; });
  [[0, '6,6 6,9 7.5,7.5'], [1, '6,6 9,6 7.5,7.5'], [2, '9,6 9,9 7.5,7.5'], [3, '6,9 9,9 7.5,7.5']].forEach(([c, p]) => s += `<polygon points="${p}" fill="${HEX[c]}" stroke="#fffaf0" stroke-width=".05"/>`);
  s += '<g id="pcs"></g>';
  $('board').innerHTML = s;
  let p = '';
  for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++)
    p += `<g class="pc" id="p${c}${i}" data-c="${c}" data-i="${i}"><circle class="ring" r=".56" fill="none" stroke="#2a1d10" stroke-width=".1" stroke-dasharray=".18 .09"/><g class="body"><ellipse cx="0" cy=".13" rx=".42" ry=".35" fill="#0005"/><circle r=".42" fill="${HEX[c]}" stroke="#2a1d10" stroke-width=".07"/><circle r=".25" fill="none" stroke="#fff" stroke-width=".07" opacity=".85"/><circle r=".42" fill="url(#gl)"/></g></g>`;
  $('pcs').innerHTML = p;
}

/* ---------- state ---------- */
let G = null, sel = 0, nPlayers = 4, setupPl = [];
let KIND = { 0: 'human', 1: 'human', 2: 'human', 3: 'human' };   // who plays each colour: human (this device) | cpu | remote (online friend)
let mode = 'local';                                               // setup preset: local | cpu | online
const localTurn = () => !!G && !G.over && KIND[E.cur(G)] === 'human';
let teamPref = !!store.get('deshiLudu.team');               // Team Up setting (used only for 4-player games)
const teamLabel = c => t('team', { n: E.teamOf(c) + 1 });
const DEFAULT_COLS = { 2: [0, 2], 3: [0, 1, 2], 4: [0, 1, 2, 3] };
const save = () => { if (!net.role) store.set('deshiLudu.v1', { G, L, kinds: KIND }); };
const pname = c => G.players.find(p => p.c === c).name;

function pips(n) {
  const P = { 1: [[50,50]], 2: [[28,28],[72,72]], 3: [[26,26],[50,50],[74,74]], 4: [[28,28],[72,28],[28,72],[72,72]], 5: [[26,26],[74,26],[50,50],[26,74],[74,74]], 6: [[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]] }[n];
  return `<svg viewBox="0 0 100 100">${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${n === 6 || n === 1 ? '#c22a22' : '#2a1d10'}"/>`).join('')}</svg>`;
}
const speak = k => AU.voice(t(k), L);
function announceTurn(queue) { if (G && !G.over && KIND[E.cur(G)] !== 'cpu') AU.voice(t('v_turn', { n: pname(E.cur(G)) }), L, queue); }
let msgTimer;
function say(txt, bad, c) {
  MSG = { txt, bad, c: c ?? (G ? E.cur(G) : 0) };
  clearTimeout(msgTimer); msgTimer = setTimeout(() => { MSG = null; if (G) renderPads(); }, 3500);
}

const POS = [[], [], [], []], CELL = [[], [], [], []];   // where each piece is drawn, for tap detection
function renderPieces() {
  const groups = {};
  G.colors.forEach(c => G.P[c].forEach((p, i) => { const [x, y, k] = cellOf(c, i, p.s); (groups[k] = groups[k] || []).push({ c, i, x, y, k }); }));
  const OFF = [[0,0]], OFF2 = [[-.22,-.22],[.22,.22],[.22,-.22],[-.22,.22],[0,0],[-.26,0],[.26,0],[0,-.26]];
  const cur = G.over ? -1 : E.cur(G), mov = cur < 0 ? [] : E.movers(G, cur);
  for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) $('p' + c + i).style.display = G.colors.includes(c) ? '' : 'none';
  Object.values(groups).forEach(list => {
    const many = list.length > 1;
    list.forEach((o, n) => {
      const [dx, dy] = many ? OFF2[n % 8] : OFF[0], sc = many ? .68 : 1, el = $('p' + o.c + o.i);
      POS[o.c][o.i] = [o.x + dx, o.y + dy]; CELL[o.c][o.i] = o.k;
      el.style.transform = `translate(${o.x + dx}px,${o.y + dy}px) scale(${sc})`;
      el.classList.toggle('dbl', G.P[o.c][o.i].pr !== null);
      el.classList.toggle('act', mov.includes(o.c) && G.phase === 'move' && KIND[cur] === 'human');
      $('pcs').appendChild(el); // later = on top
    });
  });
}
const TXT = ['#fff', '#fff', '#2a1d10', '#fff'];
let MSG = null, CANCEL = null, rollingDie = null;
function renderPads() {
  const cur = G.over ? -1 : E.cur(G);
  if (sel >= G.dice.length) sel = 0;
  for (let c = 0; c < 4; c++) {
    const pad = $('pad' + c), inGame = G.colors.includes(c);
    pad.className = 'pad' + (inGame ? '' : ' off') + (c === cur ? ' on' : '');
    if (!inGame) { pad.innerHTML = ''; continue; }
    pad.style.setProperty('--pc', HEX[c]); pad.style.setProperty('--pt', TXT[c]);
    const done = G.ranks.includes(c);
    let dice = '', body = '';
    if (c === cur) {
      const show = rollingDie ? G.dice.concat(rollingDie) : G.dice;
      dice = show.map((d, k) => `<button class="die${rollingDie && k === show.length - 1 ? ' rolling' : ''}" data-k="${k}" aria-label="${num(d)}" aria-pressed="${G.phase === 'move' && k === sel}">${pips(d)}</button>`).join('');
      if (KIND[c] !== 'human') body = `<div class="pmsg">${esc(KIND[c] === 'cpu' ? t('cpuPlay') : t('waitPl', { n: pname(c) }))}</div>`;
      else body = G.phase === 'roll'
        ? `<button class="rollb" data-roll="${c}">${esc(G.dice.length ? t('rollAgain') : t('roll'))}</button>`
        : `<div class="pmsg">${esc(t(E.canShare(G, c) ? 'pickTeam' : 'pick'))}</div>`;
    } else if (CANCEL && CANCEL.c === c) {
      dice = CANCEL.dice.map(d => `<span class="die used">${pips(d)}</span>`).join('');
    }
    const m = MSG && MSG.c === c ? `<div class="pmsg ${MSG.bad ? 'bad' : 'good'}" role="status">${esc(MSG.txt)}</div>` : '';
    const place = done && (!G.team || G.over) ? ' · ' + esc(T[L].place[G.team ? (G.ranks.indexOf(c) < 2 ? 0 : 1) : G.ranks.indexOf(c)]) : '';
    const tag = (G.team ? `<span class="ptag">${esc(teamLabel(c))}</span>` : '') + (KIND[c] === 'cpu' ? `<span class="ptag">${esc(t('k_cpu'))}</span>` : KIND[c] === 'remote' ? `<span class="ptag">${esc(t('onlineTag'))}</span>` : '');
    const share = G.team && !G.over && E.canShare(G, c) ? `<span class="pshare">${esc(t('share'))}</span>` : '';
    pad.innerHTML = `<div class="pname"><i class="dot" style="background:${HEX[c]}"></i><b>${esc(pname(c))}</b>${tag}${place}</div>${share}<div class="pdice">${dice}</div>${m}${body}`;
  }
}
function render() {
  hidePick();
  if (!G) return;
  renderPads();
  renderPieces();
}

/* ---------- actions ---------- */
function rand6() { try { const a = new Uint32Array(1); crypto.getRandomValues(a); return 1 + (a[0] % 6); } catch (e) { return 1 + Math.floor(Math.random() * 6); } }
let busy = false, guardTimer;
// A tap on Roll: guests ask the host; everyone else rolls here.
function doRoll() {
  if (busy || !G || G.phase !== 'roll' || !localTurn()) return;
  if (net.role === 'guest') return askHost({ t: 'roll' });
  startRoll(rand6());
}
function askHost(msg) {
  busy = true; try { net.conn.send(msg); } catch (e) { busy = false; return; }
  clearTimeout(guardTimer); guardTimer = setTimeout(() => { if (!rollingDie) busy = false; }, 3000);
}
// runs on the device that owns the game (one phone, or the host); guests get the result by message
function startRoll(d) {
  const prev = E.cur(G), r = E.roll(G, d);
  if (net.role === 'host') netSend({ t: 'roll', d, g: r.g, ev: r.ev, prev });
  playRoll(d, r, prev);
}
function playRoll(d, r, prev) {
  busy = true; AU.sfx('roll');
  CANCEL = null; MSG = null; rollingDie = d; renderPads();
  setTimeout(() => {
    rollingDie = null; G = r.g;
    if (r.ev.type === 'triple') { say(t('triple'), true, prev); AU.sfx('triple'); speak('v_triple'); }
    else if (r.ev.type === 'cancel') { CANCEL = { c: prev, dice: r.ev.dice }; say(t(r.ev.reason), true, prev); AU.sfx('cancel'); AU.voice(t(r.ev.reason), L); announceTurn(true); }
    else if (r.ev.type === 'six') { AU.sfx('six'); speak('v_six'); }
    sel = 0; busy = false; render(); save(); kick();
  }, 420);
}
function boardPoint(e) {
  const svg = $('board'), pt = svg.createSVGPoint();
  pt.x = e.clientX; pt.y = e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}
// A tap picks the current player's piece nearest the finger (within about one square).
// If several are close, one that can move with the selected roll wins.
function tapBoard(e) {
  if (busy || !G || G.phase !== 'move' || !localTurn()) return;
  const cur = E.cur(G), p = boardPoint(e);
  const opts = E.legal(G, cur, G.dice);
  const near = E.movers(G, cur).flatMap(pc => [0, 1, 2, 3].filter(i => G.P[pc][i].s !== 56 && POS[pc][i])
    .map(i => ({ c: pc, i, d: Math.hypot(POS[pc][i][0] - p.x, POS[pc][i][1] - p.y) })))
    .filter(o => o.d < 1.15).sort((a, b) => a.d - b.d);
  if (!near.length) return;
  hidePick();
  const fits = (o, x) => o.c === x.c && (o.i === x.i || o.j === x.i);
  // two colours stacked on one square (you + your partner): let the player choose which one moves
  const stack = near.filter(x => CELL[x.c][x.i] === CELL[near[0].c][near[0].i] && opts.some(o => o.dk === sel && fits(o, x)));
  const cols = [...new Set(stack.map(x => x.c))];
  if (cols.length > 1) { showPick(cols.map(c => stack.find(x => x.c === c)), e); return; }
  let pick = near.find(x => opts.some(o => o.dk === sel && fits(o, x)));
  if (!pick) {
    // selected roll doesn't fit this piece: if only one roll value fits it, use that roll
    const vals = [...new Set(opts.filter(o => fits(o, near[0])).map(o => o.d))];
    if (vals.length === 1) { sel = G.dice.indexOf(vals[0]); pick = near[0]; }
  }
  pick = pick || near[0];
  tapPiece(pick.c, pick.i);
}
function hidePick() { $('pick').classList.remove('open'); }
function showPick(list, e) {
  const cur = E.cur(G);
  $('pickQ').textContent = t('pickWho');
  $('pickRow').innerHTML = list.map((x, k) => `<button data-k="${k}" style="background:${COL[x.c]}">${esc(pname(x.c))}${x.c !== cur ? ' · ' + esc(t('partner')) : ''}</button>`).join('');
  $('pickRow').querySelectorAll('button').forEach(b => b.onclick = ev => { ev.stopPropagation(); const x = list[+b.dataset.k]; hidePick(); tapPiece(x.c, x.i); });
  const box = document.querySelector('#pick .box');
  const w = Math.min(window.innerWidth - 20, 80 * list.length + 30);
  box.style.left = Math.max(w / 2 + 10, Math.min(window.innerWidth - w / 2 - 10, e.clientX)) + 'px';
  box.style.top = Math.max(110, e.clientY - 34) + 'px';
  $('pick').classList.add('open');
}
$('pick').addEventListener('click', hidePick);
// c = colour of the tapped piece (your own, or your partner's in Team Up); auto = played by the computer
function tapPiece(c, i, auto) {
  if (busy || !G || G.phase !== 'move') return;
  const cur = E.cur(G);
  if (!auto && !localTurn()) return;
  if (!E.movers(G, cur).includes(c)) return;
  const opts = E.legal(G, cur, G.dice);
  const m = opts.find(o => o.dk === sel && o.c === c && (o.i === i || o.j === i));
  if (!m) { say(t('invalid'), true, cur); AU.sfx('invalid'); speak('v_invalid'); return; }
  if (net.role === 'guest') return askHost({ t: 'move', dk: m.dk, c: m.c, i, k: m.k });
  execMove(m);
}
function execMove(m) {
  const cur = E.cur(G), prevTurn = G.turn, from = G.P[m.c][m.i].s;
  const r = E.move(G, m);
  if (net.role === 'host') netSend({ t: 'move', m: { c: m.c, i: m.i, k: m.k, to: m.to }, g: r.g, ev: r.ev, cur, prevTurn, from });
  playMove(m, r, cur, prevTurn, from);
}
function playMove(m, r, cur, prevTurn, from) {
  G = r.g; const ev = r.ev;
  const partnerPen = ev.penalty && ev.penaltyColor !== cur;
  AU.sfx('move', m.k === 'exit' ? 1 : m.to - from);
  setTimeout(() => {
    if (ev.penalty) { AU.sfx('mustkata'); speak(partnerPen ? 'v_partnerPenalty' : 'v_penalty'); }
    else if (ev.teamWin !== null) { AU.sfx('finish'); }
    else if (ev.finished !== null) { AU.sfx('finish'); AU.voice(t('fin', { n: pname(ev.finished), p: T[L].place[G.ranks.indexOf(ev.finished)] }), L); }
    else if (ev.cap) { AU.sfx('capture'); speak('v_cap'); }
    else if (ev.home) { AU.sfx('home'); speak('v_home'); }
    else if (ev.formed) { AU.sfx('formed'); speak('v_formed'); }
    else if (ev.broke) { AU.sfx('broke'); speak('v_broke'); }
    if (ev.shareOn && !G.over) AU.voice(t('v_share'), L, true);
    if (G.over) { AU.sfx('gameover'); AU.voice(G.team ? t('teamWin', { n: G.winTeam + 1 }) : t('v_over', { n: pname(G.ranks[0]) }), L, true); }
    else if (G.turn !== prevTurn || G.phase === 'roll') announceTurn(!!(ev.penalty || ev.cap || ev.home || ev.formed || ev.broke || ev.finished !== null));
  }, 260);
  const notes = [];
  if (ev.cap) notes.push(t('cap'));
  if (ev.formed) notes.push(t('formed'));
  if (ev.broke) notes.push(t('broke'));
  if (ev.home) notes.push(t('home'));
  if (ev.finished !== null) notes.push(t('fin', { n: pname(ev.finished), p: T[L].place[G.ranks.indexOf(ev.finished)] }));
  if (ev.shareOn) notes.push(t('shareOn'));
  if (ev.teamWin !== null) notes.push(t('teamWin', { n: ev.teamWin + 1 }));
  if (ev.penalty) say(t(partnerPen ? 'partnerPenalty' : 'penalty'), true, cur); else if (notes.length) say(notes.join(' · '), false, cur);
  sel = 0; busy = false; render(); save(); kick();
  if (G.over) setTimeout(showOver, 700);
}
function showOver() {
  $('oTitle').textContent = G.team ? t('teamWin', { n: G.winTeam + 1 }) : t('over');
  if (G.team) {
    const teams = [G.ranks.slice(0, 2), G.ranks.slice(2)];
    $('oList').innerHTML = teams.map((cs, k) => `<div class="rank">${cs.map(c => `<i class="dot" style="background:${COL[c]}"></i>`).join('')}${esc(T[L].place[k])} · ${esc(teamLabel(cs[0]))}: ${esc(cs.map(pname).join(' + '))}</div>`).join('');
    $('oNew').textContent = t('newGame'); $('mOver').classList.add('open'); return;
  }
  $('oList').innerHTML = G.ranks.map((c, k) => `<div class="rank"><i class="dot" style="background:${COL[c]}"></i>${esc(T[L].place[k])} · ${esc(pname(c))}</div>`).join('');
  $('oNew').textContent = t('newGame');
  $('mOver').classList.add('open');
}

/* ---------- setup ---------- */
function renderSetup() {
  document.documentElement.lang = L === 'en' ? 'en' : 'bn';
  $('ttl').firstChild.textContent = L === 'en' ? 'Deshi Ludu ' : 'দেশি লুডু ';
  $('tag').textContent = t('tag');
  $('lLang').textContent = t('lang'); $('lPlayers').textContent = t('players');
  $('lMode').textContent = t('lMode'); $('onNote').textContent = t('onNote'); $('bJoin').textContent = t('joinRoom');
  const online = setupPl.some(p => p.kind === 'online');
  $('bStart').textContent = online ? t('createRoom') : t('start'); $('bResume').textContent = t('resume');
  document.querySelectorAll('#modeSeg button').forEach(b => { b.textContent = t({ local: 'mLocal', cpu: 'mCpu', online: 'mOnline' }[b.dataset.m]); b.setAttribute('aria-pressed', b.dataset.m === mode); });
  $('bRules').textContent = t('rules'); $('bMenu').textContent = t('menu');
  document.querySelectorAll('.lTeam').forEach(x => x.textContent = t('teamUp'));
  document.querySelectorAll('.lTeamNote').forEach(x => x.textContent = t('teamNote'));
  $('tTeam1').checked = $('tTeam2').checked = teamPref;
  $('teamRow1').classList.toggle('dis', nPlayers !== 4);
  $('sTitle').textContent = t('sound'); $('sMusic').textContent = t('music'); $('sSfx').textContent = t('sfx'); $('sVoice').textContent = t('voice'); $('sNote').textContent = t('sNote'); $('sClose').textContent = t('close');
  document.querySelectorAll('#langSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === L));
  document.querySelectorAll('#numSeg button').forEach(b => { b.setAttribute('aria-pressed', +b.dataset.n === nPlayers); b.textContent = num(b.dataset.n); });
  const tm = teamPref && nPlayers === 4;
  $('prows').innerHTML = setupPl.map((p, k) => `<div class="prow${tm ? ' t' : ''}"><i class="dot" style="background:${COL[p.c]}"></i><input id="pn${k}" value="${esc(p.kind === 'online' ? t('onlinePh') : p.name)}"${p.kind === 'online' ? ' disabled' : ''} maxlength="14" aria-label="${esc(t('name'))} ${k + 1}"><select id="pc${k}" aria-label="colour">${T[L].colors.map((n, c) => `<option value="${c}"${c === p.c ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>${tm ? `<span class="tb t${E.teamOf(p.c) + 1}">${esc(teamLabel(p.c))}</span>` : ''}<div class="pk"><select id="pk${k}" aria-label="${esc(t('lMode'))} ${k + 1}">${['human', 'cpu', 'online'].map(x => `<option value="${x}"${x === p.kind ? ' selected' : ''}>${esc(t('k_' + x))}</option>`).join('')}</select></div></div>`).join('');
  setupPl.forEach((p, k) => {
    $('pn' + k).oninput = e => p.name = e.target.value;
    $('pc' + k).onchange = e => { p.c = +e.target.value; renderSetup(); };
    $('pk' + k).onchange = e => { p.kind = e.target.value; p.name = defName(p, k); mode = deriveMode(); renderSetup(); };
  });
  const saved = store.get('deshiLudu.v1');
  $('bResume').classList.toggle('hide', !(saved && saved.G && !saved.G.over));
  $('err').textContent = '';
  if (G) render();
}
const DEFNAME = /^(Player|খেলোয়াড়|খেলুইড়া|Computer|কম্পিউটার) \S+$/;
const defName = (p, k) => (!p.name || DEFNAME.test(p.name)) ? `${t(p.kind === 'cpu' ? 'cpuName' : 'name')} ${num(k + 1)}` : p.name;
const deriveMode = () => setupPl.some(p => p.kind === 'online') ? 'online' : setupPl.some(p => p.kind === 'cpu') ? 'cpu' : 'local';
const kindFor = (k) => k === 0 ? 'human' : { local: 'human', cpu: 'cpu', online: 'online' }[mode];
function setN(n) {
  nPlayers = n;
  setupPl = DEFAULT_COLS[n].map((c, k) => { const old = setupPl[k], p = { c, kind: old ? old.kind : kindFor(k), name: old ? old.name : '' }; p.name = defName(p, k); return p; });
  renderSetup();
}
function setMode(m) {
  mode = m;
  setupPl.forEach((p, k) => { p.kind = kindFor(k); p.name = defName(p, k); });
  renderSetup();
}
function startGame() {
  const cs = setupPl.map(p => p.c);
  if (new Set(cs).size !== cs.length) { $('err').textContent = t('dupe'); return; }
  if (!setupPl.some(p => p.kind === 'human')) { $('err').textContent = t('needHuman'); return; }
  if (setupPl.some(p => p.kind === 'online')) { hostOnline(); return; }
  G = E.newGame(setupPl.map((p, k) => ({ c: p.c, name: rowName(p, k) })), { team: teamPref && setupPl.length === 4 });
  KIND = { 0: 'human', 1: 'human', 2: 'human', 3: 'human' }; setupPl.forEach(p => KIND[p.c] = p.kind);
  enterGame();
}
const rowName = (p, k) => (p.name || '').trim() || `${t(p.kind === 'cpu' ? 'cpuName' : 'name')} ${num(k + 1)}`;
function enterGame() {
  $('setup').classList.add('hide'); $('lobby').classList.add('hide'); $('game').classList.remove('hide'); $('bMenu').classList.remove('hide');
  $('game').classList.toggle('online', !!net.role);
  MSG = null; CANCEL = null; busy = false; render(); save(); announceTurn(); kick();
}
function openRules() {
  $('rTitle').textContent = t('rules');
  $('rList').innerHTML = T[L].rulesList.concat(t('teamRule')).map(x => `<li>${esc(x)}</li>`).join('');
  $('rClose').textContent = t('close');
  $('mRules').classList.add('open');
}

/* ---------- computer player ---------- */
let cpuTimer;
function kick() {
  clearTimeout(cpuTimer);
  if (!G || G.over || net.role === 'guest' || $('game').classList.contains('hide')) return;
  if (KIND[E.cur(G)] !== 'cpu') return;
  cpuTimer = setTimeout(cpuStep, G.phase === 'roll' ? 850 : 650);
}
function cpuStep() {
  if (!G || G.over || net.role === 'guest' || KIND[E.cur(G)] !== 'cpu') return;
  if (busy || document.querySelector('#mOver.open')) { cpuTimer = setTimeout(cpuStep, 250); return; }
  if (G.phase === 'roll') { startRoll(rand6()); return; }
  const s = AI.plan(G)[0];
  if (!s) return;
  sel = s.dk; tapPiece(s.c, s.i, true);
}

/* ---------- online play: room code over PeerJS, the host runs the game ---------- */
const net = { role: null, peer: null, conn: null, guests: {}, rows: [], code: '', mySeat: null, seats: [], status: '', started: false, hb: null, hostLast: 0 };
const peerOpts = () => Object.assign({ debug: 0, config: { iceServers: ICE } }, window.DL_PEER_OPTS || {});
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const genCode = () => Array.from({ length: 5 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
const peerId = code => 'deshiludu-' + code;
const wireKinds = () => { const o = {}; for (let c = 0; c < 4; c++) o[c] = KIND[c] === 'cpu' ? 'cpu' : 'remote'; return o; };
const guestKinds = k => { const o = {}; for (let c = 0; c < 4; c++) o[c] = c === net.mySeat ? 'human' : (k[c] === 'cpu' ? 'cpu' : 'remote'); return o; };
function netSend(msg) { if (net.role === 'host') Object.values(net.guests).forEach(g => { try { g.conn.send(msg); } catch (e) {} }); }
// both sides ping every few seconds; silence for 20 s means the other phone is gone
function startHeartbeat() {
  clearInterval(net.hb);
  net.hb = setInterval(() => {
    const now = Date.now();
    if (net.role === 'host') {
      netSend({ t: 'ping' });
      Object.entries(net.guests).forEach(([c, g]) => { if (now - g.last > 20000) { try { g.conn.close(); } catch (e) {} guestGone(+c); } });
    } else if (net.role === 'guest' && net.conn) {
      try { net.conn.send({ t: 'ping' }); } catch (e) {}
      if (net.status === 'lobby' || net.started) { if (now - net.hostLast > 20000) netFail('hostLeft'); }
    }
  }, 2500);
}
function leaveNet() {
  const p = net.peer; clearInterval(net.hb);
  Object.assign(net, { role: null, peer: null, conn: null, guests: {}, rows: [], code: '', mySeat: null, seats: [], status: '', started: false });
  $('game').classList.remove('online');
  try { p && p.destroy(); } catch (e) {}
}
function netFail(key) {
  leaveNet(); clearTimeout(cpuTimer); G = null; busy = false;
  ['game', 'lobby'].forEach(id => $(id).classList.add('hide'));
  ['mJoin', 'mOver'].forEach(id => $(id).classList.remove('open'));
  $('setup').classList.remove('hide'); $('bMenu').classList.add('hide');
  renderSetup(); $('err').textContent = t(key);
}
function showLobby() { $('setup').classList.add('hide'); $('game').classList.add('hide'); $('lobby').classList.remove('hide'); $('bMenu').classList.remove('hide'); }
const lobbySeats = () => net.rows.map(r => ({ c: r.c, who: r.kind === 'human' ? 'host' : r.kind === 'cpu' ? 'cpu' : net.guests[r.c] ? 'guest' : 'open', name: r.kind === 'online' ? (net.guests[r.c] ? net.guests[r.c].name : '') : r.name }));
function pushLobby() { net.seats = lobbySeats(); netSend({ t: 'lobby', seats: net.seats }); renderLobby(); }
function renderLobby() {
  const host = net.role === 'host', seats = host ? lobbySeats() : net.seats;
  $('lbTitle').textContent = t('online');
  $('lbCodeBox').classList.toggle('hide', !net.code);
  $('lbCode').textContent = net.code; $('lbShare').textContent = t('shareCode'); $('lbCopy').textContent = t('copy');
  $('lbSeats').innerHTML = seats.map(s => {
    const st = s.who === 'cpu' ? t('k_cpu') : s.who === 'open' ? t('seatWait') : s.who === 'host' ? (host ? t('seatYou') : t('host')) : (!host && s.c === net.mySeat ? t('seatYou') : t('onlineTag'));
    return `<div class="seat${s.who === 'open' ? ' open' : ''}"><i class="dot" style="background:${COL[s.c]}"></i><span>${esc(s.who === 'open' ? '—' : s.name)}</span><small>${esc(st)}</small></div>`;
  }).join('');
  const open = seats.some(s => s.who === 'open');
  $('lbStatus').textContent = net.status === 'connecting' ? t('connecting') : host ? (open ? t('waitJoin') : '') : t('waitHost');
  $('lbStart').classList.toggle('hide', !host);
  $('lbStart').disabled = !host || net.status !== 'ready' || open;
  $('lbStart').textContent = t('start'); $('lbLeave').textContent = t('leave');
}

// ---- host
function hostOnline() {
  leaveNet();
  net.role = 'host'; net.status = 'connecting'; startHeartbeat();
  net.rows = setupPl.map((p, k) => ({ c: p.c, kind: p.kind, name: rowName(p, k) }));
  showLobby(); renderLobby();
  const attempt = n => {
    const code = genCode(), p = new Peer(peerId(code), peerOpts());
    net.peer = p;
    p.on('open', () => { net.code = code; net.status = 'ready'; renderLobby(); });
    p.on('connection', onGuestConn);
    p.on('disconnected', () => { try { p.reconnect(); } catch (e) {} });
    p.on('error', e => {
      if (net.peer !== p) return;
      if (e.type === 'unavailable-id' && n < 5) { try { p.destroy(); } catch (x) {} attempt(n + 1); }
      else if (!net.code) netFail('netErr');
    });
  };
  attempt(0);
}
const freeSeat = () => { const r = net.rows.find(r => r.kind === 'online' && !net.guests[r.c]); return r ? r.c : null; };
function onGuestConn(conn) {
  let seat = null;
  conn.on('data', msg => {
    if (!msg || typeof msg !== 'object') return;
    if (seat !== null && net.guests[seat]) net.guests[seat].last = Date.now();
    if (msg.t === 'hello' && seat === null) {
      const open = freeSeat();
      if (net.started || open === null) { try { conn.send({ t: 'full' }); } catch (e) {} setTimeout(() => { try { conn.close(); } catch (e) {} }, 400); return; }
      seat = open;
      net.guests[seat] = { conn, last: Date.now(), name: String(msg.name || '').trim().slice(0, 14) || `${t('name')} ${num(open + 1)}` };
      conn.send({ t: 'welcome', seat, code: net.code });
      pushLobby();
    } else if (seat !== null) onGuestMsg(seat, msg);
  });
  conn.on('close', () => { if (seat !== null && net.guests[seat] && net.guests[seat].conn === conn) guestGone(seat); });
}
function guestGone(seat) {
  delete net.guests[seat];
  if (!net.started) { pushLobby(); return; }
  KIND[seat] = 'cpu';
  netSend({ t: 'kinds', kinds: wireKinds(), left: seat });
  if (G && !G.over) { say(t('playerLeft', { n: pname(seat) }), true, E.cur(G)); render(); kick(); }
}
function hostStart() {
  if (net.rows.some(r => r.kind === 'online' && !net.guests[r.c])) return;
  G = E.newGame(net.rows.map(r => ({ c: r.c, name: r.kind === 'online' ? net.guests[r.c].name : r.name })), { team: teamPref && net.rows.length === 4 });
  KIND = { 0: 'human', 1: 'human', 2: 'human', 3: 'human' }; net.rows.forEach(r => KIND[r.c] = r.kind === 'online' ? 'remote' : r.kind);
  net.started = true;
  Object.entries(net.guests).forEach(([c, g]) => { try { g.conn.send({ t: 'start', g: G, kinds: wireKinds(), seat: +c }); } catch (e) {} });
  enterGame();
}
// a guest asks to roll or move; the host checks it is really their turn
function onGuestMsg(seat, msg) {
  if (!G || G.over || !net.started) return;
  if (busy) { setTimeout(() => onGuestMsg(seat, msg), 120); return; }
  if (E.cur(G) !== seat) return;
  if (msg.t === 'roll' && G.phase === 'roll') startRoll(rand6());
  else if (msg.t === 'move' && G.phase === 'move') {
    const m = E.legal(G, seat, G.dice).find(o => o.dk === msg.dk && o.c === msg.c && o.i === msg.i && o.k === msg.k);
    if (m) execMove(m);
  }
}

// ---- guest
function joinOnline(code, name) {
  leaveNet();
  net.role = 'guest'; net.status = 'connecting'; net.hostLast = Date.now(); startHeartbeat();
  showLobby(); renderLobby();
  let welcomed = false;
  const timer = setTimeout(() => { if (!welcomed && net.role === 'guest') netFail('netErr'); }, 15000);
  const p = new Peer(peerOpts()); net.peer = p;
  p.on('error', e => { clearTimeout(timer); if (net.peer === p) netFail(e.type === 'peer-unavailable' ? 'noRoom' : 'netErr'); });
  p.on('open', () => {
    const conn = p.connect(peerId(code), { reliable: true, serialization: 'json' }); net.conn = conn;
    conn.on('open', () => conn.send({ t: 'hello', name }));
    conn.on('data', msg => { net.hostLast = Date.now(); if (msg && msg.t === 'welcome') { welcomed = true; clearTimeout(timer); } onHostMsg(msg || {}); });
    conn.on('close', () => { clearTimeout(timer); if (net.role === 'guest' && net.peer === p) netFail('hostLeft'); });
  });
}
function onHostMsg(m) {
  if (m.t === 'welcome') { net.mySeat = m.seat; net.code = m.code; net.status = 'lobby'; renderLobby(); }
  else if (m.t === 'lobby') { net.seats = m.seats; renderLobby(); }
  else if (m.t === 'full') netFail('roomFull');
  else if (m.t === 'start') { net.started = true; G = m.g; KIND = guestKinds(m.kinds); enterGame(); }
  else if (m.t === 'roll' && G) playRoll(m.d, { g: m.g, ev: m.ev }, m.prev);
  else if (m.t === 'move' && G) playMove(m.m, { g: m.g, ev: m.ev }, m.cur, m.prevTurn, m.from);
  else if (m.t === 'kinds' && G) { KIND = guestKinds(m.kinds); if (m.left != null && !G.over) say(t('playerLeft', { n: pname(m.left) }), true, E.cur(G)); render(); }
}

/* ---------- wire up ---------- */
drawBoard();
const saved = store.get('deshiLudu.v1');
if (saved && saved.L) L = saved.L;
setN(4);
$('langSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; L = b.dataset.l; setupPl.forEach((p, k) => { if (DEFNAME.test(p.name)) p.name = defName({ kind: p.kind, name: '' }, k); }); renderSetup(); save(); };
$('modeSeg').onclick = e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); };
$('numSeg').onclick = e => { const b = e.target.closest('button'); if (b) setN(+b.dataset.n); };
$('bStart').onclick = startGame;
$('bResume').onclick = () => { const s = store.get('deshiLudu.v1'); if (s && s.G) { G = s.G; KIND = Object.assign({ 0: 'human', 1: 'human', 2: 'human', 3: 'human' }, s.kinds || {}); enterGame(); } };
$('bMenu').onclick = () => {
  clearTimeout(cpuTimer);
  if (net.role) { leaveNet(); G = null; busy = false; }
  $('game').classList.add('hide'); $('lobby').classList.add('hide'); $('setup').classList.remove('hide'); $('bMenu').classList.add('hide'); renderSetup();
};
$('bRules').onclick = openRules;
$('bJoin').onclick = () => { $('jTitle').textContent = t('jTitle'); $('jName').placeholder = t('yourName'); $('jCode').placeholder = t('codePh'); $('jGo').textContent = t('join'); $('jClose').textContent = t('close'); $('jErr').textContent = ''; if (!$('jName').value) $('jName').value = store.get('deshiLudu.name') || ''; $('mJoin').classList.add('open'); };
$('jClose').onclick = () => $('mJoin').classList.remove('open');
$('jGo').onclick = () => {
  const code = $('jCode').value.trim().toUpperCase().replace(/[^A-Z0-9]/g, ''), name = $('jName').value.trim() || `${t('name')} 2`;
  if (code.length !== 5) { $('jErr').textContent = t('needCode'); return; }
  store.set('deshiLudu.name', name); $('mJoin').classList.remove('open'); joinOnline(code, name);
};
$('lbStart').onclick = hostStart;
$('lbLeave').onclick = () => $('bMenu').click();
$('lbCopy').onclick = () => { try { navigator.clipboard.writeText(net.code); $('lbCopy').textContent = t('copied'); setTimeout(() => { $('lbCopy').textContent = t('copy'); }, 1500); } catch (e) {} };
$('rClose').onclick = () => $('mRules').classList.remove('open');
$('mRules').onclick = e => { if (e.target.id === 'mRules') $('mRules').classList.remove('open'); };
$('oNew').onclick = () => { $('mOver').classList.remove('open'); G = null; store.set('deshiLudu.v1', { L }); $('bMenu').click(); };
$('game').addEventListener('click', e => {
  if (e.target.closest('.rollb')) { doRoll(); return; }
  const b = e.target.closest('.die[data-k]');
  if (b && G && G.phase === 'move' && !busy && localTurn()) { sel = +b.dataset.k; renderPads(); }
});
$('board').addEventListener('click', tapBoard);
const closeModals = () => { let any = false; document.querySelectorAll('.modal.open').forEach(m => { if (m.id !== 'mOver') { m.classList.remove('open'); any = true; } }); return any; };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });
// audio needs a first tap to start (iPhone Safari unlocks sound only inside a touch or click)
['pointerdown', 'touchend', 'click'].forEach(ev => document.addEventListener(ev, () => AU.init(), { capture: true }));
// installable web app (iPhone "Add to Home Screen"): work offline after the first visit
try {
  const native = window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform();
  if (!native && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
} catch (e) {}
document.addEventListener('click', e => { if (e.target.closest('button:not(.rollb)')) AU.sfx('click'); }, { capture: true });
[['tMusic', 'music'], ['tSfx', 'sfx'], ['tVoice', 'voice']].forEach(([id, k]) => { $(id).checked = AU.get(k); $(id).onchange = e => AU.set(k, e.target.checked); });
['tTeam1', 'tTeam2'].forEach(id => $(id).onchange = e => { teamPref = e.target.checked; store.set('deshiLudu.team', teamPref); renderSetup(); });
$('bSound').onclick = () => $('mSound').classList.add('open');
$('sClose').onclick = () => $('mSound').classList.remove('open');
$('mSound').onclick = e => { if (e.target.id === 'mSound') $('mSound').classList.remove('open'); };
if (window.DL_TEST) window.DL = { E, AI, get G() { return G; }, get KIND() { return KIND; }, get net() { return net; }, localTurn, tapPiece, setG(g) { G = g; sel = 0; render(); } };
// Android back button: close pop-up, then back to menu, then exit
try {
  const App = window.capacitorApp && capacitorApp.App;
  if (App) App.addListener('backButton', () => {
    if (closeModals()) return;
    if (!$('game').classList.contains('hide') || !$('lobby').classList.contains('hide')) { $('bMenu').click(); return; }
    App.exitApp();
  });
} catch (e) {}
}
