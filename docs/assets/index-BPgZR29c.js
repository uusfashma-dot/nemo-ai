(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function s(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=s(r);fetch(r.href,o)}})();const a=e=>document.querySelector(e),x={theme:"black",chatEndpoint:"",chatKey:"",chatModel:"gpt-4o-mini",imageEndpoint:"",imageKey:"",videoEndpoint:"",videoKey:"",searchEndpoint:"",searchKey:"",maxLinks:1e3,personality:"دقيق، ذكي، موجز، ويفصل اليقين عن التخمين.",systemPrompt:"أنت Nemo AI، مساعد عربي مخصص للمستخدم."},n={settings:{...x,...JSON.parse(localStorage.getItem("nemo-settings")||"{}")},chats:JSON.parse(localStorage.getItem("nemo-chats")||"[]"),activeId:null,modes:new Set};let v=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),v=e});n.chats.length||(n.chats=[{id:crypto.randomUUID(),title:"محادثة جديدة",messages:[]}]),n.activeId=n.chats[0].id;function h(){localStorage.setItem("nemo-chats",JSON.stringify(n.chats)),localStorage.setItem("nemo-settings",JSON.stringify(n.settings))}function I(){return n.chats.find(e=>e.id===n.activeId)||n.chats[0]}function P(e){const t={black:["#0b0b0d","#171719","#202024","#f7f7f5","#ff7a45"],white:["#f4f3ef","#ffffff","#e9e7e1","#18181b","#d95d39"],brown:["#1d1714","#2d2520","#3b3029","#f7f0e8","#c98d5b"],orange:["#19130f","#2a2018","#3a2a1d","#fff5ea","#ff8a3d"]},[s,i,r,o,c]=t[e]||t.black;document.documentElement.style.setProperty("--bg",s),document.documentElement.style.setProperty("--panel",i),document.documentElement.style.setProperty("--panel-2",r),document.documentElement.style.setProperty("--text",o),document.documentElement.style.setProperty("--accent",c),document.documentElement.style.setProperty("--accent-2",c),document.documentElement.style.setProperty("--sidebar",e==="white"?"#e8e6df":i),document.querySelector('meta[name="theme-color"]')?.setAttribute("content",s),n.settings.theme=e,h()}function u(e,t){return`<button class="mode ${n.modes.has(t)?"active":""}" data-mode="${t}">${e}</button>`}function b(){a("#app").innerHTML=`
    <div class="app">
      <aside class="sidebar" id="sidebar">
        <div class="brand"><span class="brand-mark">N</span><span>Nemo AI</span></div>
        <button class="new-chat" id="newChat"><span>＋</span> محادثة جديدة</button>
        <div class="chat-list" id="chatList"></div>
        <div class="side-footer">
          <button class="icon-btn" id="openSettings" title="الإعدادات">⚙</button>
          <button class="icon-btn danger" id="clearChats" title="مسح المحادثات">⌫</button>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div class="top-actions">
            <button class="icon-btn mobile-menu" id="menuButton">☰</button>
            <button class="icon-btn" id="installApp" title="تنزيل التطبيق">⇩</button>
            <button class="icon-btn" id="shareButton" title="مشاركة">↗</button>
          </div>
          <div class="model-name">${d(n.settings.chatModel||"Nemo AI")}</div>
        </header>
        <section class="messages" id="messages"></section>
        <div class="composer-wrap">
          <div class="mode-row">
            ${u("🌐 بحث الويب","search")}
            ${u("🧠 تفكير عميق","deep")}
            ${u("🎓 تعليم موجّه","teach")}
            ${u("🎨 إنشاء صورة","image")}
            ${u("🎬 إنشاء فيديو","video")}
            ${u("💻 إنشاء تطبيق وموقع","build")}
            ${u("🧪 اختبار","quiz")}
            ${u("🎮 لعبة","game")}
          </div>
          <div class="composer">
            <textarea id="prompt" rows="1" placeholder="اسأل Nemo AI أو اطلب إنشاء شيء..."></textarea>
            <button class="send" id="send" title="إرسال">↑</button>
          </div>
        </div>
      </main>
    </div>
    <div id="modalRoot"></div>`,$(),k(),A(),P(n.settings.theme)}function d(e){const t=document.createElement("div");return t.textContent=e,t.innerHTML}function $(){a("#chatList").innerHTML=n.chats.map(e=>`<button class="chat-item ${e.id===n.activeId?"active":""}" data-chat="${e.id}">
      ${d(e.title)}
    </button>`).join("")}function k(){const e=I(),t=a("#messages");if(!e.messages.length){t.innerHTML=`<div class="empty">
      <div class="brand-mark" style="width:58px;height:58px;font-size:24px">N</div>
      <h1>وش تبغى نسوي؟</h1>
      <p>فكّر، ابحث، تعلّم، صمّم، برمج، وانشئ — Nemo AI مصمم كمساعد إبداعي متكامل.</p>
    </div>`;return}t.innerHTML=e.messages.map(s=>`
    <div class="message ${s.role}">
      <div class="avatar">${s.role==="user"?"أ":"N"}</div>
      <div class="bubble">${s.html||d(s.content)}</div>
    </div>`).join(""),t.scrollTop=t.scrollHeight}function A(){a("#newChat").onclick=()=>{const e={id:crypto.randomUUID(),title:"محادثة جديدة",messages:[]};n.chats.unshift(e),n.activeId=e.id,h(),b()},a("#chatList").onclick=e=>{const t=e.target.closest("[data-chat]");t&&(n.activeId=t.dataset.chat,b())},a("#send").onclick=E,a("#prompt").onkeydown=e=>{e.key==="Enter"&&!e.shiftKey&&(e.preventDefault(),E())},a("#prompt").oninput=e=>{e.target.style.height="auto",e.target.style.height=`${Math.min(e.target.scrollHeight,160)}px`},a(".mode-row").onclick=e=>{const t=e.target.closest("[data-mode]");if(!t)return;const s=t.dataset.mode;s==="search"||s==="deep"||s==="teach"?n.modes.has(s)?n.modes.delete(s):n.modes.add(s):(n.modes.clear(),n.modes.add(s)),document.querySelectorAll(".mode").forEach(i=>i.classList.toggle("active",n.modes.has(i.dataset.mode)))},a("#openSettings").onclick=O,a("#clearChats").onclick=()=>T(),a("#menuButton").onclick=()=>a("#sidebar").classList.toggle("open"),a("#shareButton").onclick=async()=>{navigator.share&&await navigator.share({title:"Nemo AI",text:"جرّب Nemo AI",url:location.href})},a("#installApp").onclick=async()=>{if(v){v.prompt(),await v.userChoice,v=null;return}j()}}async function E(){const e=a("#prompt"),t=e.value.trim();if(!t)return;const s=I();s.messages.push({role:"user",content:t}),s.title==="محادثة جديدة"&&(s.title=t.slice(0,32)),s.messages.push({role:"assistant",content:"جارٍ تجهيز أفضل إجابة…"}),e.value="",h(),k(),$();try{let i;n.modes.has("image")?i=await M(t):n.modes.has("video")?i=await C(t):i=await N(t),s.messages[s.messages.length-1]=i}catch(i){s.messages[s.messages.length-1]={role:"assistant",content:`تعذّر تنفيذ الطلب: ${i.message}
افتح الإعدادات وأضف مفتاح المزود ونقطة API المناسبة.`}}h(),k(),$()}function S(e){let t=e;return n.modes.has("deep")&&(t+=`

استعمل تفكيرًا عميقًا متعدد المراحل: حلل السؤال، راجع الافتراضات، قارن البدائل، تحقق من التناقضات، اختبر النتيجة النهائية على حالات وحودّة، ثم قدّم الإجابة النهائية مع مستوى الثقة واختلاف البدائل.`),n.modes.has("teach")&&(t+=`

ضعها كتعليم موجّه تفاعلي: اشرح خطوة واحدة فقط، اعط مثالًا، اسأل سؤال تحقق بدرجة مناسبة، صحح الإجابة وتابع الشرح فقط بعد أن يفهم؛ لا تشرح كل الدرس دفعة واحدة.`),n.modes.has("search")&&(t+=`

كن قائمًا على البحث: استخدم المصادر المتاحة، اميز المعلومة المؤكدة عن التخمين، قارن المصادر المتعارضة، واختم بقائمة مصادر مرقمة.`),n.modes.has("build")?t+=`

قدّم خطة تنفيذ عملية، بنية المشروع، الأكواد الأساسية، وحزمة التشغيل. اطلب استكمالًا فقط عند وجود قرار تصميم كبير.`:n.modes.has("quiz")?t+=`

أنشئ اختبارًا تدريجيًا، سؤالًا واحدًا في كل مرة، صحح الإجابة واشرح السبب، ثم انتقل للسؤال التالي.`:n.modes.has("game")&&(t+=`

صمّم لعبة قابلة للتشغيل، وحدد قواعدها، حلقة اللعب، واجهة الشاشة، ومنطق الفوز والخسارة.`),t}async function N(e){const t=n.settings;if(!t.chatEndpoint)return{role:"assistant",content:await L(e)};const s=await fetch(t.chatEndpoint,{method:"POST",headers:{"Content-Type":"application/json",...t.chatKey?{Authorization:`Bearer ${t.chatKey}`}:{}},body:JSON.stringify({model:t.chatModel,messages:[{role:"system",content:`${t.systemPrompt||"أنت Nemo AI."}
الشخصية: ${t.personality||"دقيق وواضح"}
افحص الحقائق، افصل اليقين عن التخمين، راجع الإجابة قبل التسليم، وحافظ على وضوح الإجابة دون مبالغة.`},...I().messages.slice(-10).filter(o=>o.role!=="assistant"||o.content!=="جارٍ تجهيز أفضل إجابة…").map(o=>({role:o.role,content:o.content})),{role:"user",content:S(e)}],temperature:n.modes.has("deep")?.2:.7})});if(!s.ok)throw new Error(`مزود المحادثة رجع (${s.status})`);const i=await s.json();return{role:"assistant",content:i.choices?.[0]?.message?.content||i.output_text||i.response||"لم يُرجع المزود نصًا."}}async function L(e){return n.modes.has("search")?await K(e):n.modes.has("teach")?`هيا نبدأ التعلم الموجّه:

**الهدف:** فهم طلبك: «${e}»

**خطوة 1 — أساسيات الموضوع**
أولًا نحدد المفهوم الأساسي، ثم نستخدم مثالًا واضحًا. أجبني:
هل تفضل شرحًا مبسطًا للمبتدئين، أم شرحًا تقنيًا تفصيليًا؟`:n.modes.has("build")?`سأحوّل طلبك إلى خطة بناء:

1. نحدد المنصة والنطاق.
2. نجهز واجهة RTL متجاوبة.
3. نربطها بواجهة مزود ذكاء اصطناعي.
4. نختبرها على الهاتف ثم أندرويد/iOS.

الطلب: ${e}

أضف مفتاح مزود المحادثة في الإعدادات لتوليد الكود والتطبيق مباشرة.`:n.modes.has("quiz")?`**سؤال الاختبار الأول**
ما المفهوم الذي تريد أن يبدأ الاختبار منه؟

أجب بـ A، B، C، أو D بعد أن أحدد لك الخيارات بناءً على الموضوع «${e}».`:n.modes.has("game")?`جاهز لتصميم لعبة حول «${e}».

اختر المقترح الأول:
- لاعب واحد
- لاعبان
- تحديات يومية

بعد الربط بمزود، يمكنني إخراج بنية اللعبة والكود القابل للتشغيل.`:n.modes.has("deep")?`**تحليل عميق للطلب**

سأقسم المطلوب إلى أجزاء قابلة للتحقق، ثم أقارن البدائل وأراجع الإجابة قبل التسليم.

سؤالي الاحترازي: هل لديك قيود أو بيانات محددة تخص «${e}»؟ أدخلها لأستخرج أجود حل دون افتراضات زائدة.`:`فهمت طلبك: «${e}».

أعمل حاليًا بوضع العرض المضمّن لأن مفتاح مزود الذكاء غير مضاف. افتح الإعدادات وأدخل نقطة Chat API ومفتاحها لتفعيل ردود كاملة، مصادر الويب، والصور والفيديوهات.`}async function K(e){const t=n.settings;if(t.searchEndpoint){const r=Math.max(1,Math.min(Number(t.maxLinks)||1e3,1e4)),o=Math.min(100,r),c=[];for(let l=0;l<r&&c.length<r;l+=o){const p=await fetch(t.searchEndpoint,{method:"POST",headers:{"Content-Type":"application/json",...t.searchKey?{"X-API-Key":t.searchKey}:{}},body:JSON.stringify({query:e,num:o,offset:l,target:r})});if(!p.ok)throw new Error(`مزود البحث رجع (${p.status})`);const y=await p.json(),f=y.results||y.organic||[];if(!f.length)break;c.push(...f)}if(!c.length)return"لم تُرجع خدمة البحث نتائج موثّقة. جرّب صياغة أخرى.";const g=c.filter((l,p,y)=>y.findIndex(f=>(f.url||f.link)===(l.url||l.link))===p),w=g.slice(0,100).map((l,p)=>`<div class="source-card"><strong>${p+1}. ${d(l.title||"نتيجة")}</strong><br>${d(l.snippet||l.description||"")}<br><a href="${d(l.url||l.link||"#")}" target="_blank" rel="noopener">فتح المصدر</a></div>`).join("");return`<strong>تم جمع ${g.length} نتيجة فريدة؛ يعرض Nemo أعلى 100 مرجع.</strong><br>${w}<br><small>نموذج Nemo لا يثبت صحة كل معلومة. قارن الناشر والتاريخ والبيانات الأصلية؛ التناقضات تُذكر في الرد النهائي.</small>`}const s=encodeURIComponent(e),i=`https://ar.wikipedia.org/w/api.php?action=query&list=search&utf8=&format=json&origin=*&srsearch=${s}&srlimit=5`;try{const c=(await(await fetch(i)).json()).query?.search||[];if(c.length)return"<strong>نتائج ويكيبيديا كإشارة أولية</strong><br>"+c.map((g,w)=>`<div class="source-card"><strong>${w+1}. ${d(g.title)}</strong><br><a href="https://ar.wikipedia.org/wiki/${encodeURIComponent(g.title)}" target="_blank" rel="noopener">فتح المقال</a></div>`).join("")}catch{}return`لم أتمكن من الاتصال بخدمة البحث العامة. للبحث المفتوح استخدم: <a href="https://www.google.com/search?q=${s}" target="_blank" rel="noopener">Google</a> أو <a href="https://www.bing.com/search?q=${s}" target="_blank" rel="noopener">Bing</a>.`}async function M(e){const t=n.settings;if(!t.imageEndpoint)return{role:"assistant",content:`جاهز لإنشاء الصورة:

**Prompt محسّن:** ${e}

أضف مفتاح Image API ونقطة توليد الصور في الإعدادات لتشغيل التوليد داخل التطبيق.`};const s=await fetch(t.imageEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t.imageKey}`},body:JSON.stringify({model:"gpt-image-1",prompt:e,size:"1024x1024"})});if(!s.ok)throw new Error(`مزود الصور رجع (${s.status})`);const i=await s.json(),r=i.data?.[0]?.url,o=i.data?.[0]?.b64_json,c=r||(o?`data:image/png;base64,${o}`:"");if(!c)throw new Error("المزود لم يرجع صورة");return{role:"assistant",content:"تم إنشاء الصورة.",html:`تم إنشاء الصورة.<br><img class="media-preview" src="${c}" alt="${d(e)}">`}}async function C(e){const t=n.settings;if(!t.videoEndpoint)return{role:"assistant",content:`جاهز لإنتاج الفيديو:

**الفكرة:** ${e}
**المدة المستهدفة:** حتى 10 دقائق

أضف نقطة فيديو يدعم التصيير الطويل في الإعدادات. التطبيق سيدعم جلب رابط النتيجة أو الفيديو النهائي عند اكتمال المهمة.`};const s=await fetch(t.videoEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t.videoKey}`},body:JSON.stringify({prompt:e,duration_seconds:600,resolution:"1080p"})});if(!s.ok)throw new Error(`مزود الفيديو رجع (${s.status})`);const i=await s.json(),r=i.status||"queued",o=i.id||i.task_id||"",c=i.url||i.output_url||"";return c?{role:"assistant",content:"تم إنشاء الفيديو.",html:`<video class="media-preview" controls src="${c}"></video>`}:{role:"assistant",content:`تم إرسال مهمة فيديو طويلة إلى المزود.
الحالة: ${r}
معرّف المهمة: ${o||"غير متاح"}`}}function j(){const e=/iPhone|iPad|iPod/i.test(navigator.userAgent);a("#modalRoot").innerHTML=`
    <div class="modal-backdrop" id="modalBackdrop">
      <div class="modal">
        <h2>تنزيل Nemo AI</h2>
        ${e?`
          <p><strong>على iPhone أو iPad:</strong></p>
          <div class="source-card">1. اضغط زر المشاركة في Safari.</div>
          <div class="source-card">2. اختر «إضافة إلى الشاشة الرئيسية».</div>
          <div class="source-card">3. اضغط «إضافة» لظهور أيقونة Nemo AI.</div>
        `:`
          <p><strong>على Android:</strong></p>
          <div class="source-card">1. افتح الموقع في Chrome.</div>
          <div class="source-card">2. افتح قائمة المتصفح ⋮.</div>
          <div class="source-card">3. اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</div>
        `}
        <div style="display:flex;justify-content:flex-end">
          <button class="icon-btn" id="closeInstall" style="width:auto;padding:0 14px">تم</button>
        </div>
      </div>
    </div>`,a("#closeInstall").onclick=m,a("#modalBackdrop").onclick=t=>{t.target.id==="modalBackdrop"&&m()}}function O(){const e=n.settings;a("#modalRoot").innerHTML=`
    <div class="modal-backdrop" id="modalBackdrop">
      <div class="modal">
        <h2>الإعدادات</h2>
        <div class="field"><label>لون الواجهة</label><div class="theme-grid">
          ${["black","white","brown","orange"].map(t=>`<button class="theme-swatch ${e.theme===t?"active":""}" data-theme="${t}" style="background:${t==="black"?"#0b0b0d":t==="white"?"#f4f3ef":t==="brown"?"#2d2520":"#ff8a3d"}"></button>`).join("")}
        </div></div>
        <div class="field"><label>نموذج المحادثة</label><input id="settingModel" value="${d(e.chatModel)}"></div>
        <div class="field"><label>اسم الشخصية وتعليمات أساسية</label><textarea id="systemPrompt">${d(e.systemPrompt)}</textarea></div>
        <div class="field"><label>أسلوب Nemo الشخصي</label><input id="personality" value="${d(e.personality)}"></div>
        <div class="field"><label>Chat API endpoint (OpenAI-compatible)</label><input id="chatEndpoint" value="${d(e.chatEndpoint)}" placeholder="https://api.example.com/v1/chat/completions"></div>
        <div class="field"><label>Chat API key</label><input id="chatKey" type="password" value="${d(e.chatKey)}"></div>
        <div class="field"><label>Image API endpoint</label><input id="imageEndpoint" value="${d(e.imageEndpoint)}"></div>
        <div class="field"><label>Image API key</label><input id="imageKey" type="password" value="${d(e.imageKey)}"></div>
        <div class="field"><label>Video API endpoint</label><input id="videoEndpoint" value="${d(e.videoEndpoint)}"></div>
        <div class="field"><label>Video API key</label><input id="videoKey" type="password" value="${d(e.videoKey)}"></div>
        <div class="field"><label>Web search endpoint</label><input id="searchEndpoint" value="${d(e.searchEndpoint)}" placeholder="https://your-search-service/search"></div>
        <div class="field"><label>Web search key</label><input id="searchKey" type="password" value="${d(e.searchKey)}"></div>
        <div class="field"><label>عدد الروابط الأقصى لكل بحث (يدعم أكثر من 1000)</label><input id="maxLinks" type="number" min="1" max="10000" value="${Number(e.maxLinks)}"></div>
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <button class="icon-btn" id="closeSettings" style="width:auto;padding:0 14px">إغلاق</button>
          <button class="icon-btn" id="saveSettings" style="width:auto;padding:0 14px;border-color:var(--accent)">حفظ</button>
        </div>
      </div>
    </div>`,a(".theme-grid").onclick=t=>{const s=t.target.closest("[data-theme]");s&&(document.querySelectorAll("[data-theme]").forEach(i=>i.classList.remove("active")),s.classList.add("active"),P(s.dataset.theme))},a("#closeSettings").onclick=m,a("#modalBackdrop").onclick=t=>{t.target.id==="modalBackdrop"&&m()},a("#saveSettings").onclick=()=>{n.settings.chatModel=a("#settingModel").value.trim()||"gpt-4o-mini",n.settings.systemPrompt=a("#systemPrompt").value.trim()||"أنت Nemo AI.",n.settings.personality=a("#personality").value.trim()||"دقيق وواضح",n.settings.chatEndpoint=a("#chatEndpoint").value.trim(),n.settings.chatKey=a("#chatKey").value.trim(),n.settings.imageEndpoint=a("#imageEndpoint").value.trim(),n.settings.imageKey=a("#imageKey").value.trim(),n.settings.videoEndpoint=a("#videoEndpoint").value.trim(),n.settings.videoKey=a("#videoKey").value.trim(),n.settings.searchEndpoint=a("#searchEndpoint").value.trim(),n.settings.searchKey=a("#searchKey").value.trim(),n.settings.maxLinks=Math.max(1,Math.min(1e4,Number(a("#maxLinks").value)||1e3)),h(),m(),b()}}function T(){a("#modalRoot").innerHTML=`
    <div class="modal-backdrop" id="modalBackdrop">
      <div class="modal">
        <h2>مسح جميع المحادثات؟</h2>
        <p>سيتم حذف المحادثات المحفوظة على هذا الجهاز.</p>
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <button class="icon-btn" id="cancelClear" style="width:auto;padding:0 14px">إلغاء</button>
          <button class="icon-btn danger" id="confirmClear" style="width:auto;padding:0 14px">مسح</button>
        </div>
      </div>
    </div>`,a("#cancelClear").onclick=m,a("#modalBackdrop").onclick=e=>{e.target.id==="modalBackdrop"&&m()},a("#confirmClear").onclick=()=>{n.chats=[{id:crypto.randomUUID(),title:"محادثة جديدة",messages:[]}],n.activeId=n.chats[0].id,h(),m(),b()}}function m(){a("#modalRoot").innerHTML=""}b();"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{});
