const CONTACT = {
  phone: "01117775541",
  countryCode: "20",
  email: "ahmad.mabdelsalam011@gmail.com"
};

const SECTIONS = [
  { id: "intro", name: "Warm white", color: "#f6d79e", glowColor: "rgba(246, 215, 158, .42)", title: "intro.title", content: "intro" },
  { id: "experience", name: "Red", color: "#ff766f", glowColor: "rgba(255, 91, 87, .38)", title: "experience.title", content: "experience" },
  { id: "contact", name: "Blue", color: "#75baff", glowColor: "rgba(81, 158, 255, .4)", title: "contact.title", content: "contact" },
  { id: "achievements", name: "Green", color: "#9ce0a7", glowColor: "rgba(112, 220, 137, .36)", title: "achievements.title", content: "achievements" },
  { id: "skills", name: "Yellow", color: "#f5d86e", glowColor: "rgba(250, 215, 94, .4)", title: "skills.title", content: "skills" },
  { id: "projects", name: "Purple", color: "#c5a5ff", glowColor: "rgba(168, 126, 255, .4)", title: "projects.title", content: "projects" },
  { id: "services", name: "Orange", color: "#ffad72", glowColor: "rgba(255, 144, 78, .38)", title: "services.title", content: "services" },
  { id: "about", name: "Pink", color: "#ffa3c5", glowColor: "rgba(255, 123, 173, .38)", title: "about.title", content: "about" },
  { id: "journey", name: "Cyan", color: "#79ded9", glowColor: "rgba(67, 211, 205, .38)", title: "journey.title", content: "journey" }
];

