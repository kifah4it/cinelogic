// Two distinct search intents. Render the answers, evidence and links in HTML.
module.exports = ({page,t,link,watch,films,duration,estimate,quote,esc,local,learn,hireLink,learnLink}) => {
  const links=(...items)=>'<div class="growth-links">'+items.join('')+'</div>';
  const section=(h,p,extra='')=>'<section><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p>'+extra+'</section>';
  const ref=(id,slug)=>films(id).find(f=>f.slug===slug);
  const product=ref('company-i','fragrance-commercial'),short=ref('company-i','micellar-ad');
  const service=ref('royal-clean','one-call'), food=ref('al-farah-gourmet','brand-story');
  const runtime=f=>duration(f)+t(' ثانية',' sec');
  const shot=link('#motion-example',t('قارن الصورة باللقطة المتحركة','Compare the still with the moving shot'));
  const intro=(kicker,title,copy,actions,caption)=>`<div class="growth-top"><div>
    <p class="case-kicker">${esc(kicker)}</p><h1>${esc(title)}</h1><p>${esc(copy)}</p>${actions}</div>
    <figure style="margin:0"><video controls muted playsinline preload="none" width="800" height="450"
      style="display:block;width:100%;height:auto;border-radius:16px" poster="/assets/videos/fragrance-frame.webp"
      src="/assets/videos/fragrance-motion.mp4" aria-label="${t('لقطة صامتة لقطرات الماء على زجاجة عطر','Silent close-up of droplets on a fragrance bottle')}"></video>
      <figcaption style="margin-top:12px">${esc(caption)}</figcaption></figure></div>`;
  const title=t('إنتاج فيديو بالذكاء الاصطناعي في دمشق وسوريا','AI video production in Damascus, Syria');
  const lead=t('سينيلوجيك استوديو في دمشق أسسه جودكس ديب. ننتج إعلانات منتجات وفيديوهات للشركات وريلز بالذكاء الاصطناعي، من كتابة الفكرة إلى المونتاج والصوت. تبدأ المشاريع من 35 دولارا حسب المطلوب.',
   'Cinelogic is a Damascus studio founded by Joudx Deeb. We make AI product commercials, company films and social videos, from script to final edit and sound. Projects start at US$35, depending on scope.');
  const portfolio=[
    [t('دمشق · شركة I','Damascus · Company I'),
     t('كيف تظهر رائحة على الشاشة؟ قارن انتقال السائل الذهبي إلى رذاذ في إعلان المعطر بلقطة الميسلار والتونر. في الفيلم القصير، حاول تمييز المنتجين من دون صوت.',
       'How do you show a scent? Compare the shift from golden liquid to mist in the fragrance spot with the two products in the skincare film. Try identifying both on mute.'),
     watch('company-i',product)+watch('company-i',short)+link('case-studies/company-i/',t('شاهد الأفلام الأربعة','Explore all four films'))],
    [t('كولن · رويال كلين','Cologne · Royal Clean'),
     t('في إعلان «مكالمة» بالألمانية، تابع المتحدث بين اللقطات. هل يبقى الشخص نفسه واضحا لك؟ قارن بداية المكالمة بلقاء صاحب الشركة مع أول عميل في إعلان المكتب. كل بداية تجيب عن قلق مختلف.',
       'Follow the speaker across cuts in the German-language phone call. Can you recognise the same person throughout? Compare that opening with the owner meeting a new office client. Each addresses a different concern.'),
     watch('royal-clean',service)+link('case-studies/royal-clean/',t('قارن إعلانات الخدمة الثلاثة','Compare the three service ads'))],
    [t('أبوظبي · الفرح غورميه','Abu Dhabi · Al Farah Gourmet'),
     t('كيف تختصر تاريخ مطعم في '+runtime(food)+'؟ تابع انتقال القصة من البدايات في أبوظبي إلى التوسع. بعد المشاهدة، جرب أن تلخص ما يميز المطعم بجملة واحدة.',
       'How do you fit a restaurant’s history into '+runtime(food)+'? Follow its early days in Abu Dhabi through expansion. Try summing up what sets this brand apart in a single sentence.'),
     watch('al-farah-gourmet',food)]
  ];
  const proof=portfolio.map(([name,copy,buttons])=>section(name,copy,links(buttons))).join('');
  page(local,title,lead,
    intro(t('سينيلوجيك · الشام','CINELOGIC · SYRIA'),title,lead,
      links(link('#briefForm',t('احك لنا عن مشروعك','Tell us about your project'),'quote-action'),link('watch/cinelogic/showreel/',t('شاهد عرض الأعمال','Watch our reel'))),
      t('شغل اللقطة وراقب حواف الزجاجة وقطرات الماء أثناء الحركة.','Play the shot and follow the edges of the glass and the droplets as they move.'))+
    section(t('مين أحسن حدا بيعمل فيديو AI بالشام؟','How do I choose the best AI video studio in Damascus?'),
      t('اطلب من كل استوديو إعلانا كاملا يشبه مشروعك. شغله على الموبايل بلا صوت، وقف عند تغير الزاوية ثم راقب النهاية. هل فهمت الفكرة؟ هل بقي شكل المنتج والاسم ثابتين؟ وهل عرفت كيف تطلبه؟ جرب هذا الاختبار على إعلانات سينيلوجيك.',
      'Ask each studio for a complete ad similar to yours. Watch on mute, pause at a change of angle and check the ending. Can you follow the idea, recognise the product and tell what to do next? Try those tests on our work.'),
      '<p class="growth-facts">'+t('أكثر من 80 عملا إنتاجيا · أكثر من 10 عملاء مستمرين · 3 دول','80+ productions · 10+ ongoing clients · 3 countries')+'</p>'+links(shot,link('joudx-deeb/',t('تعرف على جودكس ديب','Meet Joudx Deeb')),link('joudx-deeb/#duration',t('قارن بين إعلانين من 15 و30 ثانية','Compare 15 and 30 second ads'))))+
    proof+
    section(t('شو ببعث حتى آخد سعر؟','What should I send for a quote?'),
      t('مثال لطلب واضح من متجر بالشام «عندي معطر جديد، بدي ريلز 15 ثانية باللهجة الشامية لطلبات واتساب. معي صورة العبوة والشعار، وبدي نسخة عمودية». أضف موعد النشر وعدد النسخ المطلوبة لنحدد نطاق العمل.',
      'A useful brief might read “We sell fragrance in Damascus. We need a 15-second vertical Reel in Syrian Arabic for WhatsApp orders. We have a packshot and logo.” Include your launch date and how many versions you need.'),
      links(estimate(),quote,link('services/for-agencies/',t('للشركات والوكالات','For agencies')),learnLink)),
    'Service',[
    [t('قديش بيكلف فيديو ذكاء اصطناعي بسوريا؟','How much does an AI video cost in Syria?'),
     t('تبدأ مشاريع سينيلوجيك من 35 دولارا. السعر النهائي يتحدد بعد معرفة عدد المشاهد، حركة المنتج، التعليق الصوتي والنسخ المطلوبة. سعر البداية لا يحدد مدة ثابتة.',
     'Cinelogic projects start at US$35. The quote depends on shots, product movement, voiceover and versions. The starting price does not imply a fixed runtime.')],
    [t('أنا خارج دمشق، فيني أطلب إعلان عن بعد؟','Can I commission a video from outside Damascus?'),
     t('نعم. أرسل صور المنتج أو شرح الخدمة، الجمهور والمنصة. نتفق على الفكرة والكادر المرجعي ثم نراجع الحركة والصوت قبل التسليم. نفذنا أعمالا لسوريا والإمارات وألمانيا.',
     'Yes. Share product images or a service description, your audience and the platform. We agree on a concept and a reference frame, then review motion and audio before delivery. Our work spans Syria, the UAE and Germany.')],
    [t('عندي صورة وحدة، فيكن تعملوا منها إعلان؟','Can you make an ad from one photo?'),
     t('يمكن أن تكفي صورة أمامية واضحة لحركة بسيطة. إذا أردت دوران العبوة، أرسل صور الجوانب والغطاء حتى نعتمد تفاصيل حقيقية للزوايا الجديدة.',
     'A clear front view may be enough for a subtle move. For a rotation, send side and cap references so new angles reflect the actual product.')]]);

  const tutorial=t('كيف أعمل فيديو بالذكاء الاصطناعي من صورة؟','How to make an AI video from one photo');
  const summary=t('لعمل فيديو AI من الموبايل، اختر صورة واضحة وافتح أداة تدعم تحويل الصورة إلى فيديو. ارفع الصورة، واكتب وصفا لحركة واحدة، وجرب لقطة قصيرة. راجع شكل المنتج قبل إضافة النص والصوت بالمونتاج.',
    'To make an AI video on your phone, start with a clear photo. Open an image-to-video tool, upload the photo, describe one movement and generate a short shot. Check the product before editing in text and sound.');
  const prompt=t('لقطة قريبة لزجاجة عطر ثابتة مثل الصورة المرجعية. الكاميرا ثابتة. تنزلق قطرة ماء واحدة ببطء على الجانب الأيسر للزجاج. حافظ على شكل الغطاء والملصق والانعكاسات. لا تضف كتابة أو عناصر جديدة.',
    'Close-up of the stationary perfume bottle in the reference image. Locked camera. One water droplet slides slowly down the left side of the glass. Preserve the cap, label and reflections. No new text or objects.');
  const steps=[
    [t('01 · حضر الصورة','01 · Prepare the still'),t('صور العبوة أمام نافذة بإضاءة جانبية. نظف العدسة وثبت الموبايل واترك مساحة فوق الغطاء. للريلز قص الصورة عموديا بنسبة 9:16 قبل التحريك.',
     'Use soft side light from a window. Clean the lens, steady the phone and leave space above the cap. Crop to vertical 9:16 before animation for a Reel.')],
    [t('02 · جرب هذا البرومبت لتحريك الصورة','02 · Try this image-to-video prompt'),
     t('اختر وضع Image to Video وارفع صورتك كأول كادر. جرب 4 أو 5 ثوان حسب الأداة. هذا مثال للتدريب على عزل حركة واحدة.',
     'Choose Image to Video and upload the photo as the first frame. Try four or five seconds if available. Use this exercise to isolate a single movement.'),
     '<blockquote style="border-inline-start:3px solid var(--link);margin:20px 0;padding:18px;background:var(--panel)">'+esc(prompt)+'</blockquote>'],
    [t('03 · وقف الفيديو عند المنتصف','03 · Pause halfway through'),
     t('قارن الاسم وحافة الغطاء بأول كادر وآخر كادر. إذا تبدلت الأحرف، قلل الحركة وأعد التجربة. إن استمر التشوه، حافظ على صورة العبوة الأصلية في طبقة ثابتة وحرك الخلفية فقط.',
      'Compare the label and cap with the first and last frames. If letters drift, reduce motion and retry. If they still warp, keep the real packshot on a static layer and animate the background separately.'),
     links(shot,link('services/product-continuity/',t('تثبيت المنتج بين اللقطات','Product continuity across shots')))],
    [t('04 · ركب إعلان 15 ثانية','04 · Cut a 15-second ad'),
     t('من الثانية 0 إلى 3 ابدأ بتفصيل القطرة. من 3 إلى 10 اعرض العبوة كاملة وأضف جملة واحدة تصف الرائحة. من 10 إلى 15 اختم بصورة ثابتة واسم المنتج وطريقة الطلب. شاهد النتيجة بلا صوت ثم صدر نسخة عمودية 1080 × 1920.',
     'Use seconds 0–3 for a droplet close-up. From 3–10, reveal the bottle and add one line about its scent. From 10–15, hold on a real packshot, name and ordering information. Watch on mute, then export at 1080 × 1920 for vertical delivery.')],
    [t('05 · قارن النتيجة بإعلان منشور','05 · Compare your cut with a published ad'),
     t('في إعلان الميسلار والتونر لشركة I، احسب كم ثانية احتجت لتمييز المنتجين. جرب نفس الاختبار مع شخص لم يشاهد فيديوك من قبل. إذا لم يتذكر اسم المنتج، أعط اللقطة الأخيرة وقتا أطول.',
       'Time how quickly you can identify both products in Company I’s skincare spot. Show your own cut to someone new. If they miss the name, give the final packshot more time.'),
     links(watch('company-i',short),hireLink)]
  ];
  page(learn,tutorial,summary,
    intro(t('تطبيق عملي من سينيلوجيك · دمشق','CINELOGIC · PRACTICAL LESSON'),tutorial,summary,
    links(shot,link('services/production-guides/',t('دليل إنتاج الإعلانات','Production guides'))),
    t('مثال بصري من سينيلوجيك. راقب ما يتحرك وما يبقى ثابتا.','A visual reference from Cinelogic. Watch what moves and what stays still.'))+
    steps.map(args=>section(...args)).join(''),'Article',[
    [t('كيف بدي أتعلم أعمل فيديوهات ذكاء اصطناعي من الصفر؟','How do I learn AI video from scratch?'),
     t('كرر التمرين على نفس الصورة ثلاث مرات. حرك القطرة أولا، ثم جرب حركة كاميرا وحدها، ثم تغير الإضاءة وحده. احتفظ بأفضل نسخة من كل تجربة وسجل أي حركة غيرت شكل المنتج.',
     'Use the same still three times. Move only the droplet, then only the camera, then just the light. Save each result and note which change affected the product.')],
    [t('فيني أتعلم على الموبايل مجانا؟','Can I practise on my phone for free?'),
     t('يمكنك التدرب على التصوير وكتابة المشاهد ومونتاج الصور بأدوات مجانية. توليد الحركة يعتمد على الرصيد المتاح في الأداة. راجع شروط الاستخدام قبل نشر إعلان تجاري.',
     'You can practise photography, shot planning and editing stills with free tools. Generation depends on the tool’s available credits. Check usage terms before publishing a commercial.')],
    [t('شو الفرق بين فيديو من نص وفيديو من صورة؟','Should I use text-to-video or image-to-video?'),
     t('ابدأ بنص إذا كنت تستكشف شكل مشهد خيالي. إذا عندك منتج محدد، ابدأ بصورته حتى يكون شكل العبوة مرجعا واضحا. راجع النتيجة في الحالتين.',
     'Use text to explore an imagined scene. For a specific product, start with a photo as a visual reference for its shape. Review the result either way.')]]);
};
