/* Letters Adventure — Phase 5: bilingual content, letter explorer, stories and speech */
"use strict";

const DATA = window.LEARNING_DATA;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
let language = "ar";
let selectedLetter = DATA.letters[0];
let learned = new Set(JSON.parse(localStorage.getItem("lettersAdventureLearned") || "[]"));
let stars = Number(localStorage.getItem("lettersAdventureStars") || 0);
const todayKey = () => {const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;};
const giftStorageKey = () => `lettersAdventureGiftDate:${activeStudentId||"guest"}`;
let playerProgress = JSON.parse(localStorage.getItem("lettersAdventureProgress") || '{"xp":0,"activity":[],"learnedToday":0,"challengeDate":""}');
if (!Array.isArray(playerProgress.activity)) playerProgress.activity=[];

const TEXT = {
 ar:{
  brand:"رحلة الحروف",tagline:"نتعلّم ونلعب ونكتشف",navHome:"الرئيسية",navLearn:"تعلّم الحروف",navStories:"القصص",navRewards:"مكافآتي",profile:"المستكشف الصغير",
  eyebrow:"مغامرة جديدة بانتظارك",heroTitle:'هيا نكتشف <span>عالم الحروف!</span>',heroText:"استعد لرحلة مليئة بالألوان والحكايات والألعاب. تعلّم الحروف العربية خطوة بخطوة، واجمع النجوم في طريقك!",start:"ابدأ المغامرة ←",how:"▶ كيف نلعب؟",proof:"كل حرف يفتح باباً لاكتشاف جديد",
  kingdom:"مملكة",lettersWorld:"الحروف",waiting:"تنتظرك هنا!",starsCollected:"نجمة جمعتها",lettersDiscovered:"حرفاً اكتشفته",worldsWaiting:"عالم ينتظرك",
  learnEyebrow:"محطتك التعليمية",learnTitle:"حديقة الحروف العربية",learnDesc:"اختر حرفاً، تعرّف إلى اسمه، واستمع إلى مثال عليه.",allLetters:"٢٨ حرفاً · 28 Letters",searchLetters:"ابحث عن حرف أو كلمة...",all:"الكل",vowels:"الحركات",letterOfDay:"حرف اليوم",exampleWord:"كلمة تبدأ بالحرف",listen:"استمع إلى النطق",audioNote:"يُنطق اسم الحرف ومثال الكلمة بصوت عربي متاح في جهازك.",markLearned:"✓ تعلّمت هذا الحرف",learned:"تم تعلّم الحرف! أحسنت، حصلت على نجمة.",soundMarks:"علامات الصوت",vowelTitle:"تعرّف إلى الحركات",vowelDesc:"غيّر الحركة ولاحظ كيف يتغير صوت الحرف.",
  storyEyebrow:"وقت الحكاية",storyTitle:"حكايات صغيرة وحروف كبيرة",storyDesc:"اقرأ القصة بالعربية أو الإنجليزية، واستمع إليها.",bilingual:"عربي + English",readStory:"استمع للقصة",storyWords:"كلمات القصة",friendsEyebrow:"أبطال عالمنا",friendsTitle:"تعرّف إلى أصدقائنا",friendsDesc:"سامي وميدو يرافقانك في كل مغامرة.",original:"شخصيات أصلية",sami:"سامي القط",samiDesc:"فضولي ومرح ويحب اكتشاف الحروف.",mido:"ميدو الفأر",midoDesc:"ذكي وشجاع ويحب حل الألغاز.",walk:"يمشي",jump:"يقفز",sleep:"ينام",run:"يجري",hide:"يختبئ",motionHint:"اختر حركة لتشاهد أصدقاءك في مغامرة صغيرة!",
  heroBadge:"أنت بطل!",rewardTitle:"كل محاولة تقرّبك من هدفك",rewardText:"اجمع النجوم مع كل إجابة صحيحة، واستعد لمفاجآت جميلة.",letterHero:"بطل الحروف",footer:"نتعلّم بحب، ونكبر بالمعرفة ✦",great:"رائع، هيا بنا!",welcome:"أهلاً بك يا بطل!",howText:"اختر حرفاً من الحديقة، تعرّف إلى اسمه وكلمته، واستمع إلى النطق العربي. ثم اقرأ قصة قصيرة واجمع النجوم عند إكمال الحروف.",speechUnavailable:"عذراً، ميزة النطق غير متاحة في هذا المتصفح. جرّب متصفحاً يدعم تحويل النص إلى كلام.",noResults:"لا توجد نتائج. جرّب حرفاً أو كلمة أخرى.",alreadyLearned:"لقد تعلمت هذا الحرف من قبل. أحسنت!",letterProgress:"حرفاً اكتشفته"
 },
 en:{
  brand:"Letters Adventure",tagline:"Learn, play and explore",navHome:"Home",navLearn:"Learn Letters",navStories:"Stories",navRewards:"My Rewards",profile:"Little Explorer",
  eyebrow:"A new adventure awaits",heroTitle:'Let’s explore the <span>world of letters!</span>',heroText:"Get ready for a colorful journey full of stories and games. Discover Arabic letters step by step and collect stars along the way!",start:"Start Adventure →",how:"▶ How to Play",
  proof:"Every letter opens a door to discovery",kingdom:"Kingdom of",lettersWorld:"Letters",waiting:"is waiting for you!",starsCollected:"Stars collected",lettersDiscovered:"Letters discovered",worldsWaiting:"World waiting for you",
  learnEyebrow:"Your learning station",learnTitle:"The Arabic Letters Garden",learnDesc:"Choose a letter, learn its name, and listen to an example word.",allLetters:"28 Arabic Letters",searchLetters:"Search for a letter or word...",all:"All",vowels:"Vowel Marks",letterOfDay:"Letter of the day",exampleWord:"A word that starts with this letter",listen:"Listen to pronunciation",audioNote:"Your device's available Arabic voice reads the letter name and example word.",markLearned:"✓ I learned this letter",learned:"Letter learned! Great job — you earned a star.",soundMarks:"Sound marks",vowelTitle:"Discover the short vowels",vowelDesc:"Change the vowel mark and notice how the letter sound changes.",
  storyEyebrow:"Story time",storyTitle:"Little Stories, Big Letters",storyDesc:"Read a story in Arabic or English, and listen to it.",bilingual:"Arabic + English",readStory:"Listen to story",storyWords:"Story words",friendsEyebrow:"Our heroes",friendsTitle:"Meet our friends",friendsDesc:"Sami and Mido will join you on every adventure.",original:"Original characters",sami:"Sami the Cat",samiDesc:"Curious and playful, he loves discovering letters.",mido:"Mido the Mouse",midoDesc:"Clever and brave, he loves solving puzzles.",walk:"Walk",jump:"Jump",sleep:"Sleep",run:"Run",hide:"Hide",motionHint:"Choose a move to see your friends in action!",
  heroBadge:"You are a star!",rewardTitle:"Every try brings you closer",rewardText:"Collect stars as you learn and get ready for lovely surprises.",letterHero:"Letter Hero",footer:"Learning with joy, growing with knowledge ✦",great:"Great, let's go!",welcome:"Welcome, little explorer!",howText:"Choose a letter in the garden, learn its name and example word, and listen to its Arabic pronunciation. Then enjoy a short story and collect stars as you learn.",speechUnavailable:"Sorry, speech is not available in this browser. Try a browser that supports text-to-speech.",noResults:"No results found. Try another letter or word.",alreadyLearned:"You have already learned this letter. Well done!",letterProgress:"letters discovered"
 }
};


