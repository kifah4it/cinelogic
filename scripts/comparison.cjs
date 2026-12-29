// The same localized questions feed the rendered copy and the FAQ graph in growth.cjs.
module.exports = function comparison({t, page, link, esc}) {
  const title=t('تكلفة إنتاج إعلان بالذكاء الاصطناعي مقابل التصوير التقليدي في 2026',
    'AI Commercial Video Production vs. Traditional Filming: Cost & Time Comparison (2026)');
  const intro=t(
    'تبدأ مشاريع سينيلوجيك من 35 دولارا. وللتخطيط، قد تتراوح ميزانية التصوير التقليدي بين 1,500 و5,000 دولار حسب الطاقم والموقع. اختر الذكاء الاصطناعي لتجربة أفكار متعددة من صور منتجك، واختر التصوير الحقيقي عندما يحتاج المشتري إلى رؤية الأداء الفعلي. قارن العروض بعد توحيد عدد اللقطات والنسخ والتعديلات وموعد التسليم النهائي المطلوب.',
    'Cinelogic projects start at $35. For planning, a traditional shoot might cost $1,500 to $5,000 depending on crew and location. Choose AI to test creative directions using product photos. Choose filming when buyers need to see real performance. Compare quotes using the same shots, formats, revisions and final delivery deadline.');
  const desc=t('قارن سعر إعلان AI من 35 دولارا بتصوير تقليدي بميزانية افتراضية من 1,500 إلى 5,000 دولار. تعرف على مدة التنفيذ ودقة العبوة وخطط لميزانيتك.',
    'Compare AI projects starting at $35 with a $1,500–$5,000 filming scenario. Explore timelines, revisions and product accuracy, then plan your budget.');
  const rows=[
    [t('التكلفة','Cost'),t('من 35 دولارا للمشروع لدى سينيلوجيك.','From $35 per project at Cinelogic.'),
     t('1,500 إلى 5,000 دولار كميزانية افتراضية.','A sample budget of $1,500–$5,000.')],
    [t('المدة','Time'),t('قد تكفي بضعة أيام لفكرة بسيطة بصور جاهزة بعد اعتمادها.','A simple concept with approved photos may take a few days.'),
     t('من أسبوع إلى ثلاثة في المثال الأمريكي أدناه، حسب جدول التصوير.','One to three weeks in the US example below, subject to scheduling.')],
    [t('المرونة','Revisions'),t('يمكن تجربة خلفيات مختلفة. تغيير حركة اليد قد يستدعي توليد اللقطة من جديد.','Test new backgrounds easily. Changing a hand movement may require regenerating the shot.'),
     t('يسهل تعديل المونتاج. زاوية غير مصورة قد تحتاج إلى يوم تصوير إضافي.','Recut existing footage easily. A missing angle may require another shoot.')],
    [t('ثبات المنتج','Product accuracy'),t('قد تتغير الحروف والأبعاد. طابق كل لقطة مع الصورة الأصلية.','Lettering and proportions can drift. Check each shot against the original photo.'),
     t('تسجل الكاميرا العبوة الحقيقية. راجع اللون والانعكاسات على الملصق.','The camera records the real package. Check color and glare on the label.')]
  ];
  const faqs=[
    [t('هل يشمل سعر 35 دولارا إعلانا مدته 30 ثانية؟','Does $35 cover a 30-second ad?'),
     t('35 دولارا هو سعر البداية للمشروع. نحدد التكلفة بعد مراجعة عدد اللقطات وحركتها والصوت والمقاسات المطلوبة.','The $35 starting price applies per project. We quote after reviewing the shot count, movement, audio and delivery formats.')],
    [t('أي طريقة أسرع لإطلاق منتج؟','Which approach is faster for a product launch?'),
     t('إذا كانت صور العبوة جاهزة فقد يوفر الذكاء الاصطناعي وقت تجهيز الموقع. أما إن كنت تملك لقطات حقيقية معتمدة، فقد يكون مونتاجها أسرع من توليد مشاهد جديدة.','AI can save setup time when packaging photos are ready. Editing approved footage you already own may be faster than generating new scenes.')],
    [t('كيف أحافظ على دقة الشعار والنص؟','How do I keep logos and labels accurate?'),
     t('أرسل صورة أمامية واضحة وملف الشعار. اعتمد لقطة ثابتة أولا ثم راجع النص والحجم في كل مشهد. استخدم الصورة الأصلية في اللقطات القريبة عند الحاجة.','Provide a front-facing photo and the logo file. Approve a still first, then review text and scale in every scene. Use the original photo in close-ups when necessary.')],
    [t('ماذا أرسل لمقارنة عرضين؟','What should I send to compare two quotes?'),
     t('أرسل المرجع نفسه مع مدة الإعلان وعدد اللقطات والمنصات واللغات والموعد. اطلب توضيح عدد التعديلات وتكلفة الموسيقى والممثلين وحقوق الاستخدام.','Send both teams the same reference, runtime, shot count, platforms, languages and deadline. Ask each to itemize revisions, music, talent and usage rights.')]
  ];
  const headers=[t('العامل','Factor'),t('الذكاء الاصطناعي','AI production'),t('التصوير التقليدي','Traditional filming')];
  const cta=link('estimate/',t('افتح حاسبة الميزانية','Open the budget planner'),'quote-action');
  const source=(url,label)=>'<a href="https://coltconcepts.com/'+url+'">'+label+'</a>';
  const content=`<article class="compare">
    <p class="case-kicker">${t('دليل الإنتاج','PRODUCTION GUIDE')} · 2026</p>
    <h1>${esc(title)}</h1><p class="compare-summary">${esc(intro)}</p>
    <div class="growth-links">${cta}${link('case-studies/company-i/',t('شاهد أربعة أفلام لمنتجات شركة I','Explore four Company I product films'))}</div>
    <table><caption>${t('مقارنة لميزانية الإعلان بالدولار الأمريكي','Production budgets in US dollars')}</caption>
      <thead><tr>${headers.map(x=>'<th scope="col">'+x+'</th>').join('')}</tr></thead>
      <tbody>${rows.map(([factor,ai,film])=>'<tr><th scope="row">'+factor+'</th><td>'+ai+'</td><td>'+film+'</td></tr>').join('')}</tbody>
    </table>
    <p class="compare-note">${t('سعر البداية لا يغطي بالضرورة نطاق التصوير نفسه. المبالغ للتخطيط وليست متوسطا للسوق أو عرض سعر ملزما. في فلوريدا، تعرض شركة Colt Concepts نصف يوم تصوير من 1,500 دولار وإنتاج إعلان من 5,000 دولار. قد يختلف السعر في بلدك.','These budgets cover different scopes. They are planning examples, not market averages or binding quotes. In Florida, Colt Concepts lists half-day shoots from $1,500 and commercial production from $5,000. Local costs vary.')}
    ${source('video-production-cost',t('مصدر الأسعار','Pricing reference'))} · ${source('services/video/commercial',t('مصدر مدة التصوير والتسليم','Delivery reference'))}</p>
    <section><h2>${t('أي طريقة تناسب إعلانك؟','Which approach fits your ad?')}</h2>
      <div class="compare-choices">${[
        [t('الذكاء الاصطناعي','Choose AI'),t('لإعلان عطر بخلفيات موسمية، ابدأ بصورة العبوة وجرب الإضاءة والبيئة قبل إنتاج النسخ النهائية.','For a fragrance ad with seasonal settings, start with a bottle photo and test lighting and scenery before producing the final cuts.')],
        [t('التصوير الحقيقي','Choose filming'),t('إذا كان الإعلان يشرح إغلاق صمام أو يعرض شهادة عميل، صور الأداء أو الشهادة الحقيقية حتى يرى المشاهد ما حدث فعلا.','Film an actual valve closing or a customer giving a testimonial when the viewer needs to see what really happened.')],
        [t('الجمع بين الطريقتين','Combine both'),t('صور العبوة والرشاش عن قرب، ثم اصنع خلفية متحركة حولهما. تبقى الكتابة من الصورة الأصلية وتتغير أجواء الإعلان.','Film the bottle and nozzle up close, then build a moving background around them. Keep the real label while changing the atmosphere.')]
      ].map(([heading,text])=>'<div><h3>'+heading+'</h3><p>'+text+'</p></div>').join('')}</div>
      <div class="growth-links">${cta}${link('services/product-films/',t('إنتاج فيديوهات المنتجات','Product film production'))}</div>
    </section></article>`;
  page('ai-vs-traditional-ads/',title,desc,content,'Article',faqs);
};