const TRANSLATIONS = {
  en: {
    metaDescription: "Ahmad — a web developer creating clear, thoughtful digital experiences.",
    hint: "Pull the cord",
    sceneCaption: "A little light on what I build",
    soundOn: "Sound on",
    soundOff: "Sound off",
    chooseColor: "Choose a light color",
    lampScene: "Interactive portfolio lamp",
    lampTitle: "A glowing hanging lamp",
    home: "LUMEN home",
    sectionNames: { intro: "Warm white", experience: "Red", contact: "Blue", achievements: "Green", skills: "Yellow", projects: "Purple", services: "Orange", about: "Pink", journey: "Cyan" },
    bottomNote: "Made with curiosity & a little light.",
    bottomStatus: "Open to good ideas",
    sectionLabel: "LIGHT",
    intro: { eyebrow: "A LITTLE LIGHT ON WHAT I BUILD", title: "Hello, I’m <em>Ahmad.</em>", role: "Web Developer", body: "I turn thoughtful ideas into useful things on the web. One pull at a time.", cta: "Explore my work", note: "Curious by nature. Builder by choice." },
    experience: {
      eyebrow: "EXPERIENCE · ABOUT 1 YEAR", title: "Built for the <em>whole school.</em>", body: "My biggest build so far: a school management website that brings a busy learning community into one clear, connected place.",
      timeline: [{ time: "The challenge", title: "Too many moving parts", text: "Students, teachers, parents and school leadership needed one reliable place to stay in sync." }, { time: "The build", title: "One platform, four perspectives", text: "I shaped role-based spaces around what each person needs, instead of asking everyone to work the same way." }, { time: "The result", title: "Less friction, more connection", text: "Grades, class groups and permissions came together in one practical school hub." }],
      tags: ["Role-based dashboards", "Grades & progress", "Permission-aware class chats"]
    },
    contact: { eyebrow: "LET’S MAKE SOMETHING USEFUL", title: "Have an idea? <em>Let’s talk.</em>", body: "The best projects start with a good conversation. Choose the way that feels easiest.", whatsapp: "Message on WhatsApp", emailButton: "Send an email", sms: "Send an SMS", phoneLabel: "Phone", emailLabel: "Email", copy: "Copy", copied: "Copied to clipboard", copyError: "Could not copy. Please select and copy manually.", whatsappMessage: "Hi Ahmad! I found your portfolio and would love to talk about a project." },
    achievements: { eyebrow: "BUILT WITH PURPOSE", title: "Small steps. <em>Real systems.</em>", body: "A year of turning real-world school needs into working features.", stats: [{ value: 1, suffix: "+", label: "year building" }, { value: 4, suffix: "", label: "user roles" }, { value: 3, suffix: "", label: "core systems" }], cards: [{ icon: "01", title: "School platform", text: "A connected management hub for the school community." }, { icon: "02", title: "Role-based spaces", text: "Dedicated dashboards for students, teachers, parents and founders." }, { icon: "03", title: "Grades & groups", text: "Progress tracking and permission-aware batch conversations." }] },
    skills: { eyebrow: "TOOLS I REACH FOR", title: "Learning by <em>making.</em>", body: "A practical toolkit, growing with every project.", groups: [{ name: "Frontend", items: ["HTML", "CSS", "JavaScript", "Responsive UI"] }, { name: "Backend", items: ["PHP", "REST concepts", "Authentication"] }, { name: "Databases", items: ["MySQL", "Data modeling", "SQL"] }, { name: "Tools", items: ["Git & GitHub", "VS Code", "Figma handoff"] }] },
    projects: { eyebrow: "SELECTED BUILD", title: "Made to make <em>things easier.</em>", body: "A closer look at the project that taught me the most.", featured: { type: "FEATURED PROJECT · SCHOOL TECHNOLOGY", title: "School Management Platform", text: "A connected home for school operations: role-based dashboards, grades, batch group chats and carefully scoped permissions.", tech: ["PHP", "MySQL", "JavaScript", "CSS"], view: "View project", github: "GitHub", href: "#projects", githubHref: "https://github.com/" }, note: "Project links are placeholders — replace them in js/config.js when ready." },
    services: { eyebrow: "THOUGHTFUL BUILDS, BUILT TO FIT", title: "What can we <em>make?</em>", body: "Small, focused digital tools that solve real everyday problems.", cards: [{ icon: "✳", title: "Management systems", text: "Purpose-built platforms for schools, teams and everyday operations." }, { icon: "◫", title: "Clear dashboards", text: "Role-aware screens that help people find what they need quickly." }, { icon: "↗", title: "Websites that work", text: "Responsive, accessible websites with a clear point of view." }, { icon: "◎", title: "Useful chat features", text: "Group conversations with membership and permission controls." }] },
    about: { eyebrow: "A LITTLE ABOUT ME", title: "Curiosity led me <em>here.</em>", body: "I started learning web development because I wanted to understand how the things we use every day are made. That curiosity grew into a love for building practical tools—especially the kind that make a complicated day feel simpler.", facts: [{ label: "Current fuel", value: "Coffee & curious questions" }, { label: "Favourite feeling", value: "When a confusing workflow clicks" }, { label: "Off-screen", value: "Collecting ideas for the next build" }] },
    journey: { eyebrow: "ALWAYS IN PROGRESS", title: "Next stop: <em>deeper craft.</em>", body: "The roadmap is a direction, not a deadline. One deliberate step at a time.", steps: [{ state: "NOW", title: "Sharpen the fundamentals", text: "Accessibility, responsive patterns and cleaner JavaScript." }, { state: "NEXT", title: "Build stronger foundations", text: "Deeper backend architecture, APIs and secure data flows." }, { state: "LATER", title: "Ship with confidence", text: "Testing, performance and polished end-to-end products." }] },
    a11y: { pull: "Pull the lamp cord to change the light", switchLanguage: "Switch language", switchSound: "Toggle sound", jumpTo: "Go to {name} section", openLink: "Open {name}" }
  },
  ar: {
    metaDescription: "أحمد — مطور ويب يصنع تجارب رقمية واضحة ومفيدة.",
    hint: "اسحب الحبل",
    sceneCaption: "ضوء صغير على ما أبنيه",
    soundOn: "الصوت يعمل",
    soundOff: "الصوت مغلق",
    chooseColor: "اختر لون الإضاءة",
    lampScene: "مصباح تفاعلي لاستكشاف معرض الأعمال",
    lampTitle: "مصباح متدلٍ ومضيء",
    home: "العودة إلى بداية LUMEN",
    sectionNames: { intro: "أبيض دافئ", experience: "أحمر", contact: "أزرق", achievements: "أخضر", skills: "أصفر", projects: "بنفسجي", services: "برتقالي", about: "وردي", journey: "سماوي" },
    bottomNote: "صُنع بفضول وقليل من الضوء.",
    bottomStatus: "منفتح على الأفكار الجميلة",
    sectionLabel: "إضاءة",
    intro: { eyebrow: "ضوء صغير على ما أبنيه", title: "أهلًا، أنا <em>أحمد.</em>", role: "مطور ويب", body: "أحوّل الأفكار المدروسة إلى تجارب مفيدة على الويب. خطوةً وخطوة.", cta: "اكتشف أعمالي", note: "فضولي بطبعي، ومطوّر باختياري." },
    experience: {
      eyebrow: "الخبرة · نحو عام", title: "منصة تخدم <em>المدرسة كلها.</em>", body: "أكبر مشاريعي حتى الآن: موقع لإدارة المدرسة يجمع مجتمعًا تعليميًا متنوعًا في مساحة واحدة واضحة ومترابطة.",
      timeline: [{ time: "التحدي", title: "احتياجات كثيرة ومتشابكة", text: "احتاج الطلاب والمعلمون وأولياء الأمور وإدارة المدرسة إلى مكان موثوق يجمعهم." }, { time: "التنفيذ", title: "منصة واحدة بأربع تجارب", text: "صممت مساحات بحسب احتياج كل مستخدم بدلًا من فرض طريقة عمل واحدة على الجميع." }, { time: "النتيجة", title: "تواصل أوضح وتعقيد أقل", text: "اجتمعت الدرجات ومجموعات الصفوف والصلاحيات في منصة عملية للمدرسة." }],
      tags: ["لوحات حسب الدور", "الدرجات والتقدم", "محادثات بصلاحيات"]
    },
    contact: { eyebrow: "لنصنع شيئًا مفيدًا", title: "لديك فكرة؟ <em>يسعدني الحديث.</em>", body: "تبدأ أفضل المشاريع بمحادثة لطيفة. اختر الطريقة الأنسب لك.", whatsapp: "راسلني عبر واتساب", emailButton: "أرسل بريدًا إلكترونيًا", sms: "أرسل رسالة نصية", phoneLabel: "الهاتف", emailLabel: "البريد الإلكتروني", copy: "نسخ", copied: "تم النسخ", copyError: "تعذّر النسخ. يُرجى تحديد النص ونسخه يدويًا.", whatsappMessage: "مرحبًا أحمد! شاهدت معرض أعمالك وأود التحدث معك عن مشروع." },
    achievements: { eyebrow: "إنجازات لها هدف", title: "خطوات صغيرة، <em>أنظمة حقيقية.</em>", body: "عام من تحويل احتياجات المدرسة اليومية إلى أدوات عملية.", stats: [{ value: 1, suffix: "+", label: "عام من التطوير" }, { value: 4, suffix: "", label: "أدوار للمستخدمين" }, { value: 3, suffix: "", label: "أنظمة أساسية" }], cards: [{ icon: "01", title: "منصة إدارة مدرسية", text: "منصة مترابطة لمجتمع المدرسة واحتياجاته." }, { icon: "02", title: "مساحات حسب الدور", text: "لوحات مخصصة للطالب والمعلم وولي الأمر والمؤسس." }, { icon: "03", title: "درجات ومجموعات", text: "متابعة التقدم ومحادثات صفية بصلاحيات واضحة." }] },
    skills: { eyebrow: "أدوات أستخدمها", title: "أتعلّم من خلال <em>البناء.</em>", body: "مجموعة عملية من الأدوات تنمو مع كل مشروع.", groups: [{ name: "الواجهة الأمامية", items: ["HTML", "CSS", "JavaScript", "واجهات متجاوبة"] }, { name: "الخلفية", items: ["PHP", "مفاهيم REST", "المصادقة"] }, { name: "قواعد البيانات", items: ["MySQL", "نمذجة البيانات", "SQL"] }, { name: "الأدوات", items: ["Git وGitHub", "VS Code", "تسليمات Figma"] }] },
    projects: { eyebrow: "مشروع من أعمالي", title: "بُني ليجعل <em>الأمور أسهل.</em>", body: "نظرة أقرب إلى المشروع الذي علّمني الكثير.", featured: { type: "مشروع مميز · تقنيات التعليم", title: "منصة إدارة المدرسة", text: "مساحة مترابطة لإدارة المدرسة: لوحات حسب الدور، ودرجات، ومجموعات صفية، وصلاحيات دقيقة.", tech: ["PHP", "MySQL", "JavaScript", "CSS"], view: "عرض المشروع", github: "GitHub", href: "#projects", githubHref: "https://github.com/" }, note: "روابط المشروع تجريبية — حدّثها في js/config.js عندما تصبح جاهزة." },
    services: { eyebrow: "حلول مدروسة تناسب احتياجك", title: "ماذا يمكننا <em>أن نبني؟</em>", body: "أدوات رقمية واضحة ومركّزة لحل تحديات الحياة اليومية.", cards: [{ icon: "✳", title: "أنظمة الإدارة", text: "منصات مصممة للمدارس والفرق والعمليات اليومية." }, { icon: "◫", title: "لوحات معلومات واضحة", text: "واجهات تراعي دور المستخدم وتوصله لما يحتاج بسرعة." }, { icon: "↗", title: "مواقع عملية", text: "مواقع متجاوبة وسهلة الاستخدام بهوية واضحة." }, { icon: "◎", title: "محادثات مفيدة", text: "مجموعات دردشة بصلاحيات وإدارة للأعضاء." }] },
    about: { eyebrow: "قليلًا عني", title: "قادني الفضول <em>إلى هنا.</em>", body: "بدأت تعلّم تطوير الويب لأنني أردت فهم طريقة صنع الأشياء التي نستخدمها يوميًا. تحوّل الفضول إلى شغف ببناء أدوات عملية، خصوصًا ما يجعل اليوم المزدحم أبسط.", facts: [{ label: "مصدر طاقتي", value: "القهوة والأسئلة الفضولية" }, { label: "لحظتي المفضلة", value: "حين تصبح الخطوات المعقدة واضحة" }, { label: "خارج الشاشة", value: "أجمع أفكارًا للمشروع القادم" }] },
    journey: { eyebrow: "رحلة مستمرة", title: "خطوتي القادمة: <em>إتقان أعمق.</em>", body: "خارطة الطريق وجهة وليست موعدًا. خطوة واعية في كل مرة.", steps: [{ state: "الآن", title: "ترسيخ الأساسيات", text: "إمكانية الوصول، والتجاوب، وكتابة JavaScript أوضح." }, { state: "التالي", title: "بناء أساس أقوى", text: "تعمّق في بنية الخلفية وواجهات API وتدفق البيانات الآمن." }, { state: "لاحقًا", title: "إطلاق بثقة", text: "الاختبارات والأداء وصقل المنتجات من البداية للنهاية." }] },
    a11y: { pull: "اسحب حبل المصباح لتغيير الإضاءة", switchLanguage: "تغيير اللغة", switchSound: "تشغيل أو إيقاف الصوت", jumpTo: "انتقل إلى قسم {name}", openLink: "افتح {name}" }
  }
};
