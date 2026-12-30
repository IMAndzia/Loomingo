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

const LEVEL_THEMES = ["Greetings","Family & Home","Food & Drink","Everyday Life","Feelings","Out & About","Questions","Sentences","Conversation","Hard Mode I","Hard Mode II","Boss Level"];
const LEVEL_ICONS = ["👋","🏠","🍽️","🌅","💛","🛍️","❓","💬","🗣️","🔥","⚡","👑"];

let me=null, profile=null, myProgress={}, partnerProgress=[];
let curLang="Polish", LEVELS=[];
let curLevel=0, part=1, curQ=0, score=0, questions=[], levelPhrases=[];
let curStory=0, storyPg=0, curBook=0, bookPg=0;
let chQs=[], chIdx=0, chScore=0, chTime=0, chTimerId=null, chDiff="easy";
let xp=0, streak=0;
const $=id=>document.getElementById(id);
function msg(t){ $('authMsg').textContent=t; }
function makeCode(){ return Math.random().toString(36).slice(2,8).toUpperCase(); }
function shuffle(a){ return a.sort(()=>Math.random()-.5); }
function formValues(){ return { name:$('name').value.trim(), email:$('email').value.trim().toLowerCase(), pass:$('pass').value }; }

// Theme + user dropdown
function setTheme(theme){
  document.body.classList.toggle('light', theme==='light');
  localStorage.setItem('loomingoTheme', theme);
}
function toggleUserMenu(e){
  e.stopPropagation();
  $('userMenu').classList.toggle('hidden');
}
function toggleSettings(e){
  e.stopPropagation();
  $('settingsMenu').classList.toggle('hidden');
}
document.addEventListener('click', e=>{
  if(!e.target.closest('.userMenuWrap')) $('userMenu').classList.add('hidden');
});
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

function buildLevels(lang){
  const phrases = LANGS[lang].phrases;
  LEVELS = LEVEL_THEMES.map((theme,i)=>{
    const start = (i*3) % phrases.length;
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

async function link(){
  const code=$('linkCode').value.trim().toUpperCase();
  if(!code) return $('linkMsg').textContent="Enter your partner's code first.";
  const { data } = await sb.from('profiles').select('*').eq('code',code).neq('id',me.id).single();
  if(!data) return $('linkMsg').textContent='No account with that code.';
  await sb.from('profiles').update({ partner_id:data.id }).eq('id',me.id);
  showHome();
}
async function changeLanguage(lang){
  await sb.from('profiles').update({ language:lang }).eq('id',me.id);
  showHome();
}
function showTab(tab){
  ['learn','stories','books','challenges','prizes','badges'].forEach(t=>{
    $('tab-'+t).classList.toggle('hidden', t!==tab);
  });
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
    {img:'badge-trophy.png',label:'Champion (12 levels)',earned:done>=12},
    {img:'badge-heart.png',label:'Partner linked',earned:!!profile.partner_id},
    {img:'badge-globe.png',label:'Explorer',earned:curLang!=='Polish'},
    {img:'badge-book.png',label:'Story reader',earned:(profile.stories_read||0)>=1},
    {img:'badge-gift.png',label:'Prize setter',earned:prizes>=1},
    {img:'badge-party.png',label:'Challenge winner',earned:(profile.challenges_won||0)>=1},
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
    '<div class="prizeRow"><span>🎁 '+(r.language||curLang)+' Level '+(r.level+1)+' prize</span><strong>'+r.prize+'</strong></div>').join('');
}

async function showHome(){
  $('auth').classList.add('hidden'); $('lesson').classList.add('hidden'); $('done').classList.add('hidden');
  $('home').classList.remove('hidden');
  if(localStorage.getItem('loomingoPartnerCardHidden')) hidePartnerCard();
  const { data:p } = await sb.from('profiles').select('*').eq('id',me.id).single();
  profile=p;
  curLang = LANGS[p.language] ? p.language : 'Polish';
  buildLevels(curLang);
  const pick=$('langPick');
  pick.innerHTML=Object.keys(LANGS).map(l=>'<option value="'+l+'">'+LANGS[l].flag+' '+l+'</option>').join('');
  pick.value=curLang;
  // Progress is per language: only this language's completed levels unlock the roadmap
  const { data:rows } = await sb.from('progress').select('*').eq('user_id',me.id).eq('language',curLang);
  myProgress={}; (rows||[]).forEach(r=>myProgress[r.level]=r);
  $('who').textContent='👋 '+p.name+' ▾';
  $('hello').textContent='Hello, '+p.name+'! '+LANGS[curLang].flag;
  $('myCode').textContent=p.code;
  partnerProgress=[];
  if(p.partner_id){
    const { data:partner } = await sb.from('profiles').select('*').eq('id',p.partner_id).single();
    const { data:pp } = await sb.from('progress').select('*').eq('user_id',p.partner_id).eq('language',partner.language||'Polish');
    partnerProgress=pp||[];
    $('linkMsg').textContent='🔗 Linked with '+partner.name+' — they finished '+partnerProgress.length+' level(s) in '+(partner.language||'Polish')+'.';
  } else $('linkMsg').textContent='Not linked yet.';
  $('learnTitle').textContent=LANGS[curLang].flag+' Learn '+curLang+' — 12 levels';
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
      +(myProgress[i]&&myProgress[i].prize?' · 🎁 '+myProgress[i].prize:'')+'</small></div>'
      +'<div class="node '+(myProgress[i]?'done':unlocked?'':'locked')+(i===currentLevel?' current':'')+'">'
      +(myProgress[i]?'⭐':unlocked?lv.icon:'🔒')+'</div>'
      +'<div class="nodeSpacer"></div>';
    if(unlocked) row.querySelector('.node').onclick=()=>startLevel(i);
    road.appendChild(row);
  });
  const fin=document.createElement('div'); fin.className='finishFlag';
  fin.innerHTML='<img src="badge-trophy.png" alt=""><p>🏁 Finish all 12 levels!</p>';
  road.appendChild(fin);
  box.appendChild(road);
  $('prizeList').innerHTML=prizeRows(Object.values(myProgress),'No '+curLang+' prizes saved yet. Finish a level and set one!');
  $('partnerPrizeList').innerHTML=profile.partner_id
    ? prizeRows(partnerProgress,'Your partner has not saved any prizes yet.')
    : '<p>Link with your partner to see their prizes.</p>';
  renderBadges();
  renderStories(); renderBooks();
  showTab('learn');
}

