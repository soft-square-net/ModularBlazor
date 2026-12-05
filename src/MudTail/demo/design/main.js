// Design-canvas showcase: the "Showcase" page (MudTail components) and the "Modernist blocks" page
// (editorial newspaper blocks). Markup follows the MudTail README's component tables, so a Razor page
// can emit the same HTML. Nothing here is library code.
import '../../src/styles/mudtail.scss';
import '../styles/demo.css';
import './design.css';
import { initTheme, autoInit } from 'mudtail';

const SCORES = [
  { comp: 'Egyptian League', status: 'ft', label: 'FT', home: ['Al Ahly', 'AHL', 2], away: ['Zamalek', 'ZAM', 1] },
  { comp: 'Premier League', status: 'live', label: "74'", home: ['Arsenal', 'ARS', 1], away: ['Chelsea', 'CHE', 1] },
  { comp: 'Champions League', status: 'live', label: '2nd half', home: ['Madrid', 'RMA', 0], away: ['Milan', 'MIL', 3] },
];

const chip = (m) => `
  <a class="mud-score-chip" data-status="${m.status}" href="#sports">
    <span class="mud-score-chip__status">${m.status === 'live' ? `Live ${m.label}` : m.label}</span>
    <span class="mud-score-chip__team">${m.home[1]} <b class="mud-score">${m.home[2]}</b></span>
    <span class="mud-score-chip__team">${m.away[1]} <b class="mud-score">${m.away[2]}</b></span>
  </a>`;

const btn = (variant, label, extra = '') =>
  `<button type="button" class="mud-button-root mud-button-${variant} mud-button-primary mud-button-medium" ${extra}>${label}</button>`;

const tile = (kicker, title, img = false) => `
  <article class="mud-article">
    <div class="mud-article__media design-ph ${img ? '' : 'design-ph--flat'}" aria-hidden="true"><span class="design-play"></span></div>
    <div class="mud-article__body">
      <span class="mud-kicker">${kicker}</span>
      <h3 class="mud-article__title"><a href="#design-modernist">${title}</a></h3>
    </div>
  </article>`;

const showcase = () => `
<section class="design-section" id="design-showcase" aria-labelledby="showcase-title">
  <div class="mud-container">
    <p class="design-eyebrow">Component showcase</p>
    <h1 id="showcase-title" class="design-h1">Material-style UI, built for editorial sites.</h1>
    <p class="design-lead">One set of components for news, sports and culture pages. Every piece uses the same theme tokens.</p>

    <h2 class="design-h2" id="buttons">Buttons</h2>
    <div class="design-panel design-row">
      ${btn('filled', 'Filled')}
      ${btn('outlined', 'Outlined')}
      ${btn('text', 'Text')}
      <button type="button" class="mud-button-root mud-button-filled mud-button-primary mud-button-medium" disabled>Disabled</button>
      <span class="mud-badge">Tag</span>
      <span class="mud-badge mud-badge--live">Featured</span>
    </div>

    <h2 class="design-h2" id="cards">Cards</h2>
    <div class="mud-card-grid">
      ${tile('Match report', 'Score, scorers and the turning points.', true)}
      ${tile('Gallery opening', 'A preview of the new exhibition and its dates.', true)}
      ${tile('City budget', 'The main changes in this year’s plan.', true)}
    </div>

    <h2 class="design-h2" id="forms">Forms</h2>
    <div class="design-split">
      <div class="design-panel">
        <div class="mud-input-control">
          <label class="mud-input-label" for="f-name">Full name</label>
          <div class="mud-input-wrapper"><input class="mud-input-slot" id="f-name" type="text" value="Layla Hassan"></div>
          <span class="mud-input-helper-text">Shown next to your byline.</span>
        </div>
        <div class="mud-input-control mud-input-error">
          <label class="mud-input-label" for="f-email">Email</label>
          <div class="mud-input-wrapper"><input class="mud-input-slot" id="f-email" type="email" value="not-an-email"></div>
          <span class="mud-input-helper-text">Enter a valid email address.</span>
        </div>
        <div class="mud-input-control">
          <label class="mud-input-label" for="f-section">Section</label>
          <div class="mud-input-wrapper mud-input-wrapper--select"><select class="mud-input-slot" id="f-section"><option>News</option><option>Sport</option><option>Culture</option></select></div>
        </div>
      </div>
      <div class="design-panel">
        <label class="mud-checkbox"><input type="checkbox" checked> Notify me about replies</label>
        <label class="mud-checkbox"><input type="checkbox"> Publish to the homepage</label>
        <label class="mud-switch"><input type="checkbox" checked> Live updates</label>
        <div class="mud-slider-field">
          <label class="mud-input-label" for="f-range">Font scale</label>
          <input class="mud-slider" id="f-range" type="range" min="0" max="100" value="60">
          <output class="mud-input-helper-text">60</output>
        </div>
      </div>
    </div>

    <h2 class="design-h2" id="tabs">Tabs and accordion</h2>
    <div class="design-split">
      <div class="design-panel">
        <div class="design-tabs" role="tablist">
          <button class="design-tab design-tab--active" type="button" role="tab" aria-selected="true">Overview</button>
          <button class="design-tab" type="button" role="tab" aria-selected="false">Details</button>
          <button class="design-tab" type="button" role="tab" aria-selected="false">History</button>
        </div>
        <p class="design-body">The overview shows the headline figures and the three items readers open most often.</p>
      </div>
      <div class="design-panel">
        <details class="design-acc" open><summary>What is MudTail?</summary><p>A Material-style component set for vanilla JavaScript and Blazor, built on Tailwind v4 and GSAP.</p></details>
        <details class="design-acc"><summary>Does it support right-to-left text?</summary><p>Yes. Layouts use logical properties, so Arabic pages mirror correctly.</p></details>
        <details class="design-acc"><summary>Can I change the colours?</summary><p>Every colour is a theme token. Change the accent once and every control follows.</p></details>
      </div>
    </div>

    <h2 class="design-h2" id="data">Data table</h2>
    <div class="mud-table-scroll design-panel">
      <table class="design-table">
        <thead><tr><th>Story</th><th>Section</th><th>Status</th><th>Words</th></tr></thead>
        <tbody>
          <tr><td>Harbour expansion approved</td><td>News</td><td>Published</td><td>820</td></tr>
          <tr><td>Late winner in the derby</td><td>Sport</td><td>Draft</td><td>460</td></tr>
          <tr><td>Spring exhibition preview</td><td>Culture</td><td>Review</td><td>1,140</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>`;

