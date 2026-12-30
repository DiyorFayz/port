// ============================================================
// 📝 BARCHA MA'LUMOTLAR SHU YERDA — Tillar bo'yicha tahrirlash mumkin!
// ============================================================

const SITE_DATA = {
  uz: {
    profile: {
      name: "Diyorbek Fayzullayev",
      bio: "AI kontent kreator | Klinik farmatsevt",
      phone: "+998 91 411 03 12",
      tagline: "Salom, men sizga mana shunday portfolio yasab beraman!",
      avatar: "avatar.webp",
      verified: true,
    },
    socials: [],
    links: [
      {
        id: "5",
        title: "Instagram",
        description: "@diyor_fayz",
        url: "https://instagram.com/diyor_fayz",
        icon: "instagram",
        isFeatured: false,
      },
      {
        id: "3",
        title: "Telegram Kanal",
        description: "Kunlik foydali AI yangiliklar",
        url: "https://t.me/Diyorbek_tukhtasinovich",
        icon: "telegram",
        isFeatured: false,
      },
      {
        id: "2",
        title: "YouTube Kanal",
        description: "AI va farmatsevtika bo'yicha videolar",
        url: "https://youtube.com/@diyorbek8881",
        icon: "youtube",
        isFeatured: false,
      },
      {
        id: "6",
        title: "vidal.ru",
        description: "Dori vositalari ma'lumotnomasi",
        url: "https://www.vidal.ru",
        icon: "pill",
        isFeatured: false,
      },
      {
        id: "7",
        title: "Tibbiy maqolalar",
        description: "PubMed — Ilmiy va tibbiy maqolalar bazasi",
        url: "https://pubmed.ncbi.nlm.nih.gov/",
        icon: "book",
        isFeatured: false,
      },
    ],
    projects: {
      title: "🎮 Loyihalarim",
      items: [
        {
          title: "Taklifnoma",
          description: "Maxsus taklifnoma loyihasi (Vercel'da joylashtirilgan)",
          url: "https://taklifnoma-ecru-ten.vercel.app/",
          icon: "mail"
        },
        {
          title: "Nufuz O'quv markazi",
          description: "Ingliz tili, IELTS va CEFR o'quv markazi veb-sayti",
          url: "https://nufuz-llc-gold.vercel.app/",
          icon: "school"
        },
        {
          title: "LabPharmi.uz",
          description: "LabPharmi veb-sayti",
          url: "https://labpharmi.uz/",
          icon: "labpharmi_icon.webp"
        }
      ]
    },
    experience: {
      title: "💼 Ish tajribasi",
      items: [
        {
          period: "2021-2022",
          role: "Farmatsevt",
          company: '"Best pharm" MCHJ',
          location: "Yunusobod tuman, Chinobod ko'chasi",
        },
        {
          period: "2022-2024",
          role: "Farmatsevt",
          company: '"Abdujalil medical" MCHJ',
          location: "Chilonzor tuman, Qatortol ko'chasi",
        },
        {
          period: "2024-2025",
          role: "Dorixona direktori",
          company: '"Dorixona 77" MCHJ',
          location: "Olmazor tumani",
        },
        {
          period: "2025-2026",
          role: "Bosh mutaxassis",
          company: "Buxoro davlat tibbiyot instituti",
          location: "Ofis registrator boshqarmasi",
        },
        {
          period: "2026 - Hozirda",
          role: "Kichik ilmiy xodim",
          company: "Toshkent farmatsevtika instituti",
          location: "Innovatsion ilmiy laboratoriya",
        },
      ]
    },
    education: {
      title: "🎓 Ta'lim",
      items: [
        {
          period: "2020-2025",
          institution: "Toshkent farmatsevtika instituti",
          degree: "Bakalavr"
        },
        {
          period: "2026-2028",
          institution: "Toshkent farmatsevtika instituti",
          specialty: "Eksperimental va sport farmakologiyasi",
          degree: "Magistratura"
        }
      ]
    },
    certificates: {
      title: "📜 Sertifikatlar",
      items: [
        {
          title: "IELTS 7.0 Sertifikati",
          image: "ielts_certificate.webp",
          description: "Xalqaro ingliz tili imtihonidan olingan 7.0 ball sertifikati."
        },
        {
          title: "IQ Sertifikati (150 ball)",
          image: "iq_certificate.webp",
          description: "IQ darajasini aniqlash testidan olingan 150 ballik natija sertifikati."
        }
      ]
    },
  },
  ru: {
    profile: {
      name: "Диёрбек Файзуллаев",
      bio: "AI контент-креатор | Клинический фармацевт",
      phone: "+998 91 411 03 12",
      tagline: "Здравствуйте, я создам для вас такое же портфолио!",
      avatar: "avatar.webp",
      verified: true,
    },
    socials: [],
    links: [
      {
        id: "5",
        title: "Instagram",
        description: "@diyor_fayz",
        url: "https://instagram.com/diyor_fayz",
        icon: "instagram",
        isFeatured: false,
      },
      {
        id: "3",
        title: "Telegram Канал",
        description: "Ежедневные полезные новости об ИИ",
        url: "https://t.me/Diyorbek_tukhtasinovich",
        icon: "telegram",
        isFeatured: false,
      },
      {
        id: "2",
        title: "YouTube Канал",
        description: "Видео об ИИ и фармакологии",
        url: "https://youtube.com/@diyorbek8881",
        icon: "youtube",
        isFeatured: false,
      },
      {
        id: "6",
        title: "vidal.ru",
        description: "Справочник лекарственных средств",
        url: "https://www.vidal.ru",
        icon: "pill",
        isFeatured: false,
      },
      {
        id: "7",
        title: "Медицинские статьи",
        description: "PubMed — База научных и медицинских публикаций",
        url: "https://pubmed.ncbi.nlm.nih.gov/",
        icon: "book",
        isFeatured: false,
      },
    ],
    projects: {
      title: "🎮 Проекты",
      items: [
        {
          title: "Пригласительный",
          description: "Интерактивный проект приглашения (размещен на Vercel)",
          url: "https://taklifnoma-ecru-ten.vercel.app/",
          icon: "mail"
        },
        {
          title: "Nufuz O'quv markazi",
          description: "Сайт учебного центра: курсы IELTS, CEFR и английского языка",
          url: "https://nufuz-llc-gold.vercel.app/",
          icon: "school"
        },
        {
          title: "LabPharmi.uz",
          description: "Веб-сайт LabPharmi",
          url: "https://labpharmi.uz/",
          icon: "labpharmi_icon.webp"
        }
      ]
    },
    experience: {
      title: "💼 Опыт работы",
      items: [
        {
          period: "2021-2022",
          role: "Фармацевт",
          company: 'ООО "Best pharm"',
          location: "Юнусабадский район, ул. Чинабад",
        },
        {
          period: "2022-2024",
          role: "Фармацевт",
          company: 'ООО "Abdujalil medical"',
          location: "Чиланзарский район, ул. Катартал",
        },
        {
          period: "2024-2025",
          role: "Директор аптеки",
          company: 'ООО "Dorixona 77"',
          location: "Алмазарский район",
        },
        {
          period: "2025-2026",
          role: "Главный специалист",
          company: "Бухарский государственный медицинский институт",
          location: "Управление офис-регистратора",
        },
        {
          period: "2026 - Наст. время",
          role: "Младший научный сотрудник",
          company: "Ташкентский фармацевтический институт",
          location: "Инновационная научная лаборатория",
        },
      ]
    },
    education: {
      title: "🎓 Образование",
      items: [
        {
          period: "2020-2025",
          institution: "Ташкентский фармацевтический институт",
          degree: "Бакалавриат"
        },
        {
          period: "2026-2028",
          institution: "Ташкентский фармацевтический институт",
          specialty: "Экспериментальная и спортивная фармакология",
          degree: "Магистратура"
        }
      ]
    },
    certificates: {
      title: "📜 Сертификаты",
      items: [
        {
          title: "Сертификат IELTS 7.0",
          image: "ielts_certificate.webp",
          description: "Сертификат международного экзамена по английскому языку с баллом 7.0."
        },
        {
          title: "Сертификат IQ (150 баллов)",
          image: "iq_certificate.webp",
          description: "Сертификат международного тестирования IQ с результатом 150 баллов."
        }
      ]
    },
  },
  en: {
    profile: {
      name: "Diyorbek Fayzullayev",
      bio: "AI Content Creator | Clinical Pharmacist",
      phone: "+998 91 411 03 12",
      tagline: "Hello, I will build you a portfolio just like this!",
      avatar: "avatar.webp",
      verified: true,
    },
    socials: [],
    links: [
      {
        id: "5",
        title: "Instagram",
        description: "@diyor_fayz",
        url: "https://instagram.com/diyor_fayz",
        icon: "instagram",
        isFeatured: false,
      },
      {
        id: "3",
        title: "Telegram Channel",
        description: "Daily useful AI news",
        url: "https://t.me/Diyorbek_tukhtasinovich",
        icon: "telegram",
        isFeatured: false,
      },
      {
        id: "2",
        title: "YouTube Channel",
        description: "Videos about AI and pharmacology",
        url: "https://youtube.com/@diyorbek8881",
        icon: "youtube",
        isFeatured: false,
      },
      {
        id: "6",
        title: "vidal.ru",
        description: "Reference guide for medicines",
        url: "https://www.vidal.ru",
        icon: "pill",
        isFeatured: false,
      },
      {
        id: "7",
        title: "Medical Articles",
        description: "PubMed — Biomedical & scientific literature",
        url: "https://pubmed.ncbi.nlm.nih.gov/",
        icon: "book",
        isFeatured: false,
      },
    ],
    projects: {
      title: "🎮 Projects",
      items: [
        {
          title: "Invitation",
          description: "Interactive invitation project (hosted on Vercel)",
          url: "https://taklifnoma-ecru-ten.vercel.app/",
          icon: "mail"
        },
        {
          title: "Nufuz O'quv markazi",
          description: "Learning center website for IELTS, CEFR and English courses",
          url: "https://nufuz-llc-gold.vercel.app/",
          icon: "school"
        },
        {
          title: "LabPharmi.uz",
          description: "LabPharmi website",
          url: "https://labpharmi.uz/",
          icon: "labpharmi_icon.webp"
        }
      ]
    },
    experience: {
      title: "💼 Work Experience",
      items: [
        {
          period: "2021-2022",
          role: "Pharmacist",
          company: '"Best pharm" LLC',
          location: "Yunusabad district, Chinabad street",
        },
        {
          period: "2022-2024",
          role: "Pharmacist",
          company: '"Abdujalil medical" LLC',
          location: "Chilanzar district, Qatortol street",
        },
        {
          period: "2024-2025",
          role: "Pharmacy Director",
          company: '"Dorixona 77" LLC',
          location: "Olmazor district",
        },
        {
          period: "2025-2026",
          role: "Chief Specialist",
          company: "Bukhara State Medical Institute",
          location: "Office Registrar Department",
        },
        {
          period: "2026 - Present",
          role: "Junior Research Fellow",
          company: "Tashkent Pharmaceutical Institute",
          location: "Innovative Scientific Laboratory",
        },
      ]
    },
    education: {
      title: "🎓 Education",
      items: [
        {
          period: "2020-2025",
          institution: "Tashkent Pharmaceutical Institute",
          degree: "Bachelor's degree"
        },
        {
          period: "2026-2028",
          institution: "Tashkent Pharmaceutical Institute",
          specialty: "Experimental and Sports Pharmacology",
          degree: "Master's degree"
        }
      ]
    },
    certificates: {
      title: "📜 Certificates",
      items: [
        {
          title: "IELTS 7.0 Certificate",
          image: "ielts_certificate.webp",
          description: "International English Language Testing System certificate with an overall band score of 7.0."
        },
        {
          title: "IQ Certificate (150 score)",
          image: "iq_certificate.webp",
          description: "International IQ test certificate with an overall score of 150."
        }
      ]
    },
  },
};