Object.assign(TEXT.ar,{
 navExam:"الاختبار النهائي",examTitle:"الاختبار النهائي",examIntro:"أجب عن عشرة أسئلة لإظهار ما تعلمته في رحلة الحروف.",examStudentLabel:"اسم الطالب على الشهادة",examReady:"هل أنت مستعد لإظهار مهاراتك؟",examReadyText:"سيعرض الاختبار عشرة أسئلة متنوعة عن الحروف والكلمات.",examStart:"ابدأ الاختبار",examRestart:"إعادة الاختبار",examCorrect:"إجابة صحيحة! أحسنت.",examWrong:"ليست الإجابة الصحيحة. تابع المحاولة!",examPassed:"مبروك! اجتزت الاختبار بنجاح.",examFailed:"أحسنت المحاولة! تحتاج إلى ٨ إجابات صحيحة للحصول على الشهادة.",examScore:"النتيجة",examDate:"تاريخ الإتمام",examCertificateTitle:"شهادة إتمام رحلة الحروف",examCertificateSub:"تشهد أكاديمية رحلة الحروف بأن",examCertificateBody:"قد أتمّ الاختبار النهائي بنجاح",examAward:"شهادة إنجاز",printCertificate:"طباعة / حفظ PDF",examNeedName:"اكتب اسم الطالب أولاً.",examSaved:"تم حفظ نتيجة الاختبار في سجل الطالب.",examAttempt:"الاختبار النهائي",navGame:"أنقذ ميدو",navFind:"اسمع واعثر",navTeacher:"لوحة المعلم",chaseEyebrow:"مغامرة وتحدّي",chaseTitle:"أنقذ ميدو من القط!",chaseDesc:"أجب عن أسئلة الحروف ليسرع ميدو نحو بيته.",playNow:"العب الآن",mouseHome:"بيت ميدو",readyQuestion:"هل أنت مستعد؟",chaseStart:"ساعد ميدو على الهروب بالإجابة الصحيحة!",startRescue:"ابدأ الإنقاذ",restart:"إعادة اللعب",correctAnswer:"إجابة صحيحة! ميدو يقترب من بيته.",wrongAnswer:"حاول مرة أخرى! استمع إلى اسم الحرف.",rescueWon:"رائع! وصل ميدو إلى بيته بأمان. أنت بطل!",teacherEyebrow:"مساحة المعلّم",teacherTitle:"لوحة تحكم المعلم",teacherDesc:"أضف طلابك، تابع تقدمهم، وحدد مستوى التدريب.",localDashboard:"إدارة محلية",studentNameLabel:"اسم الطالب",studentNamePlaceholder:"اكتب اسم الطالب",levelLabel:"المستوى",beginner:"مبتدئ",intermediate:"متوسط",advanced:"متقدم",addStudent:"+ إضافة طالب",totalStudents:"إجمالي الطلاب",classLetters:"الحروف المتقنة (للطالب المحدد)",classStars:"النجوم (للطالب المحدد)",searchStudents:"ابحث عن طالب...",chooseStudent:"اختر الطالب",noStudents:"لا يوجد طلاب بعد",emptyStudents:"أضف أول طالب لبدء متابعة التقدم.",studentReport:"تقرير الطالب",selectStudentHint:"اختر طالباً لعرض تقدمه والحروف التي تعلمها.",privacyNote:"ملاحظة: تُحفظ بيانات هذه النسخة على هذا الجهاز فقط. يلزم خادم وقاعدة بيانات لتزامن بيانات المدرسة بين الأجهزة.",studentAdded:"تمت إضافة الطالب بنجاح.",nameRequired:"يرجى كتابة اسم الطالب أولاً.",deleteStudent:"حذف الطالب",confirmDelete:"هل تريد حذف هذا الطالب؟",noStudentSelected:"لم يتم اختيار طالب",masteredLetters:"الحروف التي أتقنها",progress:"التقدم",remove:"حذف",select:"عرض",levelBeginner:"مبتدئ",levelIntermediate:"متوسط",levelAdvanced:"متقدم",emptyMastery:"لم يتقن أي حرف بعد. شجّعه على بدء التعلم!",
 findEyebrow:"لعبة الاستماع والانتباه",findTitle:"اسمع واعثر على الحرف",findDesc:"استمع إلى اسم الحرف، ثم اختره من بين الحروف.",quickGame:"تحدّي سريع",pressListen:"اضغط استمع لتسمع اسم الحرف",listenNow:"استمع الآن",startChallenge:"ابدأ التحدي",correctFind:"أحسنت! هذا هو الحرف الصحيح.",wrongFind:"ليست هذه المرة، حاول مرة أخرى.",findDone:"أكملت التحدي! عمل رائع.",rewardEyebrow:"إنجازاتك",myTreasure:"كنز المستكشف",experience:"نقاط الخبرة XP",levelOne:"المستوى 1 · مستكشف صغير",dailyGift:"الصندوق اليومي",dailyGiftText:"افتح هديتك اليومية واجمع مكافأة.",openGift:"افتح الهدية",giftClaimed:"لقد فتحت هديتك اليوم! عد غداً.",giftWon:"مفاجأة رائعة! حصلت على 5 نجوم و20 نقطة خبرة.",badgesTitle:"شارات الإنجاز",dailyChallenge:"تحدّي اليوم",dailyChallengeText:"تعلّم حرفين جديدين اليوم لتحصل على نقاط خبرة إضافية.",recentActivity:"آخر إنجازاتك",noActivity:"ابدأ اللعب لتظهر إنجازاتك هنا.",badgeFirst:"أول خطوة",badgeLetters:"جامع الحروف",badgeRescue:"منقذ ميدو",badgeQuiz:"بطل الاستماع",badgeLocked:"لم تُفتح بعد",levelPrefix:"المستوى",xpNext:"حتى المستوى التالي",challengeDone:"أحسنت! أنهيت تحدّي اليوم.",activityLetter:"تعلّم حرفاً",activityRescue:"أنقذ ميدو",activityListen:"تحدّي الاستماع",activityGift:"هدية يومية"
});
Object.assign(TEXT.en,{
 navExam:"Final Exam",examTitle:"Final Assessment",examIntro:"Answer ten questions to show what you learned on your letters adventure.",examStudentLabel:"Student name on certificate",examReady:"Are you ready to show your skills?",examReadyText:"The exam has ten mixed questions about Arabic letters and words.",examStart:"Start exam",examRestart:"Retake exam",examCorrect:"Correct answer! Well done.",examWrong:"Not quite. Keep trying!",examPassed:"Congratulations! You passed the exam.",examFailed:"Good effort! You need 8 correct answers to earn the certificate.",examScore:"Score",examDate:"Completion date",examCertificateTitle:"Letters Adventure Certificate",examCertificateSub:"This certifies that",examCertificateBody:"has successfully completed the final assessment",examAward:"Certificate of Achievement",printCertificate:"Print / Save PDF",examNeedName:"Please enter the student's name first.",examSaved:"The exam result was saved to the student's record.",examAttempt:"Final exam",navGame:"Rescue Mido",navFind:"Listen & Find",navTeacher:"Teacher Dashboard",chaseEyebrow:"Adventure & Challenge",chaseTitle:"Rescue Mido from the Cat!",chaseDesc:"Answer letter questions to help Mido reach his home.",playNow:"Play now",mouseHome:"Mido's home",readyQuestion:"Are you ready?",chaseStart:"Help Mido escape by choosing the right answer!",startRescue:"Start rescue",restart:"Play again",correctAnswer:"Correct! Mido is closer to home.",wrongAnswer:"Try again! Listen to the letter name.",rescueWon:"Amazing! Mido made it home safely. You're a hero!",teacherEyebrow:"Teacher space",teacherTitle:"Teacher Dashboard",teacherDesc:"Add students, track progress, and choose practice levels.",localDashboard:"Local management",studentNameLabel:"Student name",studentNamePlaceholder:"Enter student name",levelLabel:"Level",beginner:"Beginner",intermediate:"Intermediate",advanced:"Advanced",addStudent:"+ Add student",totalStudents:"Total students",classLetters:"Mastered letters (selected student)",classStars:"Stars (selected student)",searchStudents:"Search students...",chooseStudent:"Choose student",noStudents:"No students yet",emptyStudents:"Add your first student to track progress.",studentReport:"Student report",selectStudentHint:"Select a student to view progress and learned letters.",privacyNote:"Note: This version stores data on this device only. A server and database are required to sync school data across devices.",studentAdded:"Student added successfully.",nameRequired:"Please enter the student's name first.",deleteStudent:"Delete student",confirmDelete:"Would you like to delete this student?",noStudentSelected:"No student selected",masteredLetters:"Mastered letters",progress:"Progress",remove:"Delete",select:"View",levelBeginner:"Beginner",levelIntermediate:"Intermediate",levelAdvanced:"Advanced",emptyMastery:"No letters mastered yet. Encourage the student to start learning!",
 findEyebrow:"Listen & focus game",findTitle:"Listen and Find the Letter",findDesc:"Listen to the letter name, then choose it from the options.",quickGame:"Quick challenge",pressListen:"Press listen to hear the letter name",listenNow:"Listen now",startChallenge:"Start challenge",correctFind:"Well done! That is the right letter.",wrongFind:"Not this time. Try again!",findDone:"You completed the challenge! Great work.",rewardEyebrow:"Your achievements",myTreasure:"Explorer's treasure",experience:"Experience points XP",levelOne:"Level 1 · Little Explorer",dailyGift:"Daily surprise box",dailyGiftText:"Open your daily gift and collect a reward.",openGift:"Open gift",giftClaimed:"You have opened today's gift. Come back tomorrow!",giftWon:"Wonderful surprise! You earned 5 stars and 20 XP.",badgesTitle:"Achievement badges",dailyChallenge:"Daily challenge",dailyChallengeText:"Learn two new letters today to earn bonus XP.",recentActivity:"Recent activity",noActivity:"Start playing and your achievements will appear here.",badgeFirst:"First step",badgeLetters:"Letter collector",badgeRescue:"Mido's rescuer",badgeQuiz:"Listening hero",badgeLocked:"Not unlocked yet",levelPrefix:"Level",xpNext:"to next level",challengeDone:"Well done! Today's challenge is complete.",activityLetter:"Learned a letter",activityRescue:"Rescued Mido",activityListen:"Listening challenge",activityGift:"Daily gift"
});