// ---------- Stories & Books ----------
function storyPages(seed){
  const ph=LANGS[curLang].phrases, pages=[];
  for(let pg=0;pg<3;pg++){
    const items=[0,1,2].map(k=>ph[(seed+pg*3+k)%ph.length]);
    pages.push({ left:items.map(x=>x[0]).join('. ')+'.', right:items.map(x=>x[2]).join('. ')+'.' });
  }
  return pages;
}
const STORY_TITLES=["The Little Trip","A Day at Home","The Market Morning"];
function renderStories(){
  $('storyList').innerHTML=STORY_TITLES.map((t,i)=>
    '<div class="level" onclick="openStory('+i+')"><div><strong>📖 '+t+'</strong><br><small style="color:#94a3b8">3 pages · '+LANGS[curLang].flag+' '+curLang+' / English</small></div><span class="badge">Read</span></div>').join('');
  $('storyReader').classList.add('hidden');
}
async function openStory(i){
  curStory=i; storyPg=0;
  $('storyReader').classList.remove('hidden');
  drawStory();
  const n=(profile.stories_read||0)+1;
  profile.stories_read=n;
  await sb.from('profiles').update({ stories_read:n }).eq('id',me.id);
  renderBadges();
}
function drawStory(){
  const pages=storyPages(curStory*7);
  $('storyTitle').textContent='📖 '+STORY_TITLES[curStory];
  $('storyLangLabel').textContent=LANGS[curLang].flag+' '+curLang;
  $('storyLeft').textContent=pages[storyPg].left;
  $('storyRight').textContent=pages[storyPg].right;
  $('storyPageNum').textContent='Page '+(storyPg+1)+' of 3';
}
function storyPage(dir){ storyPg=Math.min(2,Math.max(0,storyPg+dir)); drawStory(); }

