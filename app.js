const SUPABASE_URL = "https://pjotkgddtngxkkzxjtmy.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_ZKHqO_kC96l5PT8O80sg3w_g7oR_qxB";
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Each phrase tuple: [phrase, pronunciation, meaning]
const LANGS = {
Polish:{flag:"🇵🇱",phrases:[["Cześć","cheshch","Hi / Bye"],["Dzień dobry","jen DOB-ry","Good morning"],["Dziękuję","jen-KOO-yeh","Thank you"],["Proszę","PRO-sheh","Please"],["Jak się masz?","yak sheh mash","How are you"],["Dobrze","DOB-zheh","Good"],["Do zobaczenia","do zo-ba-CHEN-ya","See you later"],["Przepraszam","psheh-PRASH-am","Excuse me"],["Mama","MA-ma","Mom"],["Tata","TA-ta","Dad"],["Babcia","BAB-cha","Grandma"],["Dom","dom","House"],["Kocham cię","KO-kham chyeh","I love you"],["Pierogi","pye-RO-gee","Dumplings"],["Chleb","khleb","Bread"],["Woda","VO-da","Water"],["Kawa","KA-va","Coffee"],["Smacznego","smach-NE-go","Enjoy your meal"],["Dzisiaj","JEE-shy","Today"],["Jutro","YOO-tro","Tomorrow"],["Praca","PRA-tsa","Work"],["Szkoła","SHKO-wa","School"],["Sklep","sklep","Store"],["Idę do domu","EE-deh do DO-moo","I am going home"],["Jestem szczęśliwy","YES-tem shchen-SHLEE-vy","I am happy"],["Zmęczony","zmen-CHO-ny","Tired"],["Tęsknię za tobą","TENS-knyeh za TO-bom","I miss you"],["Powodzenia","po-vo-DZEN-ya","Good luck"],["Sto lat","sto lat","Happy birthday"],["Na zdrowie","na ZDRO-vyeh","Cheers"],["Gdzie jest łazienka?","gjeh yest wa-JEN-ka","Where is the bathroom"],["Ile to kosztuje?","EE-leh to kosh-TOO-yeh","How much does it cost"],["Nie rozumiem","nye ro-ZOO-myem","I do not understand"],["Czy możesz mi pomóc?","chy MO-zhesh mee PO-moots","Can you help me"],["Bardzo mi miło","BAR-dzo mee MEE-wo","Nice to meet you"],["Do jutra","do YOO-tra","See you tomorrow"]]},
Spanish:{flag:"🇪🇸",phrases:[["Hola","OH-la","Hello"],["Gracias","GRA-syas","Thank you"],["Por favor","por fa-VOR","Please"],["¿Cómo estás?","KOH-mo es-TAHS","How are you"],["Bien","byen","Good"],["Hasta luego","AHS-ta LWE-go","See you later"],["Perdón","per-DON","Excuse me"],["Madre","MA-dre","Mother"],["Padre","PA-dre","Father"],["Casa","KA-sa","House"],["Te quiero","te KYE-ro","I love you"],["Agua","A-gwa","Water"],["Café","ka-FE","Coffee"],["Pan","pan","Bread"],["¡Buen provecho!","bwen pro-VE-cho","Enjoy your meal"],["Hoy","oy","Today"],["Mañana","ma-NYA-na","Tomorrow"],["Trabajo","tra-BA-ho","Work"],["Tienda","TYEN-da","Store"],["Voy a casa","voy a KA-sa","I am going home"],["Feliz","fe-LEES","Happy"],["Cansado","kan-SA-do","Tired"],["Te extraño","te ex-TRA-nyo","I miss you"],["¡Buena suerte!","BWE-na SWER-te","Good luck"],["¡Salud!","sa-LOOD","Cheers"],["¿Dónde está el baño?","DON-de es-TA el BA-nyo","Where is the bathroom"],["¿Cuánto cuesta?","KWAN-to KWES-ta","How much does it cost"],["No entiendo","no en-TYEN-do","I do not understand"],["¿Puedes ayudarme?","PWE-des a-yoo-DAR-me","Can you help me"],["Mucho gusto","MOO-cho GOOS-to","Nice to meet you"]]},
French:{flag:"🇫🇷",phrases:[["Bonjour","bon-ZHOOR","Hello"],["Merci","mer-SEE","Thank you"],["S'il vous plaît","seel voo PLEH","Please"],["Comment ça va?","ko-mon sa VA","How are you"],["Bien","byen","Good"],["Au revoir","oh re-VWAR","Goodbye"],["Pardon","par-DON","Excuse me"],["Maman","ma-MON","Mom"],["Papa","pa-PA","Dad"],["Maison","meh-ZON","House"],["Je t'aime","zhe TEM","I love you"],["Eau","oh","Water"],["Café","ka-FE","Coffee"],["Pain","pan","Bread"],["Bon appétit","bon a-pe-TEE","Enjoy your meal"],["Aujourd'hui","oh-zhoor-DWEE","Today"],["Demain","de-MAN","Tomorrow"],["Travail","tra-VY","Work"],["Magasin","ma-ga-ZAN","Store"],["Je rentre à la maison","zhe RON-tr a la meh-ZON","I am going home"],["Heureux","uh-RUH","Happy"],["Fatigué","fa-tee-GE","Tired"],["Tu me manques","too me MONK","I miss you"],["Bonne chance","bon SHONS","Good luck"],["Santé","son-TE","Cheers"],["Où sont les toilettes?","oo son lay twa-LET","Where is the bathroom"],["Combien ça coûte?","kom-BYEHN sa KOOT","How much does it cost"],["Je ne comprends pas","zhe ne kom-PRON pa","I do not understand"],["Pouvez-vous m'aider?","poo-VAY voo meh-DAY","Can you help me"],["Enchanté","on-shon-TAY","Nice to meet you"]]},
German:{flag:"🇩🇪",phrases:[["Hallo","HA-lo","Hello"],["Danke","DAN-ke","Thank you"],["Bitte","BIT-te","Please"],["Wie geht's?","vee gates","How are you"],["Gut","goot","Good"],["Auf Wiedersehen","owf VEE-der-zay-en","Goodbye"],["Entschuldigung","ent-SHOOL-dee-goong","Excuse me"],["Mutter","MOO-ter","Mother"],["Vater","FA-ter","Father"],["Haus","hows","House"],["Ich liebe dich","ikh LEE-be dikh","I love you"],["Wasser","VA-ser","Water"],["Kaffee","KA-fe","Coffee"],["Brot","broht","Bread"],["Guten Appetit","GOO-ten a-pe-TEET","Enjoy your meal"],["Heute","HOY-te","Today"],["Morgen","MOR-gen","Tomorrow"],["Arbeit","AR-bite","Work"],["Geschäft","ge-SHEFT","Store"],["Ich gehe nach Hause","ikh GAY-e nakh HOW-ze","I am going home"],["Glücklich","GLUEK-likh","Happy"],["Müde","MUE-de","Tired"],["Ich vermisse dich","ikh fer-MIS-se dikh","I miss you"],["Viel Glück","feel gluek","Good luck"],["Prost","prohst","Cheers"],["Wo ist die Toilette?","vo ist dee twa-LET-te","Where is the bathroom"],["Wie viel kostet das?","vee feel KOS-tet das","How much does it cost"],["Ich verstehe nicht","ikh fer-SHTAY-e nikht","I do not understand"],["Kannst du mir helfen?","kanst doo meer HEL-fen","Can you help me"],["Freut mich","froyt mikh","Nice to meet you"]]},
Italian:{flag:"🇮🇹",phrases:[["Ciao","chow","Hi / Bye"],["Grazie","GRA-tsye","Thank you"],["Per favore","per fa-VO-re","Please"],["Come stai?","KO-me STY","How are you"],["Bene","BE-ne","Good"],["Arrivederci","a-ree-ve-DER-chee","Goodbye"],["Scusi","SKOO-zee","Excuse me"],["Mamma","MA-ma","Mom"],["Papà","pa-PA","Dad"],["Casa","KA-za","House"],["Ti amo","tee A-mo","I love you"],["Acqua","AK-kwa","Water"],["Caffè","kaf-FE","Coffee"],["Pane","PA-ne","Bread"],["Buon appetito","bwon ap-pe-TEE-to","Enjoy your meal"],["Oggi","O-jee","Today"],["Domani","do-MA-nee","Tomorrow"],["Lavoro","la-VO-ro","Work"],["Negozio","ne-GO-tsyo","Store"],["Vado a casa","VA-do a KA-za","I am going home"],["Felice","fe-LEE-che","Happy"],["Stanco","STAN-ko","Tired"],["Mi manchi","mee MAN-kee","I miss you"],["Buona fortuna","BWO-na for-TOO-na","Good luck"],["Salute","sa-LOO-te","Cheers"],["Dov'è il bagno?","do-VE eel BA-nyo","Where is the bathroom"],["Quanto costa?","KWAN-to KOS-ta","How much does it cost"],["Non capisco","non ka-PEE-sko","I do not understand"],["Puoi aiutarmi?","pwoy a-yoo-TAR-mee","Can you help me"],["Piacere","pya-CHE-re","Nice to meet you"]]},
Portuguese:{flag:"🇵🇹",phrases:[["Olá","oh-LA","Hello"],["Obrigado","oh-bree-GA-doo","Thank you"],["Por favor","por fa-VOR","Please"],["Como você está?","KOH-moo vo-SE es-TA","How are you"],["Bem","bayn","Good"],["Até logo","a-TE LO-go","See you later"],["Desculpe","des-KOOL-pe","Excuse me"],["Mãe","my","Mother"],["Pai","py","Father"],["Casa","KA-za","House"],["Eu te amo","eh-oo te A-moo","I love you"],["Água","A-gwa","Water"],["Café","ka-FE","Coffee"],["Pão","pow","Bread"],["Bom apetite","bom a-pe-TEE-te","Enjoy your meal"],["Hoje","OH-zhe","Today"],["Amanhã","a-ma-NYA","Tomorrow"],["Trabalho","tra-BA-lyoo","Work"],["Loja","LO-zha","Store"],["Vou para casa","voh PA-ra KA-za","I am going home"],["Feliz","fe-LEES","Happy"],["Cansado","kan-SA-doo","Tired"],["Sinto sua falta","SEEN-too SOO-a FAL-ta","I miss you"],["Boa sorte","BO-a SOR-te","Good luck"],["Saúde","sa-OO-de","Cheers"],["Onde fica o banheiro?","ON-de FEE-ka oo ba-NYE-ro","Where is the bathroom"],["Quanto custa?","KWAN-too KOOS-ta","How much does it cost"],["Não entendo","now en-TEN-doo","I do not understand"],["Você pode me ajudar?","vo-SE PO-de me a-zhoo-DAR","Can you help me"],["Prazer em conhecê-lo","pra-ZER ayn ko-nye-SE-loo","Nice to meet you"]]},
Dutch:{flag:"🇳🇱",phrases:[["Hallo","HA-lo","Hello"],["Dank je","dank ye","Thank you"],["Alsjeblieft","als-ye-BLEEFT","Please"],["Hoe gaat het?","hoo gaat het","How are you"],["Goed","khoot","Good"],["Tot ziens","tot zeens","Goodbye"],["Pardon","par-DON","Excuse me"],["Moeder","MOO-der","Mother"],["Vader","VA-der","Father"],["Huis","hows","House"],["Ik hou van je","ik how van ye","I love you"],["Water","VA-ter","Water"],["Koffie","KOF-fee","Coffee"],["Brood","broht","Bread"],["Eet smakelijk","ayt SMA-ke-lik","Enjoy your meal"],["Vandaag","van-DAAKH","Today"],["Morgen","MOR-khen","Tomorrow"],["Werk","verk","Work"],["Winkel","VIN-kel","Store"],["Ik ga naar huis","ik kha naar hows","I am going home"],["Gelukkig","khe-LUK-kikh","Happy"],["Moe","moo","Tired"],["Ik mis je","ik mis ye","I miss you"],["Veel geluk","fayl khe-LUK","Good luck"],["Proost","prohst","Cheers"],["Waar is de wc?","vaar is de vay-SAY","Where is the bathroom"],["Hoeveel kost het?","hoo-FAYL kost het","How much does it cost"],["Ik begrijp het niet","ik be-KHRYP het neet","I do not understand"],["Kun je me helpen?","kun ye me HEL-pen","Can you help me"],["Aangenaam","AAN-khe-naam","Nice to meet you"]]},
Swedish:{flag:"🇸🇪",phrases:[["Hej","hay","Hello"],["Tack","tak","Thank you"],["Snälla","SNEL-la","Please"],["Hur mår du?","hoor mor doo","How are you"],["Bra","bra","Good"],["Hej då","hay doh","Goodbye"],["Ursäkta","oor-SEKT-a","Excuse me"],["Mamma","MA-ma","Mom"],["Pappa","PA-pa","Dad"],["Hus","hoos","House"],["Jag älskar dig","yag EL-skar day","I love you"],["Vatten","VA-ten","Water"],["Kaffe","KAF-fe","Coffee"],["Bröd","brud","Bread"],["Smaklig måltid","SMAK-lig MOL-teed","Enjoy your meal"],["Idag","ee-DA","Today"],["Imorgon","ee-MOR-gon","Tomorrow"],["Arbete","AR-be-te","Work"],["Butik","boo-TEEK","Store"],["Jag går hem","yag gor hem","I am going home"],["Glad","glad","Happy"],["Trött","trut","Tired"],["Jag saknar dig","yag SAK-nar day","I miss you"],["Lycka till","LEE-ka til","Good luck"],["Skål","skol","Cheers"],["Var är toaletten?","var ar toa-LET-ten","Where is the bathroom"],["Hur mycket kostar det?","hoor MEE-ket KOS-tar de","How much does it cost"],["Jag förstår inte","yag fur-STOR IN-te","I do not understand"],["Kan du hjälpa mig?","kan doo YEL-pa may","Can you help me"],["Trevligt att träffas","TREV-ligt at TREF-fas","Nice to meet you"]]},
Japanese:{flag:"🇯🇵",phrases:[["こんにちは","kon-nee-chee-WA","Hello"],["ありがとう","a-ree-GA-toh","Thank you"],["お願いします","o-ne-GY shee-MAS","Please"],["元気ですか","GEN-kee des-KA","How are you"],["元気です","GEN-kee des","I am good"],["さようなら","sa-YOH-na-ra","Goodbye"],["すみません","soo-mee-ma-SEN","Excuse me"],["母","HA-ha","Mother"],["父","CHEE-chee","Father"],["家","EE-e","House"],["愛してる","Y shee-TE-roo","I love you"],["水","MEE-zoo","Water"],["コーヒー","KOH-hee","Coffee"],["パン","pan","Bread"],["いただきます","ee-ta-da-kee-MAS","Enjoy your meal"],["今日","KYOH","Today"],["明日","a-SHEE-ta","Tomorrow"],["仕事","SHEE-go-to","Work"],["店","MEE-se","Store"],["家に帰ります","EE-e nee ka-e-ree-MAS","I am going home"],["嬉しい","oo-RE-shee","Happy"],["疲れた","tsoo-KA-re-ta","Tired"],["会いたい","Y-ty","I miss you"],["頑張って","gan-BAT-te","Good luck"],["乾杯","kan-PY","Cheers"],["トイレはどこですか","TOY-re wa DO-ko des-KA","Where is the bathroom"],["いくらですか","EE-koo-ra des-KA","How much does it cost"],["わかりません","wa-ka-ree-ma-SEN","I do not understand"],["助けてください","tas-ke-te koo-da-SY","Can you help me"],["はじめまして","ha-jee-me-MASH-te","Nice to meet you"]]},
Korean:{flag:"🇰🇷",phrases:[["안녕하세요","an-nyeong-ha-SE-yo","Hello"],["감사합니다","gam-SA-ham-nee-da","Thank you"],["주세요","joo-SE-yo","Please"],["어떻게 지내세요","eo-tteo-ke jee-NAE-se-yo","How are you"],["좋아요","JO-a-yo","Good"],["안녕히 가세요","an-nyeong-hee GA-se-yo","Goodbye"],["실례합니다","shil-lye-ham-nee-da","Excuse me"],["어머니","eo-MEO-nee","Mother"],["아버지","a-BEO-jee","Father"],["집","jeep","House"],["사랑해요","sa-RANG-hae-yo","I love you"],["물","mool","Water"],["커피","KEO-pee","Coffee"],["빵","ppang","Bread"],["맛있게 드세요","ma-SHEET-ge deu-SE-yo","Enjoy your meal"],["오늘","O-neul","Today"],["내일","NAE-eel","Tomorrow"],["일","eel","Work"],["가게","GA-ge","Store"],["집에 가요","JEE-be GA-yo","I am going home"],["행복해요","haeng-BOK-hae-yo","Happy"],["피곤해요","pee-GON-hae-yo","Tired"],["보고 싶어요","BO-go shee-PEO-yo","I miss you"],["행운을 빌어요","haeng-OO-neul BEE-reo-yo","Good luck"],["건배","geon-BAE","Cheers"],["화장실이 어디예요","hwa-jang-SHEE-ree eo-DEE-ye-yo","Where is the bathroom"],["얼마예요","eol-MA-ye-yo","How much does it cost"],["이해가 안 돼요","ee-HAE-ga an DWAE-yo","I do not understand"],["도와주세요","do-wa-joo-SE-yo","Can you help me"],["만나서 반가워요","man-NA-seo ban-GA-wo-yo","Nice to meet you"]]},
Mandarin:{flag:"🇨🇳",phrases:[["你好","nee HOW","Hello"],["谢谢","SHYEH-shyeh","Thank you"],["请","ching","Please"],["你好吗","nee HOW ma","How are you"],["很好","hen HOW","Very good"],["再见","dzai-JYEN","Goodbye"],["对不起","dway-boo-CHEE","Excuse me"],["妈妈","MA-ma","Mom"],["爸爸","BA-ba","Dad"],["家","jya","House"],["我爱你","wo Y nee","I love you"],["水","shway","Water"],["咖啡","ka-FAY","Coffee"],["面包","myen-BOW","Bread"],["慢慢吃","man-man CHUR","Enjoy your meal"],["今天","jeen-TYEN","Today"],["明天","ming-TYEN","Tomorrow"],["工作","gong-DZWO","Work"],["商店","shang-DYEN","Store"],["我回家","wo hway-JYA","I am going home"],["开心","ky-SHEEN","Happy"],["累","lay","Tired"],["我想你","wo SHYANG nee","I miss you"],["祝你好运","joo nee how-YOON","Good luck"],["干杯","gan-BAY","Cheers"],["洗手间在哪里","shee-show-JYEN dzai NA-lee","Where is the bathroom"],["多少钱","dwo-SHOW chyen","How much does it cost"],["我不懂","wo boo DONG","I do not understand"],["你能帮我吗","nee neng bang wo ma","Can you help me"],["很高兴认识你","hen gow-SHEENG ren-shee nee","Nice to meet you"]]},
Arabic:{flag:"🇸🇦",phrases:[["مرحبا","mar-HA-ba","Hello"],["شكرا","SHUK-ran","Thank you"],["من فضلك","min FAD-lak","Please"],["كيف حالك","kay-fa HA-lak","How are you"],["بخير","bee-KHAYR","Good"],["إلى اللقاء","EE-la al-lee-QA","Goodbye"],["عفوا","AF-wan","Excuse me"],["أمي","UM-mee","Mother"],["أبي","A-bee","Father"],["بيت","bayt","House"],["أحبك","oo-HIB-bak","I love you"],["ماء","ma","Water"],["قهوة","QAH-wa","Coffee"],["خبز","khubz","Bread"],["بالهناء","bil-ha-NA","Enjoy your meal"],["اليوم","al-YAWM","Today"],["غدا","GHA-dan","Tomorrow"],["عمل","A-mal","Work"],["متجر","MAT-jar","Store"],["أنا ذاهب إلى البيت","A-na DHA-hib EE-la al-BAYT","I am going home"],["سعيد","sa-EED","Happy"],["متعب","MUT-ab","Tired"],["أفتقدك","af-TA-qid-ak","I miss you"],["حظا سعيدا","HAZ-zan sa-EE-dan","Good luck"],["في صحتك","fee SAH-tak","Cheers"],["أين الحمام","AY-na al-ham-MAM","Where is the bathroom"],["كم السعر","kam as-SI-ar","How much does it cost"],["لا أفهم","la AF-ham","I do not understand"],["هل يمكنك مساعدتي","hal YUM-kin-ak moo-SA-a-da-tee","Can you help me"],["تشرفت بمعرفتك","ta-SHAR-raft bee-MA-ree-fa-tak","Nice to meet you"]]}
};