function t(key){return TEXT[language][key] || TEXT.ar[key] || key;}
function showMessage(title,message){const d=$("#infoDialog");$("#dialogTitle").textContent=title;$("#dialogText").textContent=message;if(d.showModal)d.showModal();else alert(`${title}\n${message}`);}
function saveProgress(){localStorage.setItem("lettersAdventureProgress",JSON.stringify(playerProgress));syncCurrentStudent();renderRewards();}
function addActivity(key){playerProgress.activity.unshift({key,date:todayKey()});playerProgress.activity=playerProgress.activity.slice(0,6);}
function awardXP(amount,key){playerProgress.xp+=amount;addActivity(key);saveProgress();}
function renderRewards(){
 const xp=playerProgress.xp||0,level=Math.floor(xp/100)+1,within=xp%100;
 $("#xpValue").textContent=`${xp} XP`;$("#xpBar").style.width=within+"%";
 $("#levelCaption").textContent=`${t("levelPrefix")} ${level} · ${language==="ar"?"مستكشف صغير":"Little Explorer"} · ${100-within} ${t("xpNext")}`;
 const claimed=localStorage.getItem(giftStorageKey())===todayKey();$("#claimDaily").disabled=claimed;$("#claimDaily").textContent=claimed?t("giftClaimed"):t("openGift");$("#dailyStatus").textContent=claimed?t("giftClaimed"):"";
 const count=playerProgress.challengeDate===todayKey()?playerProgress.learnedToday||0:0;
 $("#dailyChallengeProgress").textContent=`${Math.min(count,2)} / 2`;$("#dailyChallengeBar").style.width=Math.min(count,2)/2*100+"%";$("#challengeStatus").textContent=count>=2?t("challengeDone"):"";
 const badges=[{ok:learned.size>=1,icon:"🌱",key:"badgeFirst"},{ok:learned.size>=5,icon:"🔤",key:"badgeLetters"},{ok:(playerProgress.rescues||0)>=1,icon:"🐭",key:"badgeRescue"},{ok:(playerProgress.listenWins||0)>=1,icon:"🎧",key:"badgeQuiz"}];
 $("#badgeGrid").innerHTML=badges.map(b=>`<div class="achievement ${b.ok?"unlocked":"locked"}"><span>${b.icon}</span><b>${t(b.key)}</b><small>${b.ok?"✓":t("badgeLocked")}</small></div>`).join("");
 $("#activityList").innerHTML=playerProgress.activity.length?playerProgress.activity.map(a=>`<li>${t(a.key)} <small>${a.date}</small></li>`).join(""):`<li>${t("noActivity")}</li>`;
}