const modernist = () => `
<section class="design-modernist" id="design-modernist" dir="rtl" lang="ar" aria-label="Modernist blocks">
  <div class="mud-ticker" data-mud="ticker" data-speed="70" aria-label="أخبار عاجلة">
    <span class="mud-ticker__label">عاجل</span>
    <div class="mud-ticker__viewport">
      <ul class="mud-ticker__track">
        <li><time>10:00</time><a href="#design-modernist">هيئة الموانئ تعتمد خطة التوسعة الشرقية</a></li>
        <li><time>10:12</time><a href="#design-modernist">المؤشر EGX 30 يغلق مرتفعًا 0.8% بدعم من البنوك</a></li>
        <li><time>10:25</time><a href="#design-modernist">الأهلي يفوز على الزمالك 2–1 في الديربي</a></li>
        <li><time>10:40</time><a href="#design-modernist">القاهرة 24°، سماء صافية حتى الجمعة</a></li>
      </ul>
    </div>
    <button type="button" class="mud-ticker__toggle"></button>
  </div>

  <header class="mud-site-header">
    <div class="mud-container design-masthead">
      <a class="mud-logo design-logo" href="#design-modernist" aria-label="Globe focused on Africa logo">
        <svg width="44" height="44" viewBox="0 0 44 44" role="img" aria-label="Globe focused on Africa">
          <rect width="44" height="44" rx="4" fill="var(--mud-palette-primary-light, #dcebfa)"/>
          <defs>
            <clipPath id="globe-clip"><circle cx="22" cy="22" r="15"/></clipPath>
          </defs>
          <circle cx="22" cy="22" r="15" fill="#2563a8"/>
          <g clip-path="url(#globe-clip)" fill="#dcebfa">
            <path d="M16 16L20 13.5 27 13 29.5 16 30 19 32.5 23 31 26 28 29.5 25.5 33 23 31.5 20 29.5 18 26 16 23.5 14.5 20 15.5 17.5Z"/>
            <path d="M33 29l1.5-1 1 3-1.5 2-1-2z"/>
            <path d="M18 9q4-2 8 0l-2 2-6 1z"/>
            <path d="M30 11l4 2-1 3-3 0z"/>
          </g>
          <circle cx="22" cy="22" r="15" fill="none" stroke="#1e4f80" stroke-width="1"/>
        </svg>
        <span class="design-brand-text">Akhbar-El-Yom<small>أخبار اليوم</small></span>
      </a>
      <span class="design-date">الأربعاء، 2 ديسمبر 2026</span>
      <div class="design-actions">
        <a class="mud-button-root mud-button-outlined mud-button-primary mud-button-medium" href="#design-modernist">اشترك</a>
        <a class="mud-button-root mud-button-filled mud-button-primary mud-button-medium" href="#design-modernist">تسجيل الدخول</a>
      </div>
    </div>
    <nav class="mud-mega-nav" aria-label="الأقسام"><ul class="mud-mega-nav__list mud-container">
      <li class="mud-mega-nav__item"><a class="mud-mega-nav__link" href="#design-modernist" aria-current="true">الرئيسية</a></li>
      <li class="mud-mega-nav__item"><a class="mud-mega-nav__link" href="#design-sports">الرياضة</a></li>
      <li class="mud-mega-nav__item"><a class="mud-mega-nav__link" href="#design-video">الفيديو</a></li>
      <li class="mud-mega-nav__item"><a class="mud-mega-nav__link" href="#design-arts">الفن والثقافة</a></li>
      <li class="mud-mega-nav__item"><a class="mud-mega-nav__link" href="#design-business">الأعمال</a></li>
      <li class="mud-mega-nav__item"><a class="mud-mega-nav__link" href="#design-opinion">الرأي</a></li>
      <li class="mud-mega-nav__item"><a class="mud-mega-nav__link" href="#design-health">الصحة</a></li>
      <li class="mud-mega-nav__item"><a class="mud-mega-nav__link" href="#design-tech">التقنية</a></li>
    </ul></nav>
  </header>

  <aside class="design-ad" aria-label="إعلان"><span>إعلان</span></aside>

  <section class="design-block" aria-label="الرئيسية">
    <div class="mud-container design-bento">
      <article class="design-lead-card">
        <div class="design-ph"></div>
        <div class="design-lead-body">
          <span class="mud-kicker">الرئيسية</span>
          <h3>هيئة الموانئ تعتمد خطة التوسعة الشرقية</h3>
          <div class="mud-meta"><span>منذ ساعة</span><span>تفاصيل المشروع والجدول الزمني</span></div>
        </div>
      </article>
      <div class="design-side">
        <article class="design-side-card"><span class="mud-kicker">الأسواق</span><h4>المؤشر EGX 30 يغلق مرتفعًا 0.8% بدعم من البنوك</h4><span class="mud-meta">قبل ساعتين</span></article>
        <article class="design-side-card"><span class="mud-kicker">التقنية</span><h4>إطلاق منصة جديدة للمدفوعات الرقمية للشركات الصغيرة</h4><span class="mud-meta">قبل 3 ساعات</span></article>
      </div>
    </div>
  </section>

  <section class="design-block design-band design-band--sports" id="design-sports" aria-label="الرياضة">
    <div class="mud-container">
      <div class="design-sec-h"><span class="design-num">02</span><h2>الرياضة</h2></div>
      <div class="mud-score-strip mud-scroller" data-mud="score-strip">${SCORES.map(chip).join('')}</div>
    </div>
  </section>

  <section class="design-block" id="design-video" aria-label="الفيديو">
    <div class="mud-container">
      <div class="design-sec-h"><span class="design-num">03</span><h2>الفيديو</h2></div>
      <div class="mud-card-grid">
        ${tile('تقرير', 'جولة في المتحف الجديد')}
        ${tile('مقابلة', 'حوار مع مدرب المنتخب')}
        ${tile('تحليل', 'قراءة في أرقام الموسم')}
        ${tile('بودكاست', 'حلقة جديدة عن الاقتصاد')}
      </div>
    </div>
  </section>

  <section class="design-block design-cool" id="design-arts" aria-label="الفن والثقافة">
    <div class="mud-container">
      <div class="design-sec-h"><span class="design-num">04</span><h2>الفن والثقافة</h2></div>
      <div class="design-duo">
        <article class="design-duo-card"><div class="design-ph design-ph--short"></div><h3>معرض الربيع يفتتح بمشاركة أربعين فنانًا</h3></article>
        <article class="design-duo-card"><div class="design-ph design-ph--short"></div><h3>ليلة موسيقية في دار الأوبرا</h3></article>
      </div>
    </div>
  </section>

  <section class="design-block" id="design-business" aria-label="الأعمال">
    <div class="mud-container">
      <div class="design-sec-h"><span class="design-num">05</span><h2>الأعمال</h2></div>
      <div class="design-bars">
        <div class="design-bar-row"><span>التصدير</span><div class="design-bar"><i style="width:72%"></i></div><span>72%</span></div>
        <div class="design-bar-row"><span>السياحة</span><div class="design-bar"><i style="width:58%"></i></div><span>58%</span></div>
        <div class="design-bar-row"><span>الإنشاءات</span><div class="design-bar"><i style="width:44%"></i></div><span>44%</span></div>
      </div>
    </div>
  </section>

  <aside class="design-ad" aria-label="إعلان"><span>إعلان</span></aside>

  <section class="design-block design-band" id="design-opinion" aria-label="الرأي">
    <div class="mud-container">
      <div class="design-sec-h"><span class="design-num">06</span><h2>الرأي</h2></div>
      <div class="design-opinion-grid">
        <article><h4>ملاحظات على الموازنة الجديدة</h4><p>مقال رأي يقرأ أرقام الموازنة ويطرح أسئلة حول أولويات الإنفاق.</p><span class="mud-meta">بقلم كاتب زائر</span></article>
        <article><h4>المدينة التي نريدها</h4><p>نص قصير عن التخطيط العمراني وحق السكان في المساحات العامة.</p><span class="mud-meta">بقلم كاتب زائر</span></article>
        <article><h4>بين الإعلام والجمهور</h4><p>تأمل في دور الصحافة في بناء الثقة خلال فترات التحول.</p><span class="mud-meta">بقلم كاتب زائر</span></article>
      </div>
    </div>
  </section>

  <section class="design-block" id="design-health" aria-label="الصحة">
    <div class="mud-container">
      <div class="design-sec-h"><span class="design-num">07</span><h2>الصحة</h2></div>
      <ol class="design-steps">
        <li>فحص دوري للضغط والسكر</li>
        <li>نشاط بدني خفيف ثلاث مرات أسبوعيًا</li>
        <li>نوم منتظم سبع ساعات</li>
        <li>تغذية متوازنة وقليلة السكر</li>
      </ol>
    </div>
  </section>

  <section class="design-block" id="design-tech" aria-label="التقنية">
    <div class="mud-container">
      <div class="design-sec-h"><span class="design-num">08</span><h2>التقنية</h2></div>
      <div class="mud-card-grid">
        ${tile('ذكاء اصطناعي', 'أدوات جديدة للصحفيين في غرف الأخبار', true)}
        ${tile('أمن', 'نصائح لحماية الحسابات الشخصية', true)}
        ${tile('أجهزة', 'مقارنة بين أحدث الهواتف', true)}
        ${tile('تطبيقات', 'تطبيقات تساعد على التنظيم اليومي', true)}
      </div>
    </div>
  </section>

  <section class="design-block" id="design-news" aria-label="آخر الأخبار">
    <div class="mud-container">
      <div class="design-sec-h"><span class="design-num">09</span><h2>آخر الأخبار</h2></div>
      <ol class="mud-article-list">
        <li><span class="rank">1</span><a href="#design-news">وزارة التعليم تعلن مواعيد الامتحانات النهائية</a><span class="mud-meta">10 دقائق</span></li>
        <li><span class="rank">2</span><a href="#design-news">انخفاض أسعار الذهب في الأسواق المحلية</a><span class="mud-meta">25 دقيقة</span></li>
        <li><span class="rank">3</span><a href="#design-news">افتتاح أول مركز للتدريب المهني في الصعيد</a><span class="mud-meta">أمس</span></li>
      </ol>
    </div>
  </section>

  <footer class="mud-site-footer"><div class="mud-container">الأخبار · الرياضة · الفيديو · الأعمال · مقالات الرأي · الصحة · التقنية</div></footer>
</section>`;

initTheme();
document.getElementById('root').innerHTML = `
<main class="design-page">
  <nav class="design-jump mud-container" aria-label="Pages">
    <a href="#design-showcase">Showcase</a>
    <a href="#design-modernist">Modernist blocks</a>
  </nav>
  ${showcase()}
  ${modernist()}
</main>`;
autoInit(document.body);