const BOOK_TITLES=["The Long Journey Home","Adventures in the City"];
function bookChapters(seed){
  const ph=LANGS[curLang].phrases, chapters=[];
  for(let c=0;c<8;c++){
    const items=[0,1,2,3].map(k=>ph[(seed+c*4+k)%ph.length]);
    chapters.push({ left:items.map(x=>x[0]).join('. ')+'.', right:items.map(x=>x[2]).join('. ')+'.' });
  }
  return chapters;
}
function renderBooks(){
  $('bookList').innerHTML=BOOK_TITLES.map((t,i)=>
    '<div class="level" onclick="openBook('+i+')"><div><strong>📕 '+t+'</strong><br><small style="color:#94a3b8">8 chapters · '+LANGS[curLang].flag+' '+curLang+' / English</small></div><span class="badge">Read</span></div>').join('');
  $('bookReader').classList.add('hidden');
}
function openBook(i){ curBook=i; bookPg=0; $('bookReader').classList.remove('hidden'); drawBook(); }
function drawBook(){
  const chapters=bookChapters(curBook*11+3);
  $('bookTitle').textContent='📕 '+BOOK_TITLES[curBook];
  $('bookLangLabel').textContent=LANGS[curLang].flag+' '+curLang;
  $('bookLeft').textContent=chapters[bookPg].left;
  $('bookRight').textContent=chapters[bookPg].right;
  $('bookPageNum').textContent='Chapter '+(bookPg+1)+' of 8';
}
function bookPage(dir){ bookPg=Math.min(7,Math.max(0,bookPg+dir)); drawBook(); }

// ---------- Challenges ----------
function startChallenge(diff){
  chDiff=diff;
  const cfg={easy:{n:10,t:90},medium:{n:15,t:90},hard:{n:20,t:60}}[diff];
  chQs=shuffle([...LANGS[curLang].phrases]).slice(0,cfg.n);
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
  $('chProg').style.width=(chIdx/chQs.length*100)+'%';
  $('chTimer').textContent=chTime; $('chScore').textContent=chScore+'/'+chQs.length;
  $('chPhrase').textContent=phrase; $('chPron').textContent='sounds like: '+pron;
  $('chMsg').textContent='';
  const wrong=shuffle(LANGS[curLang].phrases.map(x=>x[2]).filter(x=>x!==en)).slice(0,3);
  const box=$('chChoices'); box.innerHTML='';
  shuffle([en,...wrong]).forEach(o=>{
    const b=document.createElement('button'); b.className='choice'; b.textContent=o;
    b.onclick=()=>{ if(o===en) chScore++; chIdx++; askChallenge(); };
    box.appendChild(b);
  });
}
async function endChallenge(){
  clearInterval(chTimerId);
  const won = chScore>=Math.ceil(chQs.length*0.7);
  $('chPhrase').textContent=won?'🏆 You win!':'⏱ Challenge over';
  $('chPron').textContent='Score: '+chScore+' / '+chQs.length+' ('+chDiff+')';
  $('chChoices').innerHTML=''; $('chMsg').textContent=won?'Badge progress saved!':'Get 70% to win. Try again!';
  if(won){
    confettiBurst(80);
    const n=(profile.challenges_won||0)+1; profile.challenges_won=n;
    await sb.from('profiles').update({ challenges_won:n }).eq('id',me.id);
    renderBadges();
  }
}

// ---------- Lessons: straight into answering ----------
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
  await sb.from('progress').upsert({ user_id:me.id, level:curLevel, language:curLang, prize:(myProgress[curLevel]||{}).prize||null });
  confettiBurst(120);
  $('lesson').classList.add('hidden'); $('done').classList.remove('hidden');
  $('doneTitle').textContent='🎉 '+LEVELS[curLevel].title+' complete!';
  $('doneScore').textContent='You got '+score+' correct and earned '+xp+' XP.';
  $('prizeInput').value=(myProgress[curLevel]||{}).prize||'';
  $('prizeMsg').textContent='';
}
async function savePrize(){
  const prize=$('prizeInput').value.trim();
  if(!prize) return $('prizeMsg').textContent='Type a prize first.';
  await sb.from('progress').upsert({ user_id:me.id, level:curLevel, language:curLang, prize });
  $('prizeMsg').textContent='🎁 Prize saved: '+prize+' — see it anytime in the Prizes tab.';
}

(async()=>{
  const { data } = await sb.auth.getSession();
  if(data.session){ me=data.session.user; showHome(); }
})();