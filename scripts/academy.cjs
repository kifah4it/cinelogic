// Static teaching material and film examples. Price enquiries for training are separate.
module.exports = ({page, t, link, watch, films, duration, esc, base, hireLink, learnLink}) => {
  const product='learn/product-animation/', person='learn/character-consistency/';
  const hub=link('learn/',t('تعلم صناعة فيديو AI','Learn AI filmmaking'));
  const coaching=link('training/',t('تدريب خاص مع جودكس ديب','Private coaching with Joudx Deeb'));
  const director=link('joudx-deeb/',t('شاهد أعمال جودكس ديب','Explore Joudx Deeb’s work'));
  const topics=[t('من صورة إلى فيديو','Still to video'),t('تحريك منتج','Product motion'),t('ثبات الشخصية','Character consistency')];
  const links=(...items)=>`<div class="growth-links">${items.join('')}</div>`;
  const section=(h,p,more='')=>`<section><h2>${esc(h)}</h2><p>${esc(p)}</p>${more}</section>`;
  const start=(label,h,p,actions,art)=>`<div class="growth-top"><div><p class="case-kicker">${label}</p><h1>${h}</h1><p>${p}</p>${actions}</div>${art}</div>`;
  const cards=items=>`<ol class="takes">${items.map(([mark,h,p,a])=>`<li><small dir="ltr">${mark}</small><h3>${h}</h3><p>${p}</p>${a||''}</li>`).join('')}</ol>`;
  const play=t('راقب قطرات الماء على الزجاج في هذه اللقطة الصامتة من عرض الاستوديو.','Watch the droplets on the glass in this silent shot from the studio reel.');
  const frame='/assets/videos/fragrance-frame.webp';
  const video=`<figure class="take"><video id="lesson-clip" width="800" height="450" preload="none" muted playsinline controls poster="${frame}" src="/assets/videos/fragrance-motion.mp4" aria-label="${play}"></video><figcaption>${play}</figcaption></figure>`;
  const sample=(id,slug)=>watch(id,films(id).find(f=>f.slug===slug));
  const style=`<style>
  .takes{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;padding:0;margin:24px 0}
  .takes li,.cue{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:clamp(16px,2.3vw,28px)}
  .takes li{display:flex;align-items:flex-start;flex-direction:column}.takes li small,.take figcaption,.takes li a,.cue a{color:var(--link)}
  .takes li small{letter-spacing:.09em;font-weight:700}.takes h3{font-size:1.25rem;margin:12px 0 0;line-height:1.45}
  .takes li a{display:flex;align-items:center;min-height:44px;margin-top:auto;text-underline-offset:5px}
  .take{margin:0;min-width:0}.take video,.take img{display:block;width:100%;height:auto;border-radius:14px}.take figcaption{font-size:.97rem;margin-top:12px}
  .take-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin:20px 0}
  .cue{margin:16px 0;border-inline-start:4px solid var(--link);font-size:1.1rem;line-height:1.8}
  .cues{display:flex;flex-wrap:wrap;gap:10px}.cues[hidden]{display:none}.cues button{font:inherit;cursor:pointer;min-height:46px;background:var(--panel);color:var(--text);border-radius:10px;border:1px solid var(--link);padding:6px 14px}
  .cues button:hover,.cues button[aria-pressed=true]{background:#efb678;color:#111}
  @media(max-width:680px){.take-pair{grid-template-columns:1fr}}
  </style>`;
  const exercise=(h,text)=>`<section><h2>${h}</h2><blockquote class="cue">${esc(text)}</blockquote></section>`;
  const topicLinks=[learnLink, link(product,t('جرب تحريك العبوة','Try the bottle exercise')),link(person,t('طبق تمرين الاستمرارية','Practice matching cuts'))];
  const title=t('كيف أتعلم صناعة فيديوهات الذكاء الاصطناعي من الصفر؟','How to make your first AI video');
  const intro=t('ابدأ بصورة تملك حق استخدامها وفكرة يمكن فهمها بلا صوت. اختر حركة كاميرا واحدة، وقارن أول لقطة بآخرها على هاتفك. اجمع ثلاث لقطات قصيرة لتصنع إعلانا تجريبيا من 15 ثانية.','Start with a photo you have permission to use and an idea that works on mute. Choose one camera move. Compare the first and last frames on your phone, then cut three shots into a 15-second practice ad.');
  page('learn/',title,intro,
    start(t('سينيلوجيك · دروس مجانية','CINELOGIC · FREE LESSONS'),title,intro,links(link('services/learn-ai-video/',t('ابدأ من صورة واحدة','Start with one photo'),'quote-action'),coaching),video)+
    section(t('تمرين اليوم · إعلان عطر في 15 ثانية','Today’s exercise · A 15-second fragrance ad'),
      t('صور زجاجة قرب نافذة. ضعها أمام خلفية هادئة واترك مساحة بجانبها للنص. استخدم اللقطات التالية كمخطط للمونتاج.','Photograph a bottle by a window against a plain background. Leave room for a line of copy. Use this shot list to plan the edit.'),
      cards([
        ['00–03',topics[0],t('ابدأ بلقطة قريبة للغطاء. هل يستطيع المشاهد معرفة ما يراه من دون تعليق؟','Open tight on the cap. Can someone tell what they are looking at without narration?'),topicLinks[0]],
        ['03–10',topics[1],t('اقترب من العبوة ببطء. أوقف الفيديو عند منتصف الحركة وتحقق من الاسم والحواف.','Push in slowly on the bottle. Pause halfway and check the lettering and edges.'),topicLinks[1]],
        ['10–15',t('لقطة الطلب','Closing shot'),t('عد للصورة الأصلية وأضف في المونتاج «اطلب عينتك». تأكد أن النص مقروء على شاشة الهاتف.','Return to the original photo and add “Request a sample” in the edit. Check legibility on your phone.'),sample('company-i','micellar-ad')]
      ]))+
    section(t('وإذا كان في الإعلان شخص؟','What if the film follows a person?'),t('جرب مشهد مكالمة. انتقل من لقطة واسعة إلى قريبة وراقب اليد التي تحمل الهاتف واتجاه النظرة.','Try a phone call. Cut from a wide shot to a close-up and check the hand holding the phone and the direction of the gaze.'),links(topicLinks[2],director))+
    section(t('شو الخطوة التالية؟','Where do I go next?'),t('اختر التدريب إذا أردت تنفيذ اللقطات بنفسك ومراجعتها مع المخرج. لمشروع تجاري جاهز للتسليم، شاهد طريقة عمل الاستوديو في دمشق.','Choose coaching to make the shots yourself and review them with the director. For a finished commercial, see how the Damascus studio handles production.'),links(coaching,hireLink)),
    'CollectionPage',[
      [t('فيني أتعلم فيديو AI بالموبايل؟','Can I learn AI video on a phone?'),t('نعم. صور منتجا بإضاءة ثابتة، وجرب حركة واحدة بأداة تدعم تحويل الصورة إلى فيديو على هاتفك. احتفظ بالصورة الأصلية لتراجع النتيجة.','Yes. Photograph a product under steady light and use a mobile image-to-video tool for a single move. Keep the original photo for comparison.')],
      [t('هل أحتاج اشتراكا للبدء؟','Do I need a subscription to start?'),t('يمكنك تخطيط اللقطات وتجربة المونتاج من صورك ومشاهدة الأمثلة هنا مجانا. توليد مشاهد جديدة يعتمد على شروط الأداة ورصيدك فيها.','You can plan shots, edit your own photos and study the examples here for free. Generating new footage depends on the tool and your available credits.')]
    ],style);

  const head=t('كيف أحرك صورة منتج بالذكاء الاصطناعي وأحافظ على شكل العبوة؟','How to animate a product photo and keep the label intact');
  const lead=t('ثبت العبوة وحرك الكاميرا ببطء نحوها. قارن شكل الغطاء وحدود الزجاج والكتابة بالصورة المرجعية في بداية اللقطة ووسطها ونهايتها. إذا تغير حرف واحد، استبعد الجزء المشوه.','Keep the bottle still and move the camera slowly towards it. Compare the cap, glass outline and lettering with the reference at the start, middle and end. Cut any frames with distorted text.');
  const cues=[t('البداية','Start'),t('المنتصف','Middle'),t('النهاية','End')];
  page(product,head,lead,
    `<p class="case-kicker">${topics[1]} · 01</p><h1>${head}</h1><p>${lead}</p>
    <div class="take-pair"><figure class="take"><img width="800" height="450" src="${frame}" alt="${t('زجاجة عطر مغطاة بقطرات ماء','A fragrance bottle covered in water droplets')}"><figcaption>${t('الكادر الأول للمقارنة','Opening frame for comparison')}</figcaption></figure>${video}</div>
    <div class="cues" hidden>${cues.map((s,n)=>`<button type="button" aria-controls="lesson-clip" data-cue="${n/2}">${s}</button>`).join('')}</div><p id="cue-note" role="status"></p>`+
    section(t('كيف تفحص اللقطة؟','How to inspect the shot'),t('اختر المنتصف وراقب انحناء الزجاج، ثم قارن اتجاه الضوء في النهاية. تحرك الانعكاس طبيعي مع حركة الكاميرا. ابحث عن انكسار مفاجئ في الحافة أو تغير في شكل الزجاجة.','Pause in the middle and trace the curve of the glass. Check the light at the end. A reflection can move with the camera. Look for an abrupt kink in the contour or a change in the shape of the bottle.'))+
    exercise(t('جرب هذا الوصف مع صورة عبوتك','Try this prompt with your packshot'),t('لقطة واحدة مدتها أربع ثوان. العبوة ثابتة على سطح داكن. تقترب الكاميرا ببطء وبخط مستقيم. تبقى كتابة الملصق والغطاء وحواف الزجاج كما في الصورة. إضاءة جانبية ثابتة، بلا دوران أو قص.','One continuous four-second shot. The bottle stands still on a dark surface. The camera pushes slowly straight forward. Preserve the exact label, cap and glass edges in the reference. Fixed side lighting, no rotation or cuts.'))+
    section(t('من تمرين الحركة إلى إعلان كامل','From a camera move to a commercial'),t('في إعلان معطر شركة I، تتبع انتقال السائل إلى رذاذ. في التونر، لاحظ الوقت المتاح لقراءة العبوة. أي لقطة تختار لو كان هدفك تعريف المشتري بالاسم؟','In the Company I fragrance film, follow the liquid turning to mist. In the toner film, time how long the bottle is readable. Which shot would you choose to introduce a name?'),links(sample('company-i','fragrance-commercial'),sample('company-i','toner-ad'),link('case-studies/company-i/',t('قارن أفلام شركة I','Compare Company I films')),hub,coaching)),
    'Article',[
      [t('شو بعمل إذا تغير الشعار؟','What if the logo changes?'),t('قصر الحركة وجرب ثانية. إذا بقي التشوه، ثبت صورة العبوة الأصلية في طبقة منفصلة وحرك الخلفية وحدها، ثم راجع الحواف على شاشة كبيرة.','Shorten the move and try again. If distortion persists, keep the original packshot on a separate layer, animate just the background and inspect the edges on a larger screen.')],
      [t('هل صورة واحدة تكفي لدوران كامل؟','Is one photo enough for a full rotation?'),t('الصورة الأمامية لا تعرض ظهر العبوة. للدوران الدقيق، جهز صور الجوانب والخلفية أو استخدم تصويرا حقيقيا للمنتج.','A front view does not show the back. For an accurate turn, supply side and back views or film the real product.')]
    ],style);
  const characterTitle=t('كيف أحافظ على نفس الشخصية بين لقطات فيديو AI؟','How to keep a character consistent across AI video shots');
  const characterLead=t('اعتمد صورة مرجعية واحدة للشخصية، واكتب تفاصيل الشعر والملابس والإضاءة واليد التي تحمل الهاتف. كرر هذه التفاصيل في كل لقطة وغير حجم الكادر وحده أولا. شاهد آخر كادر من كل لقطة بجانب أول كادر من التالية.','Choose one character reference. Record the hair, clothing, lighting and hand holding the phone. Reuse those details, changing only the framing at first. Compare each final frame with the first frame of the next shot.');
  page(person,characterTitle,characterLead,
    `<p class="case-kicker">${topics[2]} · 02</p><h1>${characterTitle}</h1><p>${characterLead}</p>`+
    exercise(t('بطاقة شخصية لتمرين المكالمة','Continuity card for a phone call'),t('شخصية خيالية بشعر قصير وقميص أزرق داكن. هاتف أسود في اليد اليمنى، ضوء نافذة من يسار الكادر، النظرة نحو يمين الشاشة. استخدم مرجعا تملك حق استخدامه.','A fictional character with short hair and a navy shirt. Black phone in the right hand. Window light from frame left. Eyeline towards screen right. Use a reference you have permission to use.'))+
    section(t('ثلاث لقطات لمكالمة واحدة','One call in three shots'),t('ابق على الجهة نفسها من خط النظر. في كل انتقال راقب تفصيلا مختلفا.','Keep the camera on the same side of the eyeline. Check one detail at each cut.'),
      cards([
        ['01',t('لقطة واسعة','Wide'),t('تبدأ المكالمة قرب النافذة. سجل مكان الهاتف بالنسبة للأذن ولون الكم.','Start the call beside the window. Note the position of the phone against the ear and the sleeve colour.')],
        ['02',t('لقطة قريبة','Close-up'),t('تظهر ردة الفعل. هل بقي اتجاه الضوء على الخد نفسه؟ راقب خط الشعر والياقة.','Show a reaction. Is the same cheek lit? Check the hairline and collar.')],
        ['03',t('لقطة متوسطة','Medium'),t('تنتهي المكالمة. ابدأ من وضع اليد في نهاية اللقطة الثانية، ثم أنزل الهاتف.','End the call. Match the final hand position of shot two, then lower the phone.')]
      ]))+
    section(t('اختبر عينك مع رويال كلين','Study the Royal Clean edit'),t('شاهد إعلان المكالمة بالألمانية من دون صوت. توقف عند كل قطع وابحث عن تفصيل يربط اللقطتين. أعد المشاهدة مع الصوت ولاحظ كيف يستمر الحوار. بطاقة التمرين أعلاه لشخصية خيالية.','Watch the German-language phone spot on mute. Pause at each cut and find a detail linking the shots. Play it again with audio and listen to how the dialogue carries across cuts. The practice character above is fictional.'),links(sample('royal-clean','one-call'),link('case-studies/royal-clean/',t('قارن إعلانات رويال كلين','Compare the Royal Clean spots')),hub,coaching)),
    'Article',[
      [t('إذا تغير الوجه، شو بغير بالوصف؟','What if the face changes?'),t('ارجع إلى المرجع نفسه وقلل زاوية الالتفات. جرب حركة واحدة في لقطة أقصر. راجع العينين وخط الشعر قبل إعادة تركيب المشهد.','Reuse the same reference and reduce the head turn. Try one action in a shorter shot. Check the eyes and hairline before recutting.')],
      [t('هل تكرار النص وحده يضمن ثبات الشخصية؟','Does repeating a prompt guarantee continuity?'),t('لا. استخدم مرجعا بصريا عندما تسمح الأداة، ثم راجع اللقطات بجانب بعضها. أعد اللقطة التي تكسر الاستمرارية أو اقطع قبل ظهور الخطأ.','No. Use a visual reference where supported, then review shots side by side. Redo the mismatched shot or cut before the error.')]
    ],style);

  const training=t('تدريب خاص على صناعة فيديو AI مع جودكس ديب','Private AI video training with Joudx Deeb');
  const overview=t('تتعلم بالتطبيق مع جودكس ديب، مؤسس سينيلوجيك ومديرها الإبداعي في دمشق. تختار منتجا أو فكرة، تنفذ اللقطات بنفسك، وتراجع معه أخطاء الحركة والمونتاج. للمبتدئ نقترح 3 إلى 4 جلسات حسب مستواه وهدفه.','Work directly with Joudx Deeb, founder and creative director of Cinelogic in Damascus. Pick a product or idea, make the shots yourself and review motion and editing with him. A suggested beginner plan spans three to four sessions, adjusted to your level and goal.');
  const goal=(label,msg)=>`<a href="https://wa.me/963994412211?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer" class="quote-action">${label}</a>`;
  const ask=goal(t('استفسر عن التدريب عبر واتساب','Ask about training on WhatsApp'),t('مرحبا جودكس، بدي أتعلم صناعة فيديو AI من الصفر. شو المواعيد المتاحة وتكلفة التدريب الخاص؟','Hi Joudx, I am new to AI video. What are the fees and available dates for private coaching?'));
  page('training/',training,overview,
    start(t('سينيلوجيك · تدريب فردي','CINELOGIC · ONE-TO-ONE'),training,overview,links(ask,director),video)+
    section(t('شو رح أشتغل بإيدي؟','What will I make?'),t('الهدف من التمرين نسخة قصيرة قابلة للمراجعة على الهاتف. نحدد معك ما تحتاجه قبل أول جلسة.','The exercise aims for a short cut that you can review on a phone. Agree on the materials and scope before starting.'),
      cards([
        ['01',t('فكرة وكادر','Concept and frame'),t('اكتب فكرة من سطر وحدد من سيشاهدها. جهز صورة مرجعية واختبر تكوينها عموديا.','Write a one-line concept for a specific viewer. Prepare a reference and test a vertical composition.'),topicLinks[0]],
        ['02',t('حركة ومراجعة','Motion and review'),t('نفذ نسختين من الحركة وقارن التفاصيل. احفظ الوصف الذي أعطاك أنظف نتيجة.','Make two variations of one camera move. Compare details and save the more effective prompt.'),topicLinks[1]],
        ['03',t('مونتاج وصوت','Edit and sound'),t('اجمع اللقطات، استمع للإيقاع وراجع وضوح الرسالة على الهاتف مع الصوت وبدونه.','Assemble the shots, check the rhythm and review the message on mobile with and without sound.'),topicLinks[2]]
      ]))+
    section(t('جلسة رابعة عند الحاجة','An optional fourth session'),t('نخصصها لمشكلة في مشروعك مثل تغير شكل العبوة أو اختلاف الوجه بين اللقطات. اختر هدفك لفتح استفسار جاهز يمكنك تعديله في واتساب قبل الإرسال.','Focus on one issue in your own work, such as a shifting label or a changing face. Choose a goal to open a WhatsApp enquiry you can edit before sending.'),
      links(goal(topics[1],t('مرحبا جودكس، بدي تدريب خاص على تحريك المنتجات والحفاظ على العبوة. شو التكلفة والمواعيد؟','Hi Joudx, I want private coaching on product motion and label accuracy. What are the fees and dates?')),goal(topics[2],t('مرحبا جودكس، بدي تدريب خاص على ثبات الشخصية بين اللقطات. شو التكلفة والمواعيد؟','Hi Joudx, I want private coaching on character continuity. What are the fees and dates?')),hub)),
    'Service',[
      [t('كم تكلفة التدريب الخاص؟','How much does private coaching cost?'),t('نتفق على التكلفة والمواعيد حسب مستواك والتمرين المطلوب قبل الحجز. أسعار إنتاج الإعلانات منفصلة عن التدريب. قد تحتاج أدوات التوليد إلى رصيد خاص بك.','Agree on fees and dates before booking, based on your level and exercise. Commercial production is priced separately. Generation tools may require your own credits.')],
      [t('شو بجهز قبل التدريب؟','What should I prepare?'),t('جهز صورة يحق لك استخدامها، وفكرة في جملة، واذكر إذا كنت تعمل على الهاتف أو الكمبيوتر. إن كانت لديك تجربة سابقة، اختر لقطة واحدة لمراجعتها.','Bring a photo you may use, a one-sentence idea and the type of device you work on. If you have tried video generation, choose a shot to review.')]
    ],style);
  function compare(id,ff){
    const items=id==='company-i' ? [
      ['micellar-ad',t('أريد إظهار منتجين بسرعة','Introduce two products quickly'),t('جرب قراءة اسمي العبوتين من دون صوت.','Try reading both labels on mute.')],
      ['fragrance-commercial',t('أريد إبراز طريقة الاستخدام','Show how the product works'),t('تتبع انتقال السائل إلى رذاذ.','Follow the liquid as it turns to mist.')]
    ] : [
      ['one-call',t('أريد مكالمة من عميل جديد','Invite a first call'),t('راقب كيف تبدأ القصة من سؤال على الهاتف.','Notice how the story opens with a phone enquiry.')],
      ['after-renovation',t('أريد شرح متى يحتاجني العميل','Show when the service matters'),t('حدد ما يحتاجه البيت بعد انتهاء الترميم.','Identify what the home needs after renovation.')]
    ];
    return `<section><h2>${t('أي مثال أقرب لهدفك؟','Which example matches your goal?')}</h2>${items.map(([slug,h,p])=>{
      const film=ff.find(f=>f.slug===slug);
      return `<details><summary style="cursor:pointer;min-height:48px;padding-block:10px;color:var(--link)">${h}</summary><p>${p}</p>${links(link('watch/'+id+'/'+slug+'/',t('شاهد المثال','Watch example')+' · '+duration(film)+t(' ثانية',' sec')))}</details>`;
    }).join('')}${links(topicLinks[id==='company-i'?1:2])}</section>`;
  }
  return {hub,coaching,compare};
};