const LEVEL_THEMES = ["Greetings","Family & Home","Food & Drink","Everyday Life","Feelings","Out & About","Questions","Sentences","Conversation","Hard Mode I","Hard Mode II","Boss Level",
"Morning Routine","At the Market","Travel Basics","Weather Talk","School Days","Work Life","Health & Body","Numbers & Time","Colors & Clothes","Animals","Nature","Music & Movies","Sports","Technology","Celebrations","Directions","Shopping Pro","Restaurant Pro","Family Stories","Childhood","Dreams & Plans","Opinions","Debate Club","Storytelling","Jokes & Slang","Proverbs","Speed Talk","Master I","Master II","Grand Boss"];
const LEVEL_ICONS = ["👋","🏠","🍽️","🌅","💛","🛍️","❓","💬","🗣️","🔥","⚡","👑","☀️","🧺","✈️","🌦️","🎒","💼","🩺","🔢","🎨","🐶","🌲","🎵","⚽","💻","🎉","🧭","🛒","🍴","👨‍👩‍👧","🧸","🌙","💭","🗣️","📚","😂","📜","🏎️","🏆","💎","👑"];

let me=null, profile=null, myProgress={}, partnerProgress=[], partnerName=null, partnerProfile=null;
let curLang="Polish", LEVELS=[];
let curLevel=0, part=1, curQ=0, score=0, questions=[], levelPhrases=[];
let readerPages=[], readerIdx=0, readerFrom='stories', readerLabel='Page';
let chQs=[], chIdx=0, chScore=0, chTime=0, chTimerId=null, chDiff="easy";
let xp=0, streak=0;
let activitySet=new Set(), partnerActivitySet=new Set(), chatPollId=null;
const $=id=>document.getElementById(id);
function msg(t){ $('authMsg').textContent=t; }
function makeCode(){ return Math.random().toString(36).slice(2,8).toUpperCase(); }
function shuffle(a){ return a.sort(()=>Math.random()-.5); }
function formValues(){ return { name:$('name').value.trim(), email:$('email').value.trim().toLowerCase(), pass:$('pass').value }; }
function todayKey(d){ d=d||new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function esc(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function setTheme(theme){
  document.body.classList.toggle('light', theme==='light');
  localStorage.setItem('loomingoTheme', theme);
  $('themeLightBtn').classList.toggle('activeTheme', theme==='light');
  $('themeDarkBtn').classList.toggle('activeTheme', theme==='dark');
}
function toggleUserMenu(e){
  e.stopPropagation();
  $('userMenu').classList.toggle('hidden');
}
document.addEventListener('click', e=>{
  if(!e.target.closest('.userMenuWrap')) $('userMenu').classList.add('hidden');
});
function showPage(page){
  ['home','shop','partner','streaks','stories','books','reader','challenges','prizes','badges','settings'].forEach(p=>{
    $('page-'+p).classList.toggle('hidden', p!==page);
  });
  $('userMenu').classList.add('hidden');
  if(page==='settings') renderSettings();
  if(page==='shop') renderShop();
  if(page==='challenges'){ renderHabits(); renderChallengeModes(); }
  if(page==='partner'){ renderPartner(); loadMessages(); clearInterval(chatPollId); chatPollId=setInterval(loadMessages,4000); }
  else clearInterval(chatPollId);
  if(page==='streaks') renderStreaks();
  if(page==='prizes'){ buildWheel(); loadUserPrizes(); }
  window.scrollTo({top:0,behavior:'smooth'});
}
setTheme(localStorage.getItem('loomingoTheme') || 'dark');

function confettiBurst(n){
  const box=$('confetti'); const colors=['#38bdf8','#22c55e','#fbbf24','#f472b6','#a78bfa'];
  for(let i=0;i<(n||40);i++){
    const d=document.createElement('div'); d.className='confetto';
    d.style.left=Math.random()*100+'vw';
    d.style.background=colors[i%colors.length];
    d.style.animationDuration=(1.4+Math.random()*1.4)+'s';
    d.style.animationDelay=(Math.random()*0.25)+'s';
    box.appendChild(d);
    setTimeout(()=>d.remove(),3200);
  }
}
function cheer(correct){
  if(correct){
    streak++; xp+=10+(streak>=3?5:0);
    $('lessonMascot').src = streak>=3 ? 'logo-party.png' : 'badge-star.png';
    $('streakLabel').textContent = streak>=2 ? '🔥 '+streak+' in a row!' : '';
    if(streak>=3) confettiBurst(35);
  } else {
    streak=0; $('lessonMascot').src='logo-waving.png'; $('streakLabel').textContent='';
  }
  $('xpCount').textContent=xp;
}

// ---------- Hearts, XP, gems, shop, habits ----------
const STRIPE_LINKS = {
  gems100:'#', gems550:'#', gems1200:'#', unlimited:'#', freeze:'#', shield:'#'
};
function unlimitedHearts(){ return profile && profile.unlimited_hearts_until && new Date(profile.unlimited_hearts_until) > new Date(); }
function renderWallet(){
  if(!profile) return;
  $('heartsDisplay').textContent = unlimitedHearts() ? '💖 Unlimited hearts'
    : '❤️'.repeat(profile.hearts??5) + '🖤'.repeat(5-(profile.hearts??5));
  $('xpTotal').textContent = profile.xp_total||0;
  $('gemCount').textContent = profile.gems||0;
  $('shopGems').textContent = profile.gems||0;
  $('shopHearts').textContent = unlimitedHearts() ? '∞' : (profile.hearts??5);
  $('shopShields').textContent = profile.redo_shields||0;
  $('shopFreezes').textContent = profile.streak_freezes||0;
}
async function saveWallet(){
  await sb.from('profiles').update({
    hearts:profile.hearts, xp_total:profile.xp_total, gems:profile.gems,
    redo_shields:profile.redo_shields, streak_freezes:profile.streak_freezes,
    unlimited_hearts_until:profile.unlimited_hearts_until, shop_unlocks:profile.shop_unlocks
  }).eq('id',me.id);
  renderWallet();
}
const GEM_ITEMS=[
  {id:'refill', icon:'❤️', name:'Refill all 5 hearts', cost:50},
  {id:'freeze', icon:'🧊', name:'Streak freeze (save a missed day)', cost:100},
  {id:'shield', icon:'🛡️', name:'Redo shield ×3 (fail free, no heart/XP loss)', cost:150},
  {id:'spin', icon:'🎡', name:'Bonus prize-wheel prize', cost:80},
  {id:'golden', icon:'🏅', name:'Golden Loomingo badge (unlock)', cost:300},
  {id:'unlimitedDay', icon:'💖', name:'Unlimited hearts for 24 hours', cost:200}
];
const MONEY_ITEMS=[
  {id:'gems100', icon:'💎', name:'100 gems', price:'$1.99'},
  {id:'gems550', icon:'💎', name:'550 gems (best value)', price:'$7.99'},
  {id:'gems1200', icon:'💎', name:'1,200 gems', price:'$14.99'},
  {id:'unlimited', icon:'💖', name:'Unlimited hearts — 1 month', price:'$4.99'},
  {id:'freeze', icon:'🧊', name:'3 streak freezes', price:'$2.99'},
  {id:'shield', icon:'🛡️', name:'Redo shield ×3', price:'$2.99'}
];
function renderShop(){
  const card=(i,btn)=>'<div class="shopCard"><div class="shopIcon">'+i.icon+'</div>'
    +'<strong>'+i.name+'</strong>'+btn+'</div>';
  $('gemShop').innerHTML='<div class="shopGrid">'+GEM_ITEMS.map(i=>
    card(i,'<button class="gemBuy" onclick="buyWithGems(\''+i.id+'\')">💎 '+i.cost+'</button>')).join('')+'</div>';
  $('moneyShop').innerHTML='<div class="shopGrid">'+MONEY_ITEMS.map(i=>
    card(i,'<button class="moneyBuy" onclick="buyWithMoney(\''+i.id+'\')">'+i.price+' CAD</button>')).join('')+'</div>';
  renderWallet();
}
async function buyWithGems(id){
  const item=GEM_ITEMS.find(i=>i.id===id);
  if((profile.gems||0) < item.cost) return $('shopMsg').textContent='💎 Not enough gems — finish levels to earn more (20 per level)!';
  profile.gems-=item.cost;
  if(id==='refill') profile.hearts=5;
  if(id==='freeze') profile.streak_freezes=(profile.streak_freezes||0)+1;
  if(id==='shield') profile.redo_shields=(profile.redo_shields||0)+3;
  if(id==='unlimitedDay') profile.unlimited_hearts_until=new Date(Date.now()+864e5).toISOString();
  if(id==='golden') profile.shop_unlocks=((profile.shop_unlocks||'')+' golden').trim();
  if(id==='spin'){
    const prize=PRIZE_IDEAS[Math.floor(Math.random()*PRIZE_IDEAS.length)];
    await sb.from('user_prizes').insert({ user_id:me.id, title:prize });
    $('popupPrize').textContent=prize; $('prizePopup').classList.remove('hidden');
  }
  await saveWallet(); confettiBurst(70);
  $('shopMsg').textContent='✅ '+item.name+' — enjoy!';
}
function buyWithMoney(id){
  const link=STRIPE_LINKS[id];
  if(!link || link==='#') return $('shopMsg').textContent='💳 Payments not connected yet — add your Stripe payment link in app.js (STRIPE_LINKS) to turn this on.';
  window.open(link,'_blank');
}
const HABITS=[
  {id:'lesson',label:'📚 Finish a lesson'},{id:'story',label:'📖 Read a story or book'},
  {id:'challenge',label:'⚔️ Play a challenge'},{id:'partner',label:'💌 Message your partner'},
  {id:'prize',label:'🎁 Spin the wheel or add a prize'},{id:'goal',label:'⏱️ Hit my daily minute goal'}
];
let todayHabits=new Set();
async function renderHabits(){
  const { data } = await sb.from('habits').select('habit').eq('user_id',me.id).eq('day',todayKey());
  todayHabits=new Set((data||[]).map(r=>r.habit));
  $('habitList').innerHTML=HABITS.map(h=>
    '<div class="habitRow '+(todayHabits.has(h.id)?'doneHabit':'')+'" onclick="toggleHabit(\''+h.id+'\')">'
    +'<span class="habitCheck">'+(todayHabits.has(h.id)?'✅':'⬜')+'</span><span>'+h.label+'</span></div>').join('');
  $('habitMsg').textContent = todayHabits.size===HABITS.length
    ? '🌟 Perfect day — all habits done!' : todayHabits.size+' of '+HABITS.length+' habits done today.';
}
async function toggleHabit(id){
  if(todayHabits.has(id)) await sb.from('habits').delete().eq('user_id',me.id).eq('day',todayKey()).eq('habit',id);
  else { await sb.from('habits').insert({ user_id:me.id, day:todayKey(), habit:id }); confettiBurst(30); }
  renderHabits();
}

// ---------- Streaks, minutes, reminder ----------
function computeStreak(set){
  let count=0; const d=new Date();
  if(!set.has(todayKey(d))) d.setDate(d.getDate()-1);
  while(set.has(todayKey(d))){ count++; d.setDate(d.getDate()-1); }
  return count;
}
function minutesToday(){
  return Math.floor((parseInt(localStorage.getItem('loomingoSec_'+todayKey())||'0'))/60);
}
setInterval(()=>{
  if(!me || document.hidden) return;
  const k='loomingoSec_'+todayKey();
  localStorage.setItem(k, String(parseInt(localStorage.getItem(k)||'0')+10));
  renderGoalMini();
  if(!$('page-streaks').classList.contains('hidden')) renderGoal();
},10000);
function goalMinutes(){ return (profile && profile.daily_goal) || 15; }
function renderGoalMini(){
  const el=$('goalMini'); if(!el || !profile) return;
  el.textContent=minutesToday()+' / '+goalMinutes()+' min today';
}
function renderGoal(){
  const mins=minutesToday(), goal=goalMinutes();
  $('goalToday').textContent = mins>=goal
    ? '🎉 Goal smashed! '+mins+' of '+goal+' minutes today.'
    : 'Today: '+mins+' of '+goal+' minutes. '+(goal-mins)+' to go — you got this!';
  $('goalProg').style.width=Math.min(100, mins/goal*100)+'%';
  document.querySelectorAll('.goalBtn').forEach(b=>{
    b.classList.toggle('activeGoal', parseInt(b.textContent)===goal);
  });
}
async function setGoal(mins){
  if(!mins || mins<1) return;
  await sb.from('profiles').update({ daily_goal:mins }).eq('id',me.id);
  profile.daily_goal=mins;
  renderGoal(); renderGoalMini(); renderStreakBadges();
}
async function saveReminder(){
  const t=$('reminderTime').value;
  if(!t) return;
  localStorage.setItem('loomingoReminder', t);
  if('Notification' in window && Notification.permission==='default') await Notification.requestPermission();
  $('reminderMsg').textContent='⏰ Reminder set for '+t+' every day. Keep this tab open and Loomingo will nudge you.';
}
setInterval(()=>{
  const t=localStorage.getItem('loomingoReminder');
  if(!t || !me) return;
  const now=new Date();
  const hhmm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');
  const firedKey='loomingoReminderFired_'+todayKey();
  if(hhmm===t && !localStorage.getItem(firedKey) && minutesToday()<goalMinutes()){
    localStorage.setItem(firedKey,'1');
    const text='🔥 Streak check! '+minutesToday()+' of '+goalMinutes()+' minutes done today. A few phrases keeps it alive!';
    if('Notification' in window && Notification.permission==='granted') new Notification('Loomingo', {body:text, icon:'badge-streak.png'});
    else alert(text);
  }
},30000);
function renderCalendar(){
  const now=new Date(), year=now.getFullYear(), month=now.getMonth();
  $('calTitle').textContent='📅 '+now.toLocaleString('default',{month:'long'})+' '+year;
  const first=new Date(year,month,1), days=new Date(year,month+1,0).getDate();
  let html=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>'<div class="calHead">'+d+'</div>').join('');
  for(let i=0;i<first.getDay();i++) html+='<div class="calDay empty"></div>';
  for(let d=1;d<=days;d++){
    const key=todayKey(new Date(year,month,d));
    const done=activitySet.has(key);
    html+='<div class="calDay '+(done?'doneDay':'')+(d===now.getDate()?' today':'')+'">'
      +(done?'<img src="badge-streak.png" alt="">':'')+'<span>'+d+'</span></div>';
  }
  $('calendar').innerHTML=html;
}
function renderStreakBadges(){
  const s=computeStreak(activitySet), mins=minutesToday(), goal=goalMinutes();
  const badges=[
    {img:'badge-streak.png',label:'3 day streak',earned:s>=3},
    {img:'badge-streak.png',label:'7 day streak',earned:s>=7},
    {img:'badge-rocket.png',label:'14 day streak',earned:s>=14},
    {img:'badge-trophy.png',label:'30 day streak',earned:s>=30},
    {img:'badge-star.png',label:'Goal met today',earned:mins>=goal},
    {img:'badge-party.png',label:'60 minutes today',earned:mins>=60},
    {img:'badge-globe.png',label:'Showed up today',earned:activitySet.has(todayKey())}
  ];
  $('streakBadges').innerHTML=badges.map(b=>
    '<figure class="'+(b.earned?'':'lockedBadge')+'"><img src="'+b.img+'" alt="">'
    +'<figcaption>'+b.label+(b.earned?' ✓':'')+'</figcaption></figure>').join('');
}
function renderStreaks(){
  const s=computeStreak(activitySet);
  $('streakBigCount').textContent=s;
  $('streakSub').textContent = activitySet.has(todayKey())
    ? 'You showed up today — streak safe. Come back tomorrow to grow it!'
    : 'Do one lesson today to start your streak!';
  const saved=localStorage.getItem('loomingoReminder');
  if(saved) $('reminderTime').value=saved;
  renderCalendar(); renderGoal(); renderStreakBadges();
}

// ---------- Partner progress + messaging ----------
function renderPartner(){
  if(!partnerProfile){
    $('partnerTitle').textContent='💌 Your partner';
    $('partnerStats').innerHTML='<p>Not linked yet. Share your code on the home page, then enter their code to link.</p>';
    $('partnerLevels').innerHTML=''; $('chatBox').innerHTML='';
    return;
  }
  const pLang=partnerProfile.language||'Polish';
  const doneLevels=new Set(partnerProgress.map(r=>r.level));
  const pStreak=computeStreak(partnerActivitySet);
  $('partnerTitle').textContent='💌 '+partnerProfile.name;
  $('partnerStats').innerHTML=
    '<div class="infoRow"><span>Learning</span><strong>'+(LANGS[pLang]?LANGS[pLang].flag:'')+' '+pLang+'</strong></div>'
    +'<div class="infoRow"><span>Levels finished</span><strong>'+doneLevels.size+' / '+LEVELS.length+'</strong></div>'
    +'<div class="infoRow"><span>Day streak</span><strong>🔥 '+pStreak+'</strong></div>'
    +'<div class="infoRow"><span>Stories read</span><strong>'+(partnerProfile.stories_read||0)+'</strong></div>'
    +'<div class="infoRow"><span>Books opened</span><strong>'+(partnerProfile.books_read||0)+'</strong></div>'
    +'<div class="infoRow"><span>Challenges won</span><strong>'+(partnerProfile.challenges_won||0)+'</strong></div>'
    +'<div class="infoRow"><span>Daily goal</span><strong>'+(partnerProfile.daily_goal||15)+' min</strong></div>';
  $('partnerLevels').innerHTML='<div class="partnerLevelGrid">'
    +LEVEL_THEMES.map((t,i)=>'<div class="pNode '+(doneLevels.has(i)?'done':'')+'" title="Level '+(i+1)+' · '+t+'">'
      +(doneLevels.has(i)?'⭐':LEVEL_ICONS[i])+'</div>').join('')+'</div>'
    +'<p style="margin-top:10px">'+partnerProfile.name+' finished '+doneLevels.size+' of '+LEVELS.length+' '+pLang+' levels.</p>';
}
async function loadMessages(){
  if(!partnerProfile) return;
  const { data, error } = await sb.from('messages').select('*')
    .or('and(sender_id.eq.'+me.id+',receiver_id.eq.'+partnerProfile.id+'),and(sender_id.eq.'+partnerProfile.id+',receiver_id.eq.'+me.id+')')
    .order('created_at',{ascending:true}).limit(200);
  if(error){ $('chatMsg').textContent='Messages not loading — did you run the messages SQL?'; return; }
  const box=$('chatBox');
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  box.innerHTML=(data||[]).map(m=>
    '<div class="bubble '+(m.sender_id===me.id?'mine':'theirs')+'">'+esc(m.body)
    +'<small>'+new Date(m.created_at).toLocaleTimeString([], {hour:'numeric',minute:'2-digit'})+'</small></div>').join('')
    || '<p style="text-align:center">No messages yet. Say hi! 💙</p>';
  if(nearBottom) box.scrollTop=box.scrollHeight;
}
async function sendMessage(){
  const body=$('chatInput').value.trim();
  if(!body) return;
  if(!partnerProfile) return $('chatMsg').textContent='Link with your partner first.';
  $('chatInput').value='';
  const { error } = await sb.from('messages').insert({ sender_id:me.id, receiver_id:partnerProfile.id, body });
  if(error){ $('chatMsg').textContent='Could not send: '+error.message; return; }
  $('chatMsg').textContent='';
  loadMessages();
  const box=$('chatBox'); setTimeout(()=>box.scrollTop=box.scrollHeight,300);
}

function buildLevels(lang){
  const phrases = LANGS[lang].phrases;
  LEVELS = LEVEL_THEMES.map((theme,i)=>{
    const start = (i*2) % phrases.length;
    const slice = [];
    for(let k=0;k<8;k++) slice.push(phrases[(start+k)%phrases.length]);
    return { title:"Level "+(i+1)+" · "+theme, icon:LEVEL_ICONS[i], phrases:slice };
  });
}

async function signup(){
  const { name, email, pass } = formValues();
  if(!name) return msg('Please enter your name first.');
  if(!email) return msg('Please enter your email first.');
  if(!pass) return msg('Please enter a password first.');
  if(pass.length<6) return msg('Password needs at least 6 characters.');
  msg('Creating your account...');
  const { data, error } = await sb.auth.signUp({ email, password:pass });
  if(error){
    if(error.message.toLowerCase().includes('already')) return msg('That email already has an account — click "Login" instead.');
    return msg(error.message);
  }
  me=data.user;
  const { error:e2 } = await sb.from('profiles').insert({ id:me.id, name, code:makeCode(), language:'Polish' });
  if(e2) return msg(e2.message);
  showHome();
}
async function login(){
  const { email, pass } = formValues();
  if(!email) return msg('Please enter your email first.');
  if(!pass) return msg('Please enter your password first.');
  msg('Logging you in...');
  const { data, error } = await sb.auth.signInWithPassword({ email, password:pass });
  if(error){
    if(error.message.toLowerCase().includes('invalid')) return msg('Wrong email or password. If you are new, click "Create Account" instead.');
    return msg(error.message);
  }
  me=data.user; showHome();
}
async function logout(){ await sb.auth.signOut(); location.reload(); }

function renderSettings(){
  if(!profile) return;
  $('setName').textContent=profile.name;
  $('setEmail').textContent=me.email;
  $('setCode').textContent=profile.code;
  $('setLang').textContent=LANGS[curLang].flag+' '+curLang;
  $('setPartner').textContent=partnerName ? '🔗 '+partnerName : 'Not linked';
  $('setSince').textContent=me.created_at ? new Date(me.created_at).toLocaleDateString() : '—';
  $('newName').value=profile.name;
}
async function saveName(){
  const name=$('newName').value.trim();
  if(!name) return $('nameMsg').textContent='Enter a name first.';
  const { error } = await sb.from('profiles').update({ name }).eq('id',me.id);
  if(error) return $('nameMsg').textContent=error.message;
  profile.name=name;
  $('who').textContent='👋 '+name+' ▾';
  $('hello').textContent='Hello, '+name+'! '+LANGS[curLang].flag;
  renderSettings();
  $('nameMsg').textContent='✅ Name saved.';
}
async function changePassword(){
  const pass=$('newPass').value;
  if(pass.length<6) return $('passMsg').textContent='Password needs at least 6 characters.';
  const { error } = await sb.auth.updateUser({ password:pass });
  if(error) return $('passMsg').textContent=error.message;
  $('newPass').value='';
  $('passMsg').textContent='✅ Password changed. Use it next time you log in.';
}
async function unlinkPartner(){
  if(!profile.partner_id) return $('unlinkMsg').textContent='You are not linked to anyone.';
  await sb.rpc('unlink_partner');
  $('unlinkMsg').textContent='✅ Unlinked both ways.';
  showHome();
}
async function deleteAccount(){
  if($('deleteConfirm').value.trim()!=='DELETE')
    return $('deleteMsg').textContent='Type DELETE exactly to confirm.';
  $('deleteMsg').textContent='Deleting your account...';
  const { error } = await sb.rpc('delete_my_account');
  if(error) return $('deleteMsg').textContent='Could not delete: '+error.message+' (did you run the SQL?)';
  await sb.auth.signOut();
  alert('Your Loomingo account has been deleted. 💙');
  location.reload();
}

async function link(){
  const code=$('linkCode').value.trim().toUpperCase();
  if(!code) return $('linkMsg').textContent="Enter your partner's code first.";
  const { data, error } = await sb.rpc('link_partner', { p_code: code });
  if(error) return $('linkMsg').textContent='Could not link: '+error.message;
  if(!data) return $('linkMsg').textContent='No account with that code.';
  showHome();
}
async function changeLanguage(lang){
  await sb.from('profiles').update({ language:lang }).eq('id',me.id);
  showHome();
}
function hidePartnerCard(){
  $('partnerCard').classList.add('hidden');
  $('partnerSideBtn').classList.remove('hidden');
  localStorage.setItem('loomingoPartnerCardHidden','1');
}
function showPartnerCard(){
  $('partnerCard').classList.remove('hidden');
  $('partnerSideBtn').classList.add('hidden');
  localStorage.removeItem('loomingoPartnerCardHidden');
  window.scrollTo({top:0,behavior:'smooth'});
}

function renderBadges(){
  const done=Object.keys(myProgress).length;
  const prizes=Object.values(myProgress).filter(r=>r.prize).length;
  const badges=[
    {img:'badge-star.png',label:'First level',earned:done>=1},
    {img:'badge-streak.png',label:'On fire (3 levels)',earned:done>=3},
    {img:'badge-rocket.png',label:'Rocket (6 levels)',earned:done>=6},
    {img:'badge-trophy.png',label:'Halfway hero (21 levels)',earned:done>=21},
    {img:'badge-trophy.png',label:'Champion (42 levels)',earned:done>=42},
    {img:'badge-heart.png',label:'Partner linked',earned:!!profile.partner_id},
    {img:'badge-globe.png',label:'Explorer',earned:curLang!=='Polish'},
    {img:'badge-book.png',label:'Story reader',earned:(profile.stories_read||0)>=1},
    {img:'badge-book.png',label:'Bookworm (3 stories)',earned:(profile.stories_read||0)>=3},
    {img:'badge-rocket.png',label:'Reader (open a book)',earned:(profile.books_read||0)>=1},
    {img:'badge-gift.png',label:'Prize setter',earned:prizes>=1},
    {img:'badge-gift.png',label:'Prize collector (3)',earned:prizes>=3},
    {img:'badge-party.png',label:'Challenge winner',earned:(profile.challenges_won||0)>=1},
    {img:'badge-streak.png',label:'Challenge pro (5 wins)',earned:(profile.challenges_won||0)>=5},
    {img:'badge-gift.png',label:'Golden Loomingo',earned:(profile.shop_unlocks||'').includes('golden')},
    {img:'logo.png',label:'Loomingo fan',earned:true}
  ];
  $('badges').innerHTML=badges.map(b=>
    '<figure class="'+(b.earned?'':'lockedBadge')+'"><img src="'+b.img+'" alt="">'
    +'<figcaption>'+b.label+(b.earned?' ✓':'')+'</figcaption></figure>').join('');
}

function prizeRows(rows, emptyText){
  const withPrizes=rows.filter(r=>r.prize).sort((a,b)=>a.level-b.level);
  if(!withPrizes.length) return '<p>'+emptyText+'</p>';
  return withPrizes.map(r=>
    '<div class="prizeRow"><span>🎁 '+(r.language||curLang)+' Level '+(r.level+1)+' prize</span><strong>'+esc(r.prize)+'</strong></div>').join('');
}

// ---------- Editable prizes ----------
let userPrizes = [];
async function loadUserPrizes(){
  const { data } = await sb.from('user_prizes').select('*')
    .eq('user_id',me.id).order('created_at',{ascending:false});
  userPrizes = data || [];
  renderMyPrizes();
}
async function addCustomPrize(){
  const title = prompt('🎁 Add your own prize:');
  if(!title || !title.trim()) return;
  const { error } = await sb.from('user_prizes').insert({ user_id:me.id, title:title.trim() });
  if(error) return alert('Could not save: '+error.message);
  confettiBurst(60);
  loadUserPrizes();
}
function renderMyPrizes(){
  const levelRows = Object.values(myProgress).filter(r=>r.prize).sort((a,b)=>a.level-b.level)
    .map(r=>'<div class="prizeRow"><span>🎁 '+(r.language||curLang)+' Level '+(r.level+1)+'</span>'
      +'<strong>'+esc(r.prize)+'</strong>'
      +'<span class="prizeActions">'
      +'<button onclick="editLevelPrize('+r.level+')" title="Edit">✏️</button>'
      +'<button onclick="deleteLevelPrize('+r.level+')" title="Delete">🗑️</button>'
      +'</span></div>').join('');
  const wheelRows = userPrizes.map(p=>
    '<div class="prizeRow '+(p.opened?'openedPrize':'')+'">'
    +'<span>'+(p.opened?'📦 Opened':'🎁 Unopened')+'</span>'
    +'<strong>'+esc(p.title)+'</strong>'
    +'<span class="prizeActions">'
    +'<button onclick="toggleOpened('+p.id+','+(!p.opened)+')" title="Mark opened/unopened">'+(p.opened?'↩️':'📦')+'</button>'
    +'<button onclick="editUserPrize('+p.id+')" title="Edit">✏️</button>'
    +'<button onclick="deleteUserPrize('+p.id+')" title="Delete">🗑️</button>'
    +'</span></div>').join('');
  $('prizeList').innerHTML = (wheelRows + levelRows)
    || '<p>No prizes yet. Spin the wheel, tap ➕, or finish a level!</p>';
}
async function editUserPrize(id){
  const p = userPrizes.find(x=>x.id===id);
  const title = prompt('Edit your prize:', p.title);
  if(!title || !title.trim()) return;
  await sb.from('user_prizes').update({ title:title.trim() }).eq('id',id);
  loadUserPrizes();
}
async function deleteUserPrize(id){
  if(!confirm('Delete this prize?')) return;
  await sb.from('user_prizes').delete().eq('id',id);
  loadUserPrizes();
}
async function toggleOpened(id, opened){
  await sb.from('user_prizes').update({ opened }).eq('id',id);
  if(opened) confettiBurst(60);
  loadUserPrizes();
}
async function editLevelPrize(level){
  const current = (myProgress[level]||{}).prize || '';
  const title = prompt('Edit your Level '+(level+1)+' prize:', current);
  if(!title || !title.trim()) return;
  await sb.from('progress').upsert({ user_id:me.id, level, language:curLang, prize:title.trim() });
  showHome();
}
async function deleteLevelPrize(level){
  if(!confirm('Delete this level prize?')) return;
  await sb.from('progress').upsert({ user_id:me.id, level, language:curLang, prize:null });
  showHome();
}

async function showHome(){
  $('auth').classList.add('hidden'); $('lesson').classList.add('hidden'); $('done').classList.add('hidden');
  $('home').classList.remove('hidden'); $('bottomNav').classList.remove('hidden');
  if(localStorage.getItem('loomingoPartnerCardHidden')) hidePartnerCard();
  const { data:p } = await sb.from('profiles').select('*').eq('id',me.id).single();
  profile=p;
  curLang = LANGS[p.language] ? p.language : 'Polish';
  buildLevels(curLang);
  const pick=$('langPick');
  pick.innerHTML=Object.keys(LANGS).map(l=>'<option value="'+l+'">'+LANGS[l].flag+' '+l+'</option>').join('');
  pick.value=curLang;
  const { data:rows } = await sb.from('progress').select('*').eq('user_id',me.id).eq('language',curLang);
  myProgress={}; (rows||[]).forEach(r=>myProgress[r.level]=r);
  await sb.from('activity_days').upsert({ user_id:me.id, day:todayKey() }, { ignoreDuplicates:true });
  const { data:act } = await sb.from('activity_days').select('day').eq('user_id',me.id);
  activitySet=new Set((act||[]).map(r=>r.day));
  $('streakCount').textContent=computeStreak(activitySet);
  renderGoalMini(); renderWallet();
  $('who').textContent='👋 '+p.name+' ▾';
  $('hello').textContent='Hello, '+p.name+'! '+LANGS[curLang].flag;
  $('myCode').textContent=p.code;
  partnerProgress=[]; partnerName=null; partnerProfile=null; partnerActivitySet=new Set();
  if(p.partner_id){
    const { data:partner } = await sb.from('profiles').select('*').eq('id',p.partner_id).single();
    partnerProfile=partner; partnerName=partner.name;
    const { data:pp } = await sb.from('progress').select('*').eq('user_id',p.partner_id).eq('language',partner.language||'Polish');
    partnerProgress=pp||[];
    const { data:pact } = await sb.from('activity_days').select('day').eq('user_id',p.partner_id);
    partnerActivitySet=new Set((pact||[]).map(r=>r.day));
    $('linkMsg').textContent='🔗 Linked with '+partner.name+' — they finished '+partnerProgress.length+' level(s) in '+(partner.language||'Polish')+'. Tap Partner below to see more + message them.';
  } else $('linkMsg').textContent='Not linked yet.';
  $('learnTitle').textContent=LANGS[curLang].flag+' Learn '+curLang+' — '+LEVELS.length+' levels';
  const box=$('levels'); box.innerHTML='';
  const road=document.createElement('div'); road.className='roadmap';
  road.innerHTML='<div class="startFlag">🚩 START</div>';
  const currentLevel = LEVELS.findIndex((lv,i)=>!myProgress[i]);
  LEVELS.forEach((lv,i)=>{
    const unlocked=i===0||myProgress[i-1];
    const row=document.createElement('div');
    row.className='nodeRow '+(i%2===0?'left':'right');
    row.innerHTML='<div class="nodeLabel"><strong>Level '+(i+1)+' · '+lv.title.split('· ')[1]+'</strong>'
      +'<small>'+(myProgress[i]?'✓ Done in '+curLang:unlocked?'Tap the circle to start':'🔒 Finish the level before')
      +(myProgress[i]&&myProgress[i].prize?' · 🎁 '+esc(myProgress[i].prize):'')+'</small></div>'
      +'<div class="node '+(myProgress[i]?'done':unlocked?'':'locked')+(i===currentLevel?' current':'')+'">'
      +(myProgress[i]?'⭐':unlocked?lv.icon:'🔒')+'</div>'
      +'<div class="nodeSpacer"></div>';
    if(unlocked) row.querySelector('.node').onclick=()=>startLevel(i);
    road.appendChild(row);
  });
  const fin=document.createElement('div'); fin.className='finishFlag';
  fin.innerHTML='<img src="badge-trophy.png" alt=""><p>🏁 Finish all '+LEVELS.length+' levels!</p>';
  road.appendChild(fin);
  box.appendChild(road);
  loadUserPrizes();
  $('partnerPrizeList').innerHTML=profile.partner_id
    ? prizeRows(partnerProgress,'Your partner has not saved any prizes yet.')
    : '<p>Link with your partner to see their prizes.</p>';
  renderBadges();
  renderStories(); renderBooks();
  showPage('home');
}

// ---------- Stories & Books ----------
const TALE = {
Polish:{place:["do parku","na rynek","do babci","nad rzekę"],food:["pierogi","zupę pomidorową","świeży chleb","ciasto"],
 s:["{n} budzi się wcześnie rano i przeciąga się w łóżku.","Słońce świeci przez okno, więc {n} szybko wstaje.","Na śniadanie {n} je chleb i pije gorącą kawę.","Potem {n} wychodzi z domu i idzie {p}.","Po drodze {n} spotyka {f} i uśmiecha się szeroko.","Rozmawiają o szkole, pracy i planach na weekend.","W sklepie {n} kupuje {food} na obiad.","W domu {n} gotuje razem z {f} i śmieją się przy kuchni.","Siadają do stołu i jedzą powoli, bo jedzenie jest pyszne.","Po obiedzie grają w grę i słuchają muzyki.","Wieczorem {n} wraca do domu zmęczony, ale szczęśliwy.","Przed snem {n} czyta książkę i myśli o jutrze.","{n} mówi dobranoc i zasypia z uśmiechem.","Następnego dnia {n} pomaga {f} i czuje się dumny.","Dziękuję, mówi {f}, jesteś prawdziwym przyjacielem."]},
Spanish:{place:["al parque","al mercado","a casa de la abuela","al río"],food:["paella","sopa de tomate","pan fresco","pastel"],
 s:["{n} se despierta temprano y se estira en la cama.","El sol brilla por la ventana, así que {n} se levanta rápido.","Para desayunar, {n} come pan y bebe café caliente.","Después {n} sale de casa y va {p}.","En el camino, {n} se encuentra con {f} y sonríe.","Hablan de la escuela, el trabajo y el fin de semana.","En la tienda, {n} compra {food} para la comida.","En casa, {n} cocina con {f} y se ríen en la cocina.","Se sientan a la mesa y comen despacio porque la comida está deliciosa.","Después de comer, juegan un juego y escuchan música.","Por la noche, {n} vuelve a casa cansado pero feliz.","Antes de dormir, {n} lee un libro y piensa en mañana.","{n} dice buenas noches y se duerme sonriendo.","Al día siguiente, {n} ayuda a {f} y se siente orgulloso.","Gracias, dice {f}, eres un verdadero amigo."]},
French:{place:["au parc","au marché","chez grand-mère","à la rivière"],food:["des crêpes","une soupe de tomates","du pain frais","un gâteau"],
 s:["{n} se réveille tôt le matin et s'étire dans son lit.","Le soleil brille par la fenêtre, alors {n} se lève vite.","Au petit déjeuner, {n} mange du pain et boit un café chaud.","Ensuite, {n} sort de la maison et va {p}.","En chemin, {n} rencontre {f} et sourit largement.","Ils parlent de l'école, du travail et du week-end.","Au magasin, {n} achète {food} pour le déjeuner.","À la maison, {n} cuisine avec {f} et ils rient dans la cuisine.","Ils s'assoient à table et mangent lentement parce que c'est délicieux.","Après le repas, ils jouent à un jeu et écoutent de la musique.","Le soir, {n} rentre fatigué mais heureux.","Avant de dormir, {n} lit un livre et pense à demain.","{n} dit bonne nuit et s'endort en souriant.","Le lendemain, {n} aide {f} et se sent fier.","Merci, dit {f}, tu es un vrai ami."]},
German:{place:["in den Park","auf den Markt","zu Oma","an den Fluss"],food:["Bratwurst","Tomatensuppe","frisches Brot","Kuchen"],
 s:["{n} wacht früh am Morgen auf und streckt sich im Bett.","Die Sonne scheint durchs Fenster, also steht {n} schnell auf.","Zum Frühstück isst {n} Brot und trinkt heißen Kaffee.","Dann verlässt {n} das Haus und geht {p}.","Unterwegs trifft {n} {f} und lächelt breit.","Sie sprechen über Schule, Arbeit und das Wochenende.","Im Laden kauft {n} {food} für das Mittagessen.","Zu Hause kocht {n} mit {f} und sie lachen in der Küche.","Sie setzen sich an den Tisch und essen langsam, weil es lecker ist.","Nach dem Essen spielen sie ein Spiel und hören Musik.","Am Abend kommt {n} müde, aber glücklich nach Hause.","Vor dem Schlafen liest {n} ein Buch und denkt an morgen.","{n} sagt gute Nacht und schläft lächelnd ein.","Am nächsten Tag hilft {n} {f} und fühlt sich stolz.","Danke, sagt {f}, du bist ein echter Freund."]},
Italian:{place:["al parco","al mercato","dalla nonna","al fiume"],food:["la pasta","la zuppa di pomodoro","il pane fresco","una torta"],
 s:["{n} si sveglia presto la mattina e si stiracchia a letto.","Il sole brilla dalla finestra, così {n} si alza in fretta.","A colazione {n} mangia pane e beve caffè caldo.","Poi {n} esce di casa e va {p}.","Per strada {n} incontra {f} e sorride.","Parlano della scuola, del lavoro e del fine settimana.","Al negozio {n} compra {food} per il pranzo.","A casa {n} cucina con {f} e ridono in cucina.","Si siedono a tavola e mangiano piano perché è delizioso.","Dopo pranzo giocano a un gioco e ascoltano musica.","La sera {n} torna a casa stanco ma felice.","Prima di dormire {n} legge un libro e pensa a domani.","{n} dice buona notte e si addormenta sorridendo.","Il giorno dopo {n} aiuta {f} e si sente orgoglioso.","Grazie, dice {f}, sei un vero amico."]},
Portuguese:{place:["ao parque","ao mercado","à casa da avó","ao rio"],food:["bacalhau","sopa de tomate","pão fresco","bolo"],
 s:["{n} acorda cedo de manhã e se espreguiça na cama.","O sol brilha pela janela, então {n} se levanta rápido.","No café da manhã, {n} come pão e bebe café quente.","Depois {n} sai de casa e vai {p}.","No caminho, {n} encontra {f} e sorri.","Eles conversam sobre a escola, o trabalho e o fim de semana.","Na loja, {n} compra {food} para o almoço.","Em casa, {n} cozinha com {f} e eles riem na cozinha.","Sentam-se à mesa e comem devagar porque está delicioso.","Depois do almoço, jogam um jogo e ouvem música.","À noite, {n} volta para casa cansado, mas feliz.","Antes de dormir, {n} lê um livro e pensa no amanhã.","{n} diz boa noite e adormece sorrindo.","No dia seguinte, {n} ajuda {f} e se sente orgulhoso.","Obrigado, diz {f}, você é um verdadeiro amigo."]},
Dutch:{place:["naar het park","naar de markt","naar oma","naar de rivier"],food:["pannenkoeken","tomatensoep","vers brood","taart"],
 s:["{n} wordt vroeg wakker en rekt zich uit in bed.","De zon schijnt door het raam, dus {n} staat snel op.","Bij het ontbijt eet {n} brood en drinkt hete koffie.","Daarna verlaat {n} het huis en gaat {p}.","Onderweg ontmoet {n} {f} en glimlacht breed.","Ze praten over school, werk en het weekend.","In de winkel koopt {n} {food} voor de lunch.","Thuis kookt {n} met {f} en ze lachen in de keuken.","Ze gaan aan tafel zitten en eten langzaam omdat het lekker is.","Na het eten spelen ze een spel en luisteren naar muziek.","'s Avonds komt {n} moe maar gelukkig thuis.","Voor het slapen leest {n} een boek en denkt aan morgen.","{n} zegt welterusten en valt glimlachend in slaap.","De volgende dag helpt {n} {f} en voelt zich trots.","Bedankt, zegt {f}, je bent een echte vriend."]},
Swedish:{place:["till parken","till marknaden","till mormor","till floden"],food:["köttbullar","tomatsoppa","färskt bröd","tårta"],
 s:["{n} vaknar tidigt på morgonen och sträcker sig i sängen.","Solen skiner genom fönstret, så {n} stiger upp snabbt.","Till frukost äter {n} bröd och dricker varmt kaffe.","Sedan lämnar {n} huset och går {p}.","På vägen möter {n} {f} och ler stort.","De pratar om skolan, jobbet och helgen.","I affären köper {n} {food} till lunch.","Hemma lagar {n} mat med {f} och de skrattar i köket.","De sätter sig vid bordet och äter långsamt för att det är gott.","Efter maten spelar de ett spel och lyssnar på musik.","På kvällen kommer {n} hem trött men glad.","Innan {n} somnar läser hen en bok och tänker på imorgon.","{n} säger god natt och somnar leende.","Nästa dag hjälper {n} {f} och känner sig stolt.","Tack, säger {f}, du är en riktig vän."]},
Japanese:{place:["公園へ","市場へ","おばあちゃんの家へ","川へ"],food:["寿司","トマトスープ","焼きたてのパン","ケーキ"],
 s:["{n}は朝早く目を覚まして、ベッドで伸びをします。","窓から太陽が光っているので、{n}はすぐ起きます。","朝ごはんに{n}はパンを食べて、熱いコーヒーを飲みます。","それから{n}は家を出て、{p}行きます。","途中で{n}は{f}に会って、にっこり笑います。","二人は学校や仕事や週末のことを話します。","お店で{n}は昼ごはんのために{food}を買います。","家で{n}は{f}と料理をして、台所で笑います。","テーブルに座って、美味しいのでゆっくり食べます。","食事の後、二人はゲームをして音楽を聞きます。","夜、{n}は疲れていますが、幸せな気持ちで帰ります。","寝る前に{n}は本を読んで、明日のことを考えます。","{n}はおやすみと言って、笑顔で眠ります。","次の日、{n}は{f}を手伝って、誇らしく感じます。","ありがとう、と{f}は言います。本当の友達だね。"]},
Korean:{place:["공원에","시장에","할머니 집에","강에"],food:["비빔밥","토마토 수프","신선한 빵","케이크"],
 s:["{n}는 아침 일찍 일어나 침대에서 기지개를 켭니다.","창문으로 햇빛이 들어와서 {n}는 빨리 일어납니다.","아침으로 {n}는 빵을 먹고 뜨거운 커피를 마십니다.","그다음 {n}는 집을 나가 {p} 갑니다.","가는 길에 {n}는 {f}를 만나 환하게 웃습니다.","둘은 학교와 일과 주말에 대해 이야기합니다.","가게에서 {n}는 점심을 위해 {food}를 삽니다.","집에서 {n}는 {f}와 요리하며 부엌에서 웃습니다.","식탁에 앉아 맛있어서 천천히 먹습니다.","식사 후 둘은 게임을 하고 음악을 듣습니다.","저녁에 {n}는 피곤하지만 행복하게 집에 돌아옵니다.","자기 전에 {n}는 책을 읽고 내일을 생각합니다.","{n}는 잘 자라고 말하고 웃으며 잠듭니다.","다음 날 {n}는 {f}를 도와주고 자랑스럽게 느낍니다.","고마워, {f}가 말합니다. 넌 진짜 친구야."]},
Mandarin:{place:["公园","市场","奶奶家","河边"],food:["饺子","番茄汤","新鲜面包","蛋糕"],
 s:["{n}早上很早醒来，在床上伸懒腰。","阳光从窗户照进来，所以{n}很快起床。","早餐时，{n}吃面包，喝热咖啡。","然后{n}离开家，去{p}。","路上，{n}遇见了{f}，开心地笑了。","他们聊学校、工作和周末的计划。","在商店里，{n}买了{food}当午餐。","在家，{n}和{f}一起做饭，在厨房里笑。","他们坐在桌边慢慢吃，因为饭菜很好吃。","午饭后，他们玩游戏，听音乐。","晚上，{n}累了，但很开心地回到家。","睡觉前，{n}看书，想着明天。","{n}说晚安，笑着睡着了。","第二天，{n}帮助{f}，感到很自豪。","谢谢你，{f}说，你是真正的朋友。"]},
Arabic:{place:["إلى الحديقة","إلى السوق","إلى بيت الجدة","إلى النهر"],food:["الفلافل","حساء الطماطم","الخبز الطازج","الكعكة"],
 s:["يستيقظ {n} مبكرًا في الصباح ويتمدد في السرير.","تشرق الشمس من النافذة، فينهض {n} بسرعة.","في الفطور يأكل {n} الخبز ويشرب قهوة ساخنة.","ثم يغادر {n} البيت ويذهب {p}.","في الطريق يقابل {n} {f} ويبتسم بسعادة.","يتحدثان عن المدرسة والعمل وعطلة نهاية الأسبوع.","في المتجر يشتري {n} {food} للغداء.","في البيت يطبخ {n} مع {f} ويضحكان في المطبخ.","يجلسان إلى الطاولة ويأكلان ببطء لأن الطعام لذيذ.","بعد الغداء يلعبان لعبة ويستمعان إلى الموسيقى.","في المساء يعود {n} إلى البيت متعبًا لكنه سعيد.","قبل النوم يقرأ {n} كتابًا ويفكر في الغد.","يقول {n} تصبح على خير وينام مبتسمًا.","في اليوم التالي يساعد {n} {f} ويشعر بالفخر.","شكرًا، يقول {f}، أنت صديق حقيقي."]}
};
const TALE_EN = {place:["to the park","to the market","to grandma's house","to the river"],food:["dumplings","tomato soup","fresh bread","cake"],
 s:["{n} wakes up early in the morning and stretches in bed.","Sunlight shines through the window, so {n} gets up quickly.","For breakfast, {n} eats bread and drinks hot coffee.","Then {n} leaves the house and goes {p}.","On the way, {n} meets {f} and smiles widely.","They talk about school, work, and plans for the weekend.","At the store, {n} buys {food} for lunch.","At home, {n} cooks together with {f}, and they laugh in the kitchen.","They sit at the table and eat slowly because the food is delicious.","After lunch, they play a game and listen to music.","In the evening, {n} comes home tired but happy.","Before bed, {n} reads a book and thinks about tomorrow.","{n} says good night and falls asleep smiling.","The next day, {n} helps {f} and feels proud.","Thank you, says {f}, you are a true friend."]};

const HEROES=[["Mia","Leo"],["Kuba","Zosia"],["Emma","Noah"],["Lena","Omar"],["Sofia","Mateo"],["Ava","Eli"]];
function fillTale(tpl, hero, friend, place, food){
  return tpl.replaceAll("{n}",hero).replaceAll("{f}",friend).replaceAll("{p}",place).replaceAll("{food}",food);
}
function talePages(seed, pageCount, perPage){
  const tale=TALE[curLang]||TALE.Polish;
  const [hero,friend]=HEROES[seed%HEROES.length];
  const place=tale.place[seed%tale.place.length], food=tale.food[seed%tale.food.length];
  const ePlace=TALE_EN.place[seed%TALE_EN.place.length], eFood=TALE_EN.food[seed%TALE_EN.food.length];
  const pages=[];
  for(let pg=0;pg<pageCount;pg++){
    const idx=[]; for(let k=0;k<perPage;k++) idx.push((seed+pg*perPage+k)%tale.s.length);
    pages.push({
      left: idx.map(i=>fillTale(tale.s[i],hero,friend,place,food)).join(" "),
      right: idx.map(i=>fillTale(TALE_EN.s[i],hero,friend,ePlace,eFood)).join(" ")
    });
  }
  return pages;
}
const STORY_TITLES=["A Sunny Morning","Trip to the Market","Dinner with a Friend","The Little Helper","A Day by the River","Grandma's Kitchen",
"The Lost Key","A Rainy Day","The New Neighbour","Baking Day","The Garden","A Letter Arrives","The Bus Ride","Snow Day","The Picnic","A Small Surprise","The Library","Helping Hands","The Birthday Cake","A Walk in the Park","The Broken Umbrella","Sunday Breakfast","The Old Photograph","A Trip to Town","The Friendly Cat","Market Morning","The Singing Bird","A Cozy Evening","The Long Walk","Harvest Time","The Night Train","A Kind Stranger","The School Fair","Winter Lights","The River Path","Home Again"];
const BOOK_TITLES=["The Long Journey Home","Adventures in the City","The Summer of Mia and Leo","A Week of Small Wins",
"The House on the Hill","Letters from Afar","The Four Seasons","A Year of Firsts","The Village Festival","The Mountain Path","Seaside Days","The Night Market","Grandma's Recipes","The Old Lighthouse","A Winter to Remember","The Garden Club","Trains and Tales","The Music Room","A Friend in Need","The Harvest Moon","City Lights","The River Bend","Stories My Father Told","The Little Bakery","A Spring Awakening","The Longest Day","Home for the Holidays","The Wandering Cat","A Pocket Full of Stars","The Clockmaker","Summer Storms","The Quiet Library","A New Beginning","The Last Train Home","Golden Autumn","The Storyteller"];
function renderStories(){
  $('storyList').innerHTML=STORY_TITLES.map((t,i)=>
    '<div class="level" onclick="openStory('+i+')"><div><strong>📖 '+t+'</strong><br><small style="color:#94a3b8">3 pages · '+LANGS[curLang].flag+' '+curLang+' / English</small></div><span class="badge">Read</span></div>').join('');
}
function renderBooks(){
  $('bookList').innerHTML=BOOK_TITLES.map((t,i)=>
    '<div class="level" onclick="openBook('+i+')"><div><strong>📕 '+t+'</strong><br><small style="color:#94a3b8">8 chapters · '+LANGS[curLang].flag+' '+curLang+' / English</small></div><span class="badge">Read</span></div>').join('');
}
async function openStory(i){
  readerFrom='stories'; readerLabel='Page';
  readerPages=talePages(i,3,3); readerIdx=0;
  $('readerTitle').textContent='📖 '+STORY_TITLES[i];
  showPage('reader'); drawReader();
  const n=(profile.stories_read||0)+1;
  profile.stories_read=n;
  await sb.from('profiles').update({ stories_read:n }).eq('id',me.id);
  renderBadges();
}
async function openBook(i){
  readerFrom='books'; readerLabel='Chapter';
  readerPages=talePages(i+2,8,3); readerIdx=0;
  $('readerTitle').textContent='📕 '+BOOK_TITLES[i];
  showPage('reader'); drawReader();
  const n=(profile.books_read||0)+1;
  profile.books_read=n;
  await sb.from('profiles').update({ books_read:n }).eq('id',me.id);
  renderBadges();
}
function drawReader(){
  const pg=readerPages[readerIdx];
  $('readerLangLabel').textContent=LANGS[curLang].flag+' '+curLang;
  $('readerLeft').textContent=pg.left;
  $('readerRight').textContent=pg.right;
  $('readerNumL').textContent=(readerIdx*2+1);
  $('readerNumR').textContent=(readerIdx*2+2);
  $('readerHint').textContent=readerLabel+' '+(readerIdx+1)+' of '+readerPages.length
    +' · Tap the right page to flip forward · left page to flip back';
}
function readerTurn(dir){
  const next=readerIdx+dir;
  if(next<0 || next>=readerPages.length) return;
  const wrap=document.querySelector('.bookWrap');
  const leaf=document.createElement('div');
  leaf.className='flipLeaf '+(dir>0?'next':'prev');
  const front=document.createElement('div');
  front.className='flipFace';
  front.textContent = dir>0 ? readerPages[readerIdx].right : readerPages[readerIdx].left;
  const back=document.createElement('div');
  back.className='flipFace flipBack';
  back.textContent = dir>0 ? readerPages[next].left : readerPages[next].right;
  leaf.appendChild(front); leaf.appendChild(back);
  wrap.appendChild(leaf);
  setTimeout(()=>{ readerIdx=next; drawReader(); }, 460);
  setTimeout(()=>leaf.remove(), 920);
}
function closeReader(){ showPage(readerFrom); }

// ---------- Challenges ----------
const CHALLENGE_MODES=[];
['Easy','Medium','Hard','Speed','Reverse','Marathon'].forEach(name=>{
  [10,15,20,30,40,50].forEach(n=>CHALLENGE_MODES.push({
    id:name.toLowerCase()+n, label:name+' · '+n+' Q', n,
    t: (name==='Speed'||name==='Hard') ? n*3 : n*6,
    reverse:name==='Reverse'
  }));
});
function renderChallengeModes(){
  $('challengeModes').innerHTML=CHALLENGE_MODES.map(m=>
    '<button onclick="startChallenge(\''+m.id+'\')">'+m.label+' · '+m.t+'s</button>').join('');
}
function startChallenge(diff){
  const cfg = CHALLENGE_MODES.find(m=>m.id===diff) || {n:10,t:90,reverse:false};
  chDiff = cfg.reverse ? 'reverse' : diff;
  const pool=[...LANGS[curLang].phrases];
  chQs=[];
  while(chQs.length<cfg.n) chQs.push(pool[Math.floor(Math.random()*pool.length)]);
  chIdx=0; chScore=0; chTime=cfg.t;
  $('challengeBox').classList.remove('hidden');
  clearInterval(chTimerId);
  chTimerId=setInterval(()=>{
    chTime--; $('chTimer').textContent=chTime;
    if(chTime<=0) endChallenge();
  },1000);
  askChallenge();
}
function askChallenge(){
  if(chIdx>=chQs.length) return endChallenge();
  const [phrase,pron,en]=chQs[chIdx];
  const reverse = chDiff==='reverse';
  $('chProg').style.width=(chIdx/chQs.length*100)+'%';
  $('chTimer').textContent=chTime; $('chScore').textContent=chScore+'/'+chQs.length;
  $('chPhrase').textContent = reverse ? en : phrase;
  $('chPron').textContent = reverse ? 'How do you say this?' : 'sounds like: '+pron;
  $('chMsg').textContent='';
  const answer = reverse ? phrase : en;
  const pool = LANGS[curLang].phrases.map(x=>reverse?x[0]:x[2]).filter(x=>x!==answer);
  const wrong=shuffle([...new Set(pool)]).slice(0,3);
  const box=$('chChoices'); box.innerHTML='';
  shuffle([answer,...wrong]).forEach(o=>{
    const b=document.createElement('button'); b.className='choice'; b.textContent=o;
    b.onclick=()=>{ if(o===answer) chScore++; chIdx++; askChallenge(); };
    box.appendChild(b);
  });
}
async function endChallenge(){
  clearInterval(chTimerId);
  const won = chScore>=Math.ceil(chQs.length*0.7);
  $('chPhrase').textContent=won?'🏆 You win!':'⏱ Challenge over';
  $('chPron').textContent='Score: '+chScore+' / '+chQs.length;
  $('chChoices').innerHTML=''; $('chMsg').textContent=won?'Badge progress saved!':'Get 70% to win. Try again!';
  if(won){
    confettiBurst(80);
    const n=(profile.challenges_won||0)+1; profile.challenges_won=n;
    await sb.from('profiles').update({ challenges_won:n }).eq('id',me.id);
    renderBadges();
  }
}

// ---------- Lessons ----------
function startLevel(i){
  curLevel=i; part=1; curQ=0; score=0;
  xp=0; streak=0; $('xpCount').textContent=0; $('streakLabel').textContent='';
  $('lessonMascot').src='logo-waving.png';
  levelPhrases=LEVELS[i].phrases;
  questions=shuffle([...levelPhrases]);
  $('home').classList.add('hidden'); $('done').classList.add('hidden');
  $('lesson').classList.remove('hidden');
  ask();
}
function isTyped(){ return part===2 && curLevel>=3; }
function ask(){
  const total=questions.length;
  $('partLabel').textContent=LEVELS[curLevel].icon+' '+LEVELS[curLevel].title+' · Part '+part+' of 2 · '+(part===1?'Quiz':'Hard round');
  $('prog').style.width=((part-1)*50 + curQ/total*50)+'%';
  const [phrase,pron,en]=questions[curQ];
  const reverse = part===2 && curLevel<3;
  $('quizPrompt').textContent = isTyped() ? 'Type what this means in English:' : reverse ? 'How do you say this?' : 'What does this mean?';
  $('phrase').textContent = reverse ? en : phrase;
  $('pron').textContent = reverse ? '' : 'sounds like: '+pron;
  $('feedback').textContent=''; $('nextBtn').classList.add('hidden');
  const box=$('choices'); box.innerHTML='';
  if(isTyped()){
    box.classList.add('hidden');
    $('typeInput').classList.remove('hidden'); $('typeBtn').classList.remove('hidden');
    $('typeInput').value=''; $('typeInput').focus();
    return;
  }
  box.classList.remove('hidden');
  $('typeInput').classList.add('hidden'); $('typeBtn').classList.add('hidden');
  const answer = reverse ? phrase : en;
  const pool = LANGS[curLang].phrases.map(x=>reverse?x[0]:x[2]).filter(x=>x!==answer);
  const wrong=shuffle([...new Set(pool)]).slice(0,3);
  shuffle([answer,...wrong]).forEach(o=>{
    const b=document.createElement('button'); b.className='choice'; b.textContent=o;
    b.onclick=()=>{
      [...box.children].forEach(c=>c.disabled=true);
      if(o===answer){ b.classList.add('right'); score++; cheer(true); $('feedback').textContent='✅ Correct! +10 XP'; }
      else { b.classList.add('wrong'); [...box.children].find(c=>c.textContent===answer).classList.add('right');
             cheer(false); $('feedback').textContent='❌ Answer: '+answer; }
      $('nextBtn').classList.remove('hidden');
    };
    box.appendChild(b);
  });
}
function normalize(s){ return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,'').trim(); }
function checkTyped(){
  const en=questions[curQ][2];
  const accepted=en.split('/').map(x=>normalize(x));
  const typed=normalize($('typeInput').value);
  if(accepted.includes(typed)){ score++; cheer(true); $('feedback').textContent='✅ Correct! +10 XP'; }
  else { cheer(false); $('feedback').textContent='❌ It means: '+en; }
  $('typeBtn').classList.add('hidden');
  $('nextBtn').classList.remove('hidden');
}
async function next(){
  curQ++;
  if(curQ<questions.length) return ask();
  if(part===1){
    part=2; curQ=0;
    questions=shuffle([...levelPhrases]).slice(0, curLevel>=9 ? 8 : 4);
    return ask();
  }
  const maxScore = 8 + (curLevel>=9 ? 8 : 4);
  const passed = score >= Math.ceil(maxScore*0.7);
  let note='';
  if(passed){
    const earned = 20 + (score===maxScore ? 10 : 0);
    profile.gems=(profile.gems||0)+earned;
    profile.xp_total=(profile.xp_total||0)+xp;
    note='💎 +'+earned+' gems'+(score===maxScore?' (perfect bonus!)':'');
    await sb.from('progress').upsert({ user_id:me.id, level:curLevel, language:curLang, prize:(myProgress[curLevel]||{}).prize||null });
    confettiBurst(120);
  } else if((profile.redo_shields||0)>0){
    profile.redo_shields--; note='🛡️ Redo shield used — no heart lost. '+profile.redo_shields+' left.';
  } else if(unlimitedHearts()){
    note='💖 Unlimited hearts — no heart lost.';
  } else {
    profile.hearts=(profile.hearts??5)-1;
    if(profile.hearts<=0){
      profile.xp_total=Math.max(0,(profile.xp_total||0)-50);
      profile.hearts=5;
      note='💔 Out of hearts! −50 XP. Hearts refilled — be careful!';
    } else note='💔 Level failed — lost a heart. '+profile.hearts+' left.';
  }
  await saveWallet();
  $('lesson').classList.add('hidden'); $('done').classList.remove('hidden');
  $('doneTitle').textContent = passed ? '🎉 '+LEVELS[curLevel].title+' complete!' : '💪 So close — try again!';
  $('doneScore').textContent='You got '+score+' / '+maxScore+' correct and earned '+xp+' XP. '+note;
  $('prizeInput').value=(myProgress[curLevel]||{}).prize||'';
  $('prizeMsg').textContent = passed ? '' : 'Pass with 70% to unlock the next level and set a prize.';
}
async function savePrize(){
  const prize=$('prizeInput').value.trim();
  if(!prize) return $('prizeMsg').textContent='Type a prize first.';
  await sb.from('progress').upsert({ user_id:me.id, level:curLevel, language:curLang, prize });
  $('prizeMsg').textContent='🎁 Prize saved: '+prize+' — see it anytime in the Prizes page.';
}

