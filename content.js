/* =====================================================================
   محتوى البروفايل كله في هذا الملف. عدّل النص بين علامتي الاقتباس فقط.

   shared: الأرقام والسنوات والتصنيفات المشتركة
   ar    : النسخة العربية
   en    : النسخة الإنجليزية

   عند إضافة مشروع أو عقد: أضف سطرًا في shared وar وen بالترتيب نفسه.
   ===================================================================== */
const CONTENT = {
  shared: {
    founded: 2016,
    tel: "+966534550898",
    whatsapp: "966556118889",
    email: "snow.cave.ac@gmail.com",
    cr: "2050210194",
    map: "https://maps.app.goo.gl/x6Q9MmXBmc1Tbym36",

    // روابط ملفي PDF في الدرايف. إن تُركت فارغة يفتح الزر نافذة الطباعة
    pdf: {
      ar: "https://drive.google.com/file/d/1NXwQqYxj5y-ArnK8tGRq0NdnLfidDcOn/view",
      en: "https://drive.google.com/file/d/1qjk_e99xkAjM80_8_yCjuR7ICMoTep9v/view"
    },

    // sector: company | restaurant | home
    // works : duct | outlet | flue | unit
    // year  : null إذا لم تُذكر السنة
    projects: [
      { year: 2018, sector: "company", works: ["duct", "unit"] },
      { year: 2018, sector: "home", works: ["duct", "unit"] },
      { year: 2018, sector: "home", works: ["duct"] },
      { year: 2018, sector: "company", works: ["duct", "unit"] },
      { year: 2018, sector: "home", works: ["outlet", "unit"] },
      { year: null, sector: "home", works: ["outlet"] },
      { year: 2019, sector: "home", works: ["unit"] },
      { year: 2019, sector: "company", works: ["duct"] },
      { year: 2019, sector: "restaurant", works: ["flue"] },
      { year: 2024, sector: "restaurant", works: ["flue"] },
      { year: 2021, sector: "company", works: ["unit"] },
      { year: null, sector: "company", works: ["unit"] },
      { year: null, sector: "company", works: ["duct"] }
    ],

    // ما يظهر تحت كل خدمة: أرقام المشاريع (تبدأ من 1)، أو عقود الصيانة
    services: [
      { projects: [1, 2, 4, 7, 11, 12] },
      { contracts: true },
      { projects: [7] }
    ],

    // to: null يعني أن العقد مستمر
    contracts: [
      { from: 2017, to: 2023 },
      { from: 2018, to: null },
      { from: 2024, to: null },
      { from: 2019, to: 2023 },
      { from: 2025, to: null }
    ],

    apps: [
      { from: 2019, to: null },
      { from: 2019, to: 2024 }
    ],

    photos: {
      unit: "assets/photos/01-ducted-unit-service.jpg",
      cleaning: "assets/photos/02-unit-cleaning-video-still.jpg",
      van: "assets/photos/03-service-van.jpg"
    }
  },

  /* ============================ العربية ============================ */
  ar: {
    title: "الكهف الثلجي لأعمال التكييف",
    skip: "انتقل إلى المحتوى",
    logoAlt: "شعار الكهف الثلجي لأعمال التكييف",
    menu: "القائمة",
    switchTo: "English",
    nav: { about: "من نحن", services: "خدماتنا", projects: "مشاريعنا", contracts: "عقود الصيانة", contact: "تواصل معنا" },
    call: "اتصل بنا",
    whatsapp: "واتساب",
    pdf: "حفظ PDF",

    hero: {
      name: "الكهف الثلجي لأعمال التكييف",
      text: "أنظمة التبريد وتكييف الهواء: توريد، تركيب، صيانة، تمديدات، دكت، مركزي، سبليت.",
      quote: "اطلب عرض سعر",
      work: "شاهد أعمالنا"
    },
    stats: {
      since: "منذ",
      done: "تنفيذ",
      projects: { few: "مشاريع", many: "مشروعًا" },
      contracts: { few: "عقود صيانة", many: "عقد صيانة" }
    },
    about: {
      title: "من نحن",
      text: "بدأ عمل مؤسستنا في مطلع عام 2016 في تنفيذ أعمال الصيانة والتوريد والتركيب لأنظمة التبريد والتكييف ومجاري الهواء."
    },
    services: {
      title: "خدماتنا",
      relatedProjects: "من مشاريعنا في هذه الخدمة",
      relatedContracts: "من عملاء عقود الصيانة",
      seeProjects: "المشاريع المرتبطة",
      seeContracts: "عملاء العقود",
      close: "إغلاق",
      ask: "اطلب عرض سعر لهذه الخدمة",
      items: [
        // يمكن كتابة الخدمة كعنوان فقط، أو كعنوان ونص: ["العنوان", "النص"]
        "إصلاح وتركيب أنظمة التكييف عامة",
        "صيانة وقائية لأنظمة التكييف وصيانة دورية",
        "توريد أنظمة التكييف"
      ]
    },
    types: {
      title: "أنواع أجهزة التكييف التي نخدمها",
      hint: "اختر نوع جهازك لتطلب عرض سعر له.",
      items: ["المركزي بكافة أحجامه وأنواعه", "المخفي (الكونسيلد)", "الجداري (سبليت)", "السقفي", "الدولابي", "الشباك"]
    },
    projects: {
      title: "من أعمالنا: المشاريع",
      sector: "القطاع",
      work: "نوع العمل",
      all: "الكل",
      sectors: { company: "شركات وصناعي", restaurant: "مطاعم", home: "سكني" },
      works: { duct: "مجاري الهواء والتهوية", outlet: "مخارج الهواء", flue: "مداخن الشوايات", unit: "وحدات التكييف" },
      undated: "مشاريع أخرى",
      empty: "لا توجد مشاريع بهذا الاختيار.",
      reset: "عرض كل المشاريع",
      items: [
        "توريد وتركيب وتنفيذ مجاري الهواء، وتركيب وحدات التكييف المخفي، لمختبر الشركة السعودية لحلول الاستشعار، الصناعية الأولى",
        "توريد وتركيب وتنفيذ مجاري الهواء (الدكت)، وتركيب وحدات تكييف مخفي، في فيلا السيد منير التريكي، حي طلال",
        "تنفيذ أعمال تركيب تمديدات الهواء في مشروع مجمع فلل الشويعر (مقاول باطن)",
        "أعمال تركيب وتمديدات الهواء (الدكت) وصيانة وحدات التكييف لمستودعات شفلوت في الخالدية",
        "توريد وتركيب مخارج الهواء (القريلات) وتشغيل وحدات التكييف في فيلا السيد عبد الرزاق البحر، الراكة",
        "توريد وتركيب مخارج الهواء (القريلات) في فيلا السيد زهير، الفاخرية",
        "توريد وتركيب وحدات التكييف في عمارة السيد ناصر سالم لعجم، الفاخرية",
        "توريد وتركيب وتنفيذ مجاري التهوية في مبنى شركة عبد الله التميمي، الصناعية الأولى",
        "توريد وتركيب وتنفيذ مداخن الشوايات في مطعم الغروب الجديد، الخبر، العزيزية",
        "توريد وتركيب وتنفيذ مداخن الشوايات في مطعم الغروب، الدمام، حي طيبة",
        "استبدال وحدات التكييف المركزي في شركة جون كرين السعودية",
        "مشروع نقل وحدات التكييف لشركة خدمات منع التآكل",
        "توريد وتركيب أعمال الدكت في مقر شركة فات للخدمات اللوجستية، مبنى إطعام، الدور الثاني"
      ]
    },
    contracts: {
      title: "عقود الصيانة السنوية والمؤقتة",
      text: "تشمل عقودنا تنفيذ الصيانة الوقائية لأنظمة التكييف ومتابعة الوحدات، وإعداد تقارير دورية لكل وحدة تكييف، بما يضمن كفاءة الأداء والاستمرارية، وإجراء الصيانة الضرورية قبل توقف الوحدات.",
      clients: "من عملائنا",
      current: "عقود مستمرة",
      past: "عقود سابقة",
      badge: "مستمرون حتى اليوم",
      range: "من {from} إلى {to}",
      since: "منذ {from}",
      items: [
        "شركة مصنع الإشارات الضوئية، المدينة الصناعية الثانية",
        "شركة جون كرين السعودية، المدينة الصناعية الثانية",
        "شركة جون كرين السعودية، الجبيل الصناعية",
        "شركة الجهات الأربع",
        "فيلا السيد هاني المكتوم، الخبر"
      ]
    },
    maintenance: {
      title: "من أعمالنا: الصيانة",
      intro: "العديد من الشركات والمصانع والمباني، منها:",
      items: [
        "شقق ملفاي، الدمام",
        "شقق هنا الحلم",
        "شركة العلامات المتعددة",
        "مركز إصدار التأشيرات، الراكة",
        "مركز أشعة الدمام",
        "شركة المنت السعودية",
        "شركة خدمات منع التآكل"
      ],
      outro: "والعديد من المؤسسات والمباني والمنازل."
    },
    apps: { title: "التطبيقات", items: ["تطبيق بيتك", "تطبيق منجز"] },
    photos: {
      unit: "وحدة تكييف مركزي أثناء العمل عليها",
      cleaning: "غسيل وحدة تكييف",
      van: "سيارة خدمة المؤسسة"
    },
    contact: {
      title: "تواصل معنا",
      formTitle: "اطلب عرض سعر",
      labels: { mobile: "الجوال", whatsapp: "واتساب", fax: "الفاكس", email: "البريد", address: "العنوان", cr: "السجل التجاري" },
      mobile: "0534550898",
      whatsapp: "0556118889",
      fax: "0138058085",
      address: "2567 شارع الأمير طلال بن عبدالعزيز، الإسكان، الدمام 32236، المملكة العربية السعودية",
      map: "الموقع على خرائط قوقل"
    },
    form: {
      who: "مقدم الطلب",
      company: "شركة أو مؤسسة",
      person: "فرد",
      service: "الخدمة",
      choose: "اختر الخدمة",
      other: "خدمة أخرى",
      type: "نوع المكيف",
      anyType: "غير محدد",
      city: "المدينة",
      details: "وصف قصير للطلب",
      send: "أرسل عبر واتساب",
      mail: "أرسل بالبريد",
      note: "يفتح الزر رسالة جاهزة لتراجعها وترسلها بنفسك. لا تحفظ هذه الصفحة بياناتك.",
      needService: "اختر الخدمة أولًا.",
      greeting: "السلام عليكم، أرغب في عرض سعر من الكهف الثلجي لأعمال التكييف.",
      subject: "طلب عرض سعر"
    }
  },

  /* ============================ English ============================ */
  en: {
    title: "Snow Cave For Air Conditioning",
    skip: "Skip to content",
    logoAlt: "Snow Cave Air Conditioning logo",
    menu: "Menu",
    switchTo: "العربية",
    nav: { about: "About us", services: "Services", projects: "Projects", contracts: "Contracts", contact: "Contact" },
    call: "Call us",
    whatsapp: "WhatsApp",
    pdf: "Save PDF",

    hero: {
      name: "Snow Cave For Air Conditioning",
      text: "Refrigeration and air conditioning systems: supply, installation, maintenance, piping, ducting, central and split.",
      quote: "Request a quote",
      work: "See our work"
    },
    stats: {
      since: "Since",
      done: "Delivered",
      projects: { few: "projects", many: "projects" },
      contracts: { few: "maintenance contracts", many: "maintenance contracts" }
    },
    about: {
      title: "About us",
      text: "Our establishment began operating in early 2016, carrying out the maintenance, supply and installation of refrigeration, air conditioning and ducting systems."
    },
    services: {
      title: "Our services",
      relatedProjects: "Projects involving this service",
      relatedContracts: "Maintenance contract clients",
      seeProjects: "Related projects",
      seeContracts: "Contract clients",
      close: "Close",
      ask: "Request a quote for this service",
      items: [
        "Repair and installation of all air conditioning systems",
        "Preventive and periodic maintenance of air conditioning systems",
        "Supply of air conditioning systems"
      ]
    },
    types: {
      title: "Systems we service",
      hint: "Choose your system to request a quote for it.",
      items: ["Central, all sizes and types", "Concealed", "Wall-mounted split", "Ceiling-mounted", "Floor-standing", "Window"]
    },
    projects: {
      title: "Selected projects",
      sector: "Sector",
      work: "Type of work",
      all: "All",
      sectors: { company: "Companies and industrial", restaurant: "Restaurants", home: "Residential" },
      works: { duct: "Air and ventilation ducting", outlet: "Air outlets", flue: "Grill exhaust flues", unit: "Air conditioning units" },
      undated: "Other projects",
      empty: "No projects match this selection.",
      reset: "Show all projects",
      items: [
        "Supply, installation and execution of air ducting, and installation of concealed air conditioning units, for the laboratory of the Saudi Sensing Solutions Company, First Industrial City",
        "Supply, installation and execution of air ducting, and installation of concealed air conditioning units, at the villa of Mr. Munir Al-Turaiki, Talal District",
        "Installation of air ductwork for the Al-Shuwaier villa compound project (as subcontractor)",
        "Ductwork installation and maintenance of air conditioning units for the Shaflout warehouses, Al-Khalidiyah",
        "Supply and installation of air outlets (grilles) and commissioning of air conditioning units at the villa of Mr. Abdulrazzaq Al-Bahar, Al-Rakah",
        "Supply and installation of air outlets (grilles) at the villa of Mr. Zuhair, Al-Fakhriyah",
        "Supply and installation of air conditioning units at the building of Mr. Nasser Salem Lajam, Al-Fakhriyah",
        "Supply, installation and execution of ventilation ducting at the Abdullah Al-Tamimi Company building, First Industrial City",
        "Supply, installation and execution of grill exhaust flues at Al-Ghuroob Al-Jadeed Restaurant, Al-Aziziyah, Al Khobar",
        "Supply, installation and execution of grill exhaust flues at Al-Ghuroob Restaurant, Taybah District, Dammam",
        "Replacement of central air conditioning units at John Crane Saudi Arabia",
        "Relocation of air conditioning units for the Corrosion Prevention Services Company",
        "Supply and installation of ducting at the offices of FAT Logistics Services Company, second floor, Etaam Building"
      ]
    },
    contracts: {
      title: "Annual and temporary maintenance contracts",
      text: "Our contracts cover preventive maintenance of air conditioning systems and follow-up of the units, with periodic reports for each unit to ensure efficient, continuous performance, and any necessary maintenance carried out before units stop working.",
      clients: "Our clients include",
      current: "Ongoing contracts",
      past: "Past contracts",
      badge: "Ongoing today",
      range: "{from} to {to}",
      since: "Since {from}",
      items: [
        "Traffic Signals Factory Company, Second Industrial City",
        "John Crane Saudi Arabia, Second Industrial City",
        "John Crane Saudi Arabia, Jubail Industrial City",
        "Four Directions Company",
        "Villa of Mr. Hani Al-Maktoum, Al Khobar"
      ]
    },
    maintenance: {
      title: "Maintenance work",
      intro: "Many companies, factories and buildings, including:",
      items: [
        "Malfai Apartments, Dammam",
        "Hona Al-Hulm Apartments",
        "Multi Brands Company",
        "Visa Issuance Centre, Al-Rakah",
        "Dammam Radiology Centre",
        "Element Saudi Arabia",
        "Corrosion Prevention Services Company"
      ],
      outro: "And many other establishments, buildings and homes."
    },
    apps: { title: "Service apps", items: ["B8ak (Baytk) app", "Munjz app"] },
    photos: {
      unit: "Central air conditioning unit during works",
      cleaning: "Cleaning an air conditioning unit",
      van: "Our service van"
    },
    contact: {
      title: "Contact us",
      formTitle: "Request a quote",
      labels: { mobile: "Mobile", whatsapp: "WhatsApp", fax: "Fax", email: "Email", address: "Address", cr: "C.R." },
      mobile: "+966 53 455 0898",
      whatsapp: "+966 55 611 8889",
      fax: "+966 13 805 8085",
      address: "2567 Prince Talal Bin Abdulaziz Street, Al Iskan, Dammam 32236, Kingdom of Saudi Arabia",
      map: "View on Google Maps"
    },
    form: {
      who: "Requested by",
      company: "Company or establishment",
      person: "Individual",
      service: "Service",
      choose: "Choose a service",
      other: "Another service",
      type: "Air conditioner type",
      anyType: "Not specified",
      city: "City",
      details: "Short description",
      send: "Send on WhatsApp",
      mail: "Send by email",
      note: "The button opens a ready message for you to review and send yourself. This page does not store your details.",
      needService: "Choose a service first.",
      greeting: "Hello, I would like a quote from Snow Cave For Air Conditioning.",
      subject: "Quote request"
    }
  }
};