function applyLanguage(){
 document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";
 $$("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(TEXT[language][key])el.innerHTML=TEXT[language][key];});
 $$("[data-i18n-placeholder]").forEach(el=>{el.placeholder=TEXT[language][el.dataset.i18nPlaceholder]||"";});
 $("#languageToggle").textContent=language==="ar"?"EN":"عربي";
 $("#languageToggle").setAttribute("aria-label",language==="ar"?"Switch to English":"التبديل إلى العربية");
 $("#letterCount").textContent=`${learned.size} / 28`;
 renderLetters();renderDetail();renderVowels();renderStories();renderRewards();if(typeof renderTeacher==="function")renderTeacher();
}
function speakArabic(text){
 if(!("speechSynthesis" in window)){showMessage(t("welcome"),t("speechUnavailable"));return;}
 window.speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(text);utterance.lang="ar-SA";utterance.rate=.78;utterance.pitch=1.05;
 const voices=window.speechSynthesis.getVoices();const arabicVoice=voices.find(v=>v.lang&&v.lang.toLowerCase().startsWith("ar"));if(arabicVoice)utterance.voice=arabicVoice;
 window.speechSynthesis.speak(utterance);
}
function speakStory(story){
 const text=story.body[language];
 if(!("speechSynthesis" in window)){showMessage(t("welcome"),t("speechUnavailable"));return;}
 window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=language==="ar"?"ar-SA":"en-US";u.rate=.88;window.speechSynthesis.speak(u);
}
function renderLetters(){
 const query=$("#letterSearch").value.trim().toLowerCase();
 const grid=$("#letterGrid");grid.innerHTML="";
 const filtered=DATA.letters.filter(item=>{
  const hay=[item.char,item.name.ar,item.name.en,item.word.ar,item.word.en].join(" ").toLowerCase();
  return hay.includes(query);
 });
 filtered.forEach(item=>{
  const btn=document.createElement("button");btn.type="button";btn.className="letter-tile"+(selectedLetter.char===item.char?" selected":"")+(learned.has(item.char)?" learned":"");
  btn.setAttribute("aria-label",`${item.name.ar} / ${item.name.en}`);
  btn.innerHTML=`<strong lang="ar" dir="rtl">${item.char}</strong>${picSvg(item.char,"tile-pic")}`;btn.setAttribute("aria-label",item.word[language]);
  btn.addEventListener("click",()=>{selectedLetter=item;renderLetters();renderDetail();});
  grid.appendChild(btn);
 });
 if(!filtered.length)grid.innerHTML=`<p class="story-empty">${t("noResults")}</p>`;
}
function renderDetail(){
 const item=selectedLetter;$("#detailLetter").textContent=item.char;$("#detailPic").innerHTML=picSvg(item.char);$("#detailName").textContent=item.word.ar;$("#detailNameEn").textContent=item.word.en;{const sb=$("#playScene");const has=!!(window.LETTER_SCENES&&LETTER_SCENES[item.char]);sb.hidden=!has;if(has)$("#sceneLabel").textContent=item.char==="ح"?(language==="en"?"Watch: Hot!":"شاهد: حار!"):(language==="en"?"Watch: Snoring":"شاهد: الشخير");}
 $("#detailWord").textContent=item.word.ar;$("#detailWordEn").textContent=item.word.en;
 $("#markLearned").disabled=learned.has(item.char);$("#markLearned").style.opacity=learned.has(item.char)?".65":"1";
}
function renderVowels(){
 $("#vowelGrid").innerHTML=DATA.vowels.map(v=>`<article class="vowel-card"><strong lang="ar" dir="rtl">ب${v.mark}</strong><b>${v.name[language]}</b><small>${v.guide[language]}</small><button type="button" class="vowel-speak" data-sample="${v.sample}">${language==="ar"?"استمع":"Listen"} 🔊</button></article>`).join("");
 $$(".vowel-speak").forEach(btn=>btn.addEventListener("click",()=>speakArabic(btn.dataset.sample)));
}
function renderStories(){
 $("#storyGrid").innerHTML=DATA.stories.map(story=>`<article class="story-card"><div class="story-art-mini" aria-hidden="true">${story.letter}</div><h3>${story.title[language]}</h3><p>${story.body[language]}</p><div class="story-words">${story.words.map(w=>`<span>${w[language]}</span>`).join("")}</div><div class="story-actions"><button type="button" data-story="${story.id}">🔊 ${t("readStory")}</button><button type="button" data-story-letter="${story.letter}">${language==="ar"?"تعلّم الحرف":"Learn letter"} ${story.letter}</button></div></article>`).join("");
 $$("[data-story]").forEach(btn=>btn.addEventListener("click",()=>speakStory(DATA.stories.find(s=>s.id===btn.dataset.story))));
 $$("[data-story-letter]").forEach(btn=>btn.addEventListener("click",()=>{selectedLetter=DATA.letters.find(x=>x.char===btn.dataset.storyLetter);renderLetters();renderDetail();$("#learn").scrollIntoView({behavior:"smooth"});}));
}
$("#languageToggle").addEventListener("click",()=>{language=language==="ar"?"en":"ar";// Listening challenge: five rounds, adaptive option count by selected student's level.
let findRound=0,findScore=0,findTarget=null,findActive=false,findLocked=false;
function speakLetterName(item){if(!("speechSynthesis" in window)){showMessage(t("welcome"),t("speechUnavailable"));return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(item.name.ar);u.lang="ar-SA";u.rate=.78;speechSynthesis.speak(u);}
function nextFindQuestion(){if(findRound>=5){finishFind();return;}findLocked=false;const count=activeStudent()?.level==="advanced"?6:activeStudent()?.level==="intermediate"?5:4;const target=DATA.letters[Math.floor(Math.random()*DATA.letters.length)];findTarget=target;const opts=[target,...DATA.letters.filter(x=>x.char!==target.char).sort(()=>Math.random()-.5).slice(0,count-1)].sort(()=>Math.random()-.5);$("#findPrompt").textContent=language==="ar"?"استمع جيداً، ما اسم الحرف؟":"Listen carefully. Which letter is it?";$("#findOptions").innerHTML=opts.map(o=>`<button type="button" class="find-option" data-find="${o.char}" lang="ar">${o.char}</button>`).join("");$$(".find-option").forEach(b=>b.addEventListener("click",()=>answerFind(b)));$("#findRoundText").textContent=`${findRound} / 5`;$("#findScore").textContent=findScore;$("#findProgress").style.width=findRound/5*100+"%";$("#findFeedback").textContent="";}
function answerFind(btn){if(findLocked||!findActive)return;if(btn.dataset.find===findTarget.char){findLocked=true;findRound++;findScore++;btn.classList.add("correct");$$(".find-option").forEach(b=>b.disabled=true);$("#findFeedback").textContent=t("correctFind");$("#findScore").textContent=findScore;$("#findRoundText").textContent=`${findRound} / 5`;$("#findProgress").style.width=findRound/5*100+"%";if(findRound===5)setTimeout(finishFind,500);else setTimeout(nextFindQuestion,650);}else{btn.disabled=true;btn.classList.add("wrong");$("#findFeedback").textContent=t("wrongFind");}}
function finishFind(){findActive=false;$("#findPrompt").textContent=t("findDone");$("#findOptions").innerHTML="";$("#findFeedback").textContent=`${findScore} / 5 ★`;if(findScore===5){stars+=2;playerProgress.xp=(playerProgress.xp||0)+25;playerProgress.listenWins=(playerProgress.listenWins||0)+1;addActivity("activityListen");localStorage.setItem("lettersAdventureStars",String(stars));$("#starCount").textContent=stars;saveProgress();}}
$("#startFind").addEventListener("click",()=>{findRound=0;findScore=0;findActive=true;$("#listenTarget").disabled=false;nextFindQuestion();});
$("#listenTarget").addEventListener("click",()=>{if(findTarget)speakLetterName(findTarget);else showMessage(t("findTitle"),t("pressListen"));});
$("#resetFind").addEventListener("click",()=>{findActive=false;findRound=0;findScore=0;findTarget=null;$("#findPrompt").textContent=t("pressListen");$("#findOptions").innerHTML="";$("#findFeedback").textContent="";$("#findRoundText").textContent="0 / 5";$("#findScore").textContent="0";$("#findProgress").style.width="0%";});
$("#claimDaily").addEventListener("click",()=>{if(localStorage.getItem(giftStorageKey())===todayKey())return;localStorage.setItem(giftStorageKey(),todayKey());stars+=5;playerProgress.xp=(playerProgress.xp||0)+20;addActivity("activityGift");localStorage.setItem("lettersAdventureStars",String(stars));$("#starCount").textContent=stars;saveProgress();showMessage(t("dailyGift"),t("giftWon"));});


// Phase 6: final bilingual assessment, certificate and teacher record.
let examQuestions=[],examIndex=0,examScore=0,examActive=false,examLocked=false;
function shuffleItems(items){return [...items].sort(()=>Math.random()-.5);}
function buildExam(){return shuffleItems(DATA.letters).slice(0,10).map((item,i)=>{const isWord=i%2===1;const prompt=isWord?(language==="ar"?`ما الحرف الأول في كلمة «${item.word.ar}»؟`:`Which letter starts the word “${item.word.en}”?`):(language==="ar"?`استمع إلى اسم الحرف «${item.name.ar}»، ثم اختر شكله.`:`Listen to “${item.name.en}”, then choose its shape.`);return {item,prompt,options:shuffleItems([item,...shuffleItems(DATA.letters.filter(x=>x.char!==item.char)).slice(0,3)])};});}
function renderExamQuestion(){if(examIndex>=examQuestions.length){finishExam();return;}examLocked=false;const q=examQuestions[examIndex];$("#examCounter").textContent=`${examIndex+1} / 10`;$("#examScoreLive").textContent=`★ ${examScore}`;$("#examProgress").style.width=(examIndex/10*100)+"%";$("#examQuestion").innerHTML=`<h3>${escapeText(q.prompt)}</h3>${examIndex%2===0?`<button type="button" class="exam-listen" id="examListen">🔊 ${language==="ar"?"استمع":"Listen"}</button>`:""}`;$("#examOptions").innerHTML=q.options.map(o=>`<button type="button" class="exam-option" data-exam-letter="${o.char}" lang="ar">${o.char}</button>`).join("");$$("[data-exam-letter]").forEach(btn=>btn.addEventListener("click",()=>answerExam(btn)));const listen=$("#examListen");if(listen)listen.addEventListener("click",()=>speakLetterName(q.item));$("#examFeedback").textContent="";}
function startExam(){const name=$("#examStudentName").value.trim()||(activeStudent()?.name||"");if(!name){$("#examStudentName").focus();$("#examFeedback").textContent=t("examNeedName");return;}$("#examStudentName").value=name;$("#certificate").hidden=true;$("#certificateActions").hidden=true;examQuestions=buildExam();examIndex=0;examScore=0;examActive=true;$("#startExam").disabled=true;renderExamQuestion();}
function answerExam(btn){if(!examActive||examLocked)return;const correct=btn.dataset.examLetter===examQuestions[examIndex].item.char;examLocked=true;if(correct){examScore++;btn.classList.add("correct");$("#examFeedback").textContent=t("examCorrect");}else{btn.classList.add("wrong");$("#examFeedback").textContent=t("examWrong");const right=$(`[data-exam-letter="${examQuestions[examIndex].item.char}"]`);if(right)right.classList.add("correct");}$$("[data-exam-letter]").forEach(b=>b.disabled=true);$("#examScoreLive").textContent=`★ ${examScore}`;setTimeout(()=>{examIndex++;renderExamQuestion();},450);}
function finishExam(){examActive=false;$("#startExam").disabled=false;$("#examCounter").textContent="10 / 10";$("#examProgress").style.width="100%";$("#examOptions").innerHTML="";const name=$("#examStudentName").value.trim();const passed=examScore>=8;const date=new Intl.DateTimeFormat(language==="ar"?"ar-EG":"en-GB",{year:"numeric",month:"long",day:"numeric"}).format(new Date());const result={id:"exam-"+Date.now(),name,score:examScore,total:10,percent:examScore*10,passed,dateISO:todayKey(),date};const st=students.find(x=>x.id===activeStudentId&&x.name===name);if(st){st.examResults=Array.isArray(st.examResults)?st.examResults:[];st.examResults.unshift(result);st.examResults=st.examResults.slice(0,20);saveStudents();renderTeacher();}if(passed){$("#certificate").hidden=false;$("#certificate").innerHTML=`<div class="certificate-inner"><div class="certificate-stars">✦ ✧ ✦</div><div class="certificate-brand">${language==="ar"?"رحلة الحروف":"Letters Adventure"}</div><h2>${t("examCertificateTitle")}</h2><p>${t("examCertificateSub")}</p><h3 class="certificate-name">${escapeText(name)}</h3><p>${t("examCertificateBody")}</p><div class="certificate-score">${t("examScore")}: ${examScore} / 10 · ${examScore*10}%</div><div class="certificate-footer"><span>${t("examDate")}: ${date}</span><span>${t("examAward")}</span></div><div class="certificate-seal">★</div></div>`;$("#certificateActions").hidden=false;$("#examFeedback").textContent=t("examPassed");playerProgress.xp=(playerProgress.xp||0)+40;addActivity("examAttempt");saveProgress();}else{$("#certificate").hidden=true;$("#certificateActions").hidden=true;$("#examFeedback").textContent=t("examFailed");}}
$("#startExam").addEventListener("click",startExam);
$("#restartExam").addEventListener("click",()=>{examActive=false;examIndex=0;examScore=0;$("#startExam").disabled=false;$("#examCounter").textContent="0 / 10";$("#examScoreLive").textContent="★ 0";$("#examProgress").style.width="0%";$("#examQuestion").innerHTML=`<h3>${t("examReady")}</h3><p>${t("examReadyText")}</p>`;$("#examOptions").innerHTML="";$("#examFeedback").textContent="";$("#certificate").hidden=true;$("#certificateActions").hidden=true;});
$("#printCertificate").addEventListener("click",()=>{document.body.classList.add("printing-certificate");window.print();document.body.classList.remove("printing-certificate");});

applyLanguage();
renderRewards();});
$("#letterSearch").addEventListener("input",renderLetters);
$$(".filter-button").forEach(btn=>btn.addEventListener("click",()=>{$$(".filter-button").forEach(b=>b.classList.toggle("active",b===btn));if(btn.dataset.filter==="vowels")$("#vowelPanel").scrollIntoView({behavior:"smooth",block:"center"});else $("#letterGrid").scrollIntoView({behavior:"smooth",block:"center"});}));
$("#playScene").addEventListener("click",()=>openScene(selectedLetter.char,language));
$("#playLetter").addEventListener("click",()=>speakLetterWord(selectedLetter));
$("#markLearned").addEventListener("click",()=>{
 if(learned.has(selectedLetter.char)){showMessage(t("welcome"),t("alreadyLearned"));return;}
 learned.add(selectedLetter.char);stars+=1;
 if(playerProgress.challengeDate!==todayKey()){playerProgress.challengeDate=todayKey();playerProgress.learnedToday=0;}playerProgress.learnedToday=(playerProgress.learnedToday||0)+1;
 playerProgress.xp=(playerProgress.xp||0)+10;addActivity("activityLetter");
 if(playerProgress.learnedToday===2&&playerProgress.challengeRewardDate!==todayKey()){playerProgress.xp+=15;playerProgress.challengeRewardDate=todayKey();}localStorage.setItem("lettersAdventureLearned",JSON.stringify([...learned]));localStorage.setItem("lettersAdventureStars",String(stars));syncCurrentStudent();renderRewards();localStorage.setItem("lettersAdventureProgress",JSON.stringify(playerProgress));
 $("#starCount").textContent=stars;$("#letterCount").textContent=`${learned.size} / 28`;renderLetters();renderDetail();showMessage(t("welcome"),t("learned"));
});
$("#starCount").textContent=stars;$("#letterCount").textContent=`${learned.size} / 28`;
$("#closeDialog").addEventListener("click",()=>$("#infoDialog").close());$("#dialogOkay").addEventListener("click",()=>$("#infoDialog").close());
$("#infoDialog").addEventListener("click",e=>{if(e.target===$("#infoDialog"))$("#infoDialog").close();});
$("#startJourney").addEventListener("click",()=>$("#learn").scrollIntoView({behavior:"smooth"}));
$("#howItWorks").addEventListener("click",()=>showMessage(t("welcome"),t("howText")));
$("#profileButton").addEventListener("click",()=>showMessage(t("profile"),`${stars} ★`));
const menuToggle=$("#menuToggle"),nav=$(".top-nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
const motionLabels={
 cat:{walk:{ar:"سامي يتمشّى لاستكشاف الحديقة!",en:"Sami is walking around the garden!"},jump:{ar:"يا لها من قفزة رائعة يا سامي!",en:"What a wonderful jump, Sami!"},sleep:{ar:"سامي يأخذ قسطاً من الراحة.",en:"Sami is taking a little nap."}},
 mouse:{walk:{ar:"ميدو يتمشّى بهدوء.",en:"Mido is taking a little walk."},run:{ar:"ميدو ينطلق بسرعة نحو المغامرة!",en:"Mido is racing into the adventure!"},hide:{ar:"ميدو يختبئ بذكاء.",en:"Mido is hiding cleverly."}}
};
$$("[data-character][data-motion]").forEach(button=>button.addEventListener("click",()=>{
 const {character,motion}=button.dataset,image=$(`.${character}-character`);
 image.classList.remove("walk","jump","sleep","run","hide");void image.offsetWidth;image.classList.add(motion);
 button.parentElement.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===button));
 $("#characterNote").textContent=motionLabels[character][motion][language];
 if(motion!=="sleep")image.addEventListener("animationend",()=>image.classList.remove(motion),{once:true});
}));

// Teacher dashboard: local student profiles and individual progress
const STUDENTS_KEY="lettersAdventureStudents";
let students=JSON.parse(localStorage.getItem(STUDENTS_KEY)||"[]");
let activeStudentId=localStorage.getItem("lettersAdventureActiveStudent")||"";
const saveStudents=()=>localStorage.setItem(STUDENTS_KEY,JSON.stringify(students));
const activeStudent=()=>students.find(x=>x.id===activeStudentId);
function syncCurrentStudent(){
 const student=activeStudent();if(!student)return;
 student.learned=[...learned];student.stars=stars;student.progress=JSON.parse(JSON.stringify(playerProgress));saveStudents();renderTeacher();
}
function levelLabel(level){return t(level==="beginner"?"levelBeginner":level==="intermediate"?"levelIntermediate":"levelAdvanced");}
function renderTeacher(){
 $("#totalStudents").textContent=students.length;
 const select=$("#studentSelect"),current=activeStudentId;
 select.innerHTML=students.length?students.map(st=>`<option value="${st.id}">${escapeText(st.name)}</option>`).join(""):`<option value="">${t("noStudents")}</option>`;
 select.value=students.some(st=>st.id===current)?current:"";
 const chosen=activeStudent();
 $("#studentMastered").textContent=`${chosen?chosen.learned.length:0} / 28`;
 $("#studentStars").textContent=chosen?chosen.stars:0;
 const query=$("#studentSearch").value.trim().toLowerCase();
 const shown=students.filter(st=>st.name.toLowerCase().includes(query));
 $("#studentList").innerHTML=shown.length?shown.map(st=>`<div class="student-row ${st.id===activeStudentId?"selected":""}"><span class="student-avatar">${escapeText(st.name.slice(0,1))}</span><span class="student-meta"><strong>${escapeText(st.name)}</strong><small>${levelLabel(st.level)} · ${st.learned.length}/28 · ${st.stars} ★</small></span><button type="button" data-view-student="${st.id}">${t("select")}</button></div>`).join(""):`<p class="story-empty">${students.length?t("noResults"):t("emptyStudents")}</p>`;
 if(chosen){
  const percent=Math.round(chosen.learned.length/28*100);
  $("#studentDetail").innerHTML=`<h3>${t("studentReport")}: ${escapeText(chosen.name)}</h3><p>${t("progress")}: ${percent}% · ${levelLabel(chosen.level)} · ${chosen.stars} ★ · ${(chosen.progress&&chosen.progress.xp)||0} XP</p><div class="chase-progress"><span style="width:${percent}%"></span></div><b>${t("masteredLetters")}</b><div class="mastery-letters">${chosen.learned.length?chosen.learned.map(ch=>`<span lang="ar">${ch}</span>`).join(""):`<p>${t("emptyMastery")}</p>`}</div><h4>${language==="ar"?"نتائج الاختبارات":"Exam results"}</h4><div class="exam-history">${(chosen.examResults||[]).length?chosen.examResults.map(r=>`<div><strong>${escapeText(r.name)}</strong><span>${r.score}/10 · ${r.percent}%</span><b class="${r.passed?"pass":"fail"}">${r.passed?(language==="ar"?"ناجح":"Passed"):(language==="ar"?"يحتاج إلى مراجعة":"Needs practice")}</b><small>${escapeText(r.date||r.dateISO||"")}</small></div>`).join(""):`<p>${language==="ar"?"لا توجد نتائج اختبارات بعد.":"No exam results yet."}</p>`}</div><div class="student-actions"><button type="button" id="saveStudentProgress">${language==="ar"?"حفظ التقدم الحالي":"Save current progress"}</button><button type="button" class="danger" id="deleteActiveStudent">${t("remove")}</button></div>`;
  $("#saveStudentProgress").addEventListener("click",()=>{syncCurrentStudent();showMessage(t("studentReport"),t("studentAdded"));});
  $("#deleteActiveStudent").addEventListener("click",deleteActiveStudent);
 }else{$("#studentDetail").innerHTML=`<h3>${t("studentReport")}</h3><p>${t("selectStudentHint")}</p>`;}
 $$("[data-view-student]").forEach(btn=>btn.addEventListener("click",()=>selectStudent(btn.dataset.viewStudent)));
}
function escapeText(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function selectStudent(id){
 const st=students.find(x=>x.id===id);if(!st)return;
 activeStudentId=id;localStorage.setItem("lettersAdventureActiveStudent",id);
 learned=new Set(st.learned||[]);stars=st.stars||0;playerProgress=st.progress||{xp:0,activity:[],learnedToday:0,challengeDate:""};localStorage.setItem("lettersAdventureProgress",JSON.stringify(playerProgress));
 localStorage.setItem("lettersAdventureLearned",JSON.stringify([...learned]));localStorage.setItem("lettersAdventureStars",String(stars));
 $("#starCount").textContent=stars;$("#letterCount").textContent=`${learned.size} / 28`;renderLetters();renderDetail();renderTeacher();renderRewards();
}
function deleteActiveStudent(){
 const st=activeStudent();if(!st)return;
 if(!confirm(t("confirmDelete")))return;
 students=students.filter(x=>x.id!==activeStudentId);activeStudentId="";localStorage.removeItem("lettersAdventureActiveStudent");saveStudents();renderTeacher();
}
$("#addStudent").addEventListener("click",()=>{
 const name=$("#studentName").value.trim();if(!name){showMessage(t("teacherTitle"),t("nameRequired"));$("#studentName").focus();return;}
 const st={id:"student-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),name,level:$("#studentLevel").value,learned:students.length?[]:[...learned],stars:students.length?0:stars,progress:students.length?{xp:0,activity:[],learnedToday:0,challengeDate:""}:JSON.parse(JSON.stringify(playerProgress))};
 students.push(st);saveStudents();$("#studentName").value="";selectStudent(st.id);showMessage(t("teacherTitle"),t("studentAdded"));
});
$("#studentSelect").addEventListener("change",e=>{if(e.target.value)selectStudent(e.target.value);});
$("#studentSearch").addEventListener("input",renderTeacher);
$("#studentName").addEventListener("keydown",e=>{if(e.key==="Enter")$("#addStudent").click();});

// Five-question rescue game. Arabic letter names are used as prompts in both UI languages.
let chaseRound=0,chasePoints=0,chaseActive=false,chaseAnswered=false,chaseTarget=null,chaseTotal=5;
function randomLetters(exclude=[]){
 const available=DATA.letters.filter(x=>!exclude.includes(x.char));
 const target=available[Math.floor(Math.random()*available.length)]||DATA.letters[0];
 const distractors=DATA.letters.filter(x=>x.char!==target.char).sort(()=>Math.random()-.5).slice(0,3);
 return {target,options:[target,...distractors].sort(()=>Math.random()-.5)};
}
function updateChaseScene(){
 const mouse=$("#chaseMouse"),cat=$("#chaseCat");
 const mousePercent=8+(chaseRound/chaseTotal)*65,catPercent=4+(chaseRound/chaseTotal)*28;
 mouse.style.left=mousePercent+"%";cat.style.left=catPercent+"%";
 $("#chaseProgress").style.width=(chaseRound/chaseTotal*100)+"%";
 $("#chaseProgressText").textContent=`${chaseRound} / ${chaseTotal}`;$("#chaseScore").textContent=chasePoints;
}
function nextChaseQuestion(){
 if(chaseRound>=chaseTotal){finishChase();return;}
 chaseAnswered=false;const q=randomLetters();chaseTarget=q.target;
 $("#chaseQuestion").innerHTML=`<span class="eyebrow">${language==="ar"?"اعثر على الحرف":"Find the letter"}</span><h3>${language==="ar"?"أين حرف":"Find"} <strong lang="ar">${q.target.char}</strong>؟ <small>(${q.target.name.ar} / ${q.target.name.en})</small></h3>`;
 $("#chaseOptions").innerHTML=q.options.map(o=>`<button class="chase-option" type="button" data-answer="${o.char}" lang="ar">${o.char}</button>`).join("");
 $$(".chase-option").forEach(btn=>btn.addEventListener("click",()=>answerChase(btn)));
 $("#chaseFeedback").textContent="";
}
function answerChase(btn){
 if(chaseAnswered||!chaseActive)return;
 if(btn.dataset.answer===chaseTarget.char){
  chaseAnswered=true;chaseRound++;chasePoints++;btn.classList.add("correct");
  $$(".chase-option").forEach(b=>b.disabled=true);
  $("#chaseFeedback").textContent=t("correctAnswer");updateChaseScene();
  if(chaseRound>=chaseTotal){setTimeout(finishChase,650);}else setTimeout(nextChaseQuestion,850);
 }else{
  btn.classList.add("wrong");btn.disabled=true;$("#chaseFeedback").textContent=t("wrongAnswer");
 }
}
function finishChase(){
 chaseActive=false;$("#chaseOptions").innerHTML="";
 $("#chaseQuestion").innerHTML=`<span class="eyebrow">${language==="ar"?"مهمة ناجحة":"Mission complete"}</span><h3>${t("rescueWon")}</h3>`;
 $("#chaseFeedback").textContent=`${chasePoints} / ${chaseTotal} ★`;
 $("#startChase").textContent=language==="ar"?"العب مرة أخرى":"Play again";
 if(chasePoints===chaseTotal){stars+=3;playerProgress.xp=(playerProgress.xp||0)+30;playerProgress.rescues=(playerProgress.rescues||0)+1;addActivity("activityRescue");localStorage.setItem("lettersAdventureStars",String(stars));$("#starCount").textContent=stars;saveProgress();}
}
function startChase(){
 chaseRound=0;chasePoints=0;chaseTotal=activeStudent()?.level==="advanced"?10:activeStudent()?.level==="intermediate"?8:5;chaseActive=true;updateChaseScene();$("#startChase").textContent=language==="ar"?"جارية المغامرة...":"Adventure in progress";nextChaseQuestion();
}
$("#startChase").addEventListener("click",startChase);
$("#resetChase").addEventListener("click",()=>{chaseActive=false;chaseRound=0;chasePoints=0;updateChaseScene();$("#chaseQuestion").innerHTML=`<span class="eyebrow">${t("readyQuestion")}</span><h3>${t("chaseStart")}</h3>`;$("#chaseOptions").innerHTML="";$("#chaseFeedback").textContent="";$("#startChase").textContent=t("startRescue");});

// Listening challenge: five rounds, adaptive option count by selected student's level.
let findRound=0,findScore=0,findTarget=null,findActive=false,findLocked=false;
function speakLetterName(item){if(!("speechSynthesis" in window)){showMessage(t("welcome"),t("speechUnavailable"));return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(item.name.ar);u.lang="ar-SA";u.rate=.78;speechSynthesis.speak(u);}
function nextFindQuestion(){if(findRound>=5){finishFind();return;}findLocked=false;const count=activeStudent()?.level==="advanced"?6:activeStudent()?.level==="intermediate"?5:4;const target=DATA.letters[Math.floor(Math.random()*DATA.letters.length)];findTarget=target;const opts=[target,...DATA.letters.filter(x=>x.char!==target.char).sort(()=>Math.random()-.5).slice(0,count-1)].sort(()=>Math.random()-.5);$("#findPrompt").textContent=language==="ar"?"استمع جيداً، ما اسم الحرف؟":"Listen carefully. Which letter is it?";$("#findOptions").innerHTML=opts.map(o=>`<button type="button" class="find-option" data-find="${o.char}" lang="ar">${o.char}</button>`).join("");$$(".find-option").forEach(b=>b.addEventListener("click",()=>answerFind(b)));$("#findRoundText").textContent=`${findRound} / 5`;$("#findScore").textContent=findScore;$("#findProgress").style.width=findRound/5*100+"%";$("#findFeedback").textContent="";}
function answerFind(btn){if(findLocked||!findActive)return;if(btn.dataset.find===findTarget.char){findLocked=true;findRound++;findScore++;btn.classList.add("correct");$$(".find-option").forEach(b=>b.disabled=true);$("#findFeedback").textContent=t("correctFind");$("#findScore").textContent=findScore;$("#findRoundText").textContent=`${findRound} / 5`;$("#findProgress").style.width=findRound/5*100+"%";if(findRound===5)setTimeout(finishFind,500);else setTimeout(nextFindQuestion,650);}else{btn.disabled=true;btn.classList.add("wrong");$("#findFeedback").textContent=t("wrongFind");}}
function finishFind(){findActive=false;$("#findPrompt").textContent=t("findDone");$("#findOptions").innerHTML="";$("#findFeedback").textContent=`${findScore} / 5 ★`;if(findScore===5){stars+=2;playerProgress.xp=(playerProgress.xp||0)+25;playerProgress.listenWins=(playerProgress.listenWins||0)+1;addActivity("activityListen");localStorage.setItem("lettersAdventureStars",String(stars));$("#starCount").textContent=stars;saveProgress();}}
$("#startFind").addEventListener("click",()=>{findRound=0;findScore=0;findActive=true;$("#listenTarget").disabled=false;nextFindQuestion();});
$("#listenTarget").addEventListener("click",()=>{if(findTarget)speakLetterName(findTarget);else showMessage(t("findTitle"),t("pressListen"));});
$("#resetFind").addEventListener("click",()=>{findActive=false;findRound=0;findScore=0;findTarget=null;$("#findPrompt").textContent=t("pressListen");$("#findOptions").innerHTML="";$("#findFeedback").textContent="";$("#findRoundText").textContent="0 / 5";$("#findScore").textContent="0";$("#findProgress").style.width="0%";});
$("#claimDaily").addEventListener("click",()=>{if(localStorage.getItem(giftStorageKey())===todayKey())return;localStorage.setItem(giftStorageKey(),todayKey());stars+=5;playerProgress.xp=(playerProgress.xp||0)+20;addActivity("activityGift");localStorage.setItem("lettersAdventureStars",String(stars));$("#starCount").textContent=stars;saveProgress();showMessage(t("dailyGift"),t("giftWon"));});

applyLanguage();
renderRewards();