// ---------- Prize wheel ----------
const PRIZE_IDEAS = [
  "🍿 Movie night","🍕 Pizza date","🧺 Picnic","🎮 Game night",
  "🍦 Ice cream run","🌅 Sunset walk","🍳 Breakfast in bed","🎲 Board games",
  "💃 Dance party","🍰 Dessert date","🛋️ Cozy blanket fort","🎁 Surprise gift"
];
const WHEEL_COLORS = ["#ec4899","#f59e0b","#0ea5e9","#22c55e","#8b5cf6","#ef4444"];
let wheelRotation = 0, lastPrize = null, wheelBuilt = false;
function buildWheel(){
  if(wheelBuilt) return; wheelBuilt = true;
  const wheel = $('prizeWheel');
  const seg = 360 / PRIZE_IDEAS.length;
  wheel.style.background = 'conic-gradient(' + PRIZE_IDEAS.map((_,i)=>
    WHEEL_COLORS[i % WHEEL_COLORS.length] + ' ' + (i*seg) + 'deg ' + ((i+1)*seg) + 'deg').join(',') + ')';
  PRIZE_IDEAS.forEach((idea,i)=>{
    const label = document.createElement('div');
    label.className = 'wheelLabel';
    label.textContent = idea;
    label.style.transform = 'rotate(' + (i*seg + seg/2 - 90) + 'deg) translate(18px,-50%)';
    wheel.appendChild(label);
  });
  const dream = localStorage.getItem('loomingoDreamPrize');
  if(dream) $('dreamPrize').textContent = '💭 Your dream prize: ' + dream;
}
function spinWheel(){
  buildWheel();
  const seg = 360 / PRIZE_IDEAS.length;
  const pick = Math.floor(Math.random() * PRIZE_IDEAS.length);
  lastPrize = PRIZE_IDEAS[pick];
  wheelRotation += 360*5 + ((360 - (pick*seg + seg/2)) - (wheelRotation % 360) + 360) % 360;
  $('prizeWheel').style.transform = 'rotate(' + wheelRotation + 'deg)';
  $('wheelResult').textContent = 'Spinning... 🎡';
  $('saveDreamBtn').classList.add('hidden');
  setTimeout(async ()=>{
    $('wheelResult').textContent = '🎉 You landed on: ' + lastPrize;
    confettiBurst(140);
    $('popupPrize').textContent = lastPrize;
    $('prizePopup').classList.remove('hidden');
    const { error } = await sb.from('user_prizes').insert({ user_id:me.id, title:lastPrize });
    if(error) $('popupPrize').textContent = lastPrize + ' (not saved: '+error.message+')';
    loadUserPrizes();
  }, 4300);
}
function closePrizePopup(){ $('prizePopup').classList.add('hidden'); }
function saveDreamPrize(){
  if(!lastPrize) return;
  localStorage.setItem('loomingoDreamPrize', lastPrize);
  $('dreamPrize').textContent = '💭 Your dream prize: ' + lastPrize + ' — finish a level and make it real!';
  confettiBurst(50);
}

(async()=>{
  const { data } = await sb.auth.getSession();
  if(data.session){ me=data.session.user; showHome(); }
})();