export interface Question {
  id: string;
  skillId: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const SKILL_QUESTIONS: Record<string, Question[]> = {
  fizika: [
    {
      id: 'f1',
      skillId: 'fizika',
      text: 'Nyutonning ikkinchi qonuni formulasini ko\'rsating:',
      options: ['F = m * a', 'E = mc^2', 'P = U * I', 'v = s / t'],
      correctIndex: 0,
      explanation: 'Kuch jism massasi va tezlanishi ko\'paytmasiga teng.'
    },
    {
      id: 'f2',
      skillId: 'fizika',
      text: 'Erkin tushish tezlanishi (g) ning taxminiy qiymati qancha?',
      options: ['5.8 m/s^2', '9.8 m/s^2', '12.4 m/s^2', '3.14 m/s^2'],
      correctIndex: 1,
      explanation: 'Yer sirtida erkin tushish tezlanishi taxminan 9.8 m/s^2 ga teng.'
    },
    {
      id: 'f3',
      skillId: 'fizika',
      text: 'Qaysi asbob bosimni o\'lchash uchun ishlatiladi?',
      options: ['Termometr', 'Barometr', 'Ampermetr', 'Voltmetr'],
      correctIndex: 1,
      explanation: 'Barometr atmosfera bosimini o\'lchash uchun ishlatiladi.'
    }
  ],
  matematika: [
    {
      id: 'm1',
      skillId: 'matematika',
      text: 'Pifagor teoremasi qaysi uchburchaklar uchun amal qiladi?',
      options: ['Teng yonli', 'O\'tkir burchakli', 'To\'g\'ri burchakli', 'Ixtiyoriy'],
      correctIndex: 2,
      explanation: 'Pifagor teoremasi faqat to\'g\'ri burchakli uchburchaklar uchun o\'rinli.'
    },
    {
      id: 'm2',
      skillId: 'matematika',
      text: 'Doira yuzasi formulasini toping:',
      options: ['S = 2πr', 'S = πr^2', 'S = a * b', 'S = 1/2 * b * h'],
      correctIndex: 1,
      explanation: 'Doira yuzasi S = πr^2 formulasi bilan hisoblanadi.'
    }
  ],
  biologiya: [
    {
      id: 'b1',
      skillId: 'biologiya',
      text: 'Inson tanasidagi eng katta organ qaysi?',
      options: ['Jigar', 'O\'pka', 'Teri', 'Yurak'],
      correctIndex: 2,
      explanation: 'Teri inson tanasining eng katta organi hisoblanadi.'
    },
    {
      id: 'b2',
      skillId: 'biologiya',
      text: 'Fotosintez jarayoni o\'simlikning qaysi qismida sodir bo\'ladi?',
      options: ['Ildizda', 'Bargda', 'Guldagi changchilarda', 'Po\'stloqda'],
      correctIndex: 1,
      explanation: 'Fotosintez asosan barglardagi xloroplastlarda sodir bo\'ladi.'
    }
  ],
  mantiq: [
    {
      id: 'l1',
      skillId: 'mantiq',
      text: 'Agar barcha A lar B bo\'lsa va barcha B lar C bo\'lsa, u holda:',
      options: ['Barcha A lar C bo\'ladi', 'Barcha C lar A bo\'ladi', 'Hech qaysi A C emas', 'B C emas'],
      correctIndex: 0,
      explanation: 'Bu mantiqiy sillogizmning asosiy qoidasidir.'
    },
    {
      id: 'l2',
      skillId: 'mantiq',
      text: 'Ketma-ketlikni davom ettiring: 2, 4, 8, 16, ...',
      options: ['20', '24', '32', '64'],
      correctIndex: 2,
      explanation: 'Har bir keyingi son oldingisidan 2 barobar katta.'
    }
  ],
  chizmachilik: [
    {
      id: 'ch1',
      skillId: 'chizmachilik',
      text: 'A4 formatdagi qog\'ozning o\'lchamlari qanday?',
      options: ['210x297 mm', '297x420 mm', '148x210 mm', '420x594 mm'],
      correctIndex: 0,
      explanation: 'Standart A4 varog\'i 210 mm ga 297 mm o\'lchamga ega.'
    },
    {
      id: 'ch2',
      skillId: 'chizmachilik',
      text: 'Chizmachilikda ko\'rinmas chiziqlar qanday chiziladi?',
      options: ['Yaxlit qalin chiziq', 'Shtrix chiziq', 'Shtrix-punktir chiziq', 'To\'lqinli chiziq'],
      correctIndex: 1,
      explanation: 'Ko\'rinmas konturlar shtrix chiziqlar bilan ko\'rsatiladi.'
    }
  ],
  ranglar_nazariyasi: [
    {
      id: 'rn1',
      skillId: 'ranglar_nazariyasi',
      text: 'Asosiy (birlamchi) ranglarni ko\'rsating:',
      options: ['Yashil, To\'q sariq, Binafsha', 'Qizil, Sariq, Ko\'k', 'Oq, Qora, Kulrang', 'Jigarrang, Pushti, Moviy'],
      correctIndex: 1,
      explanation: 'Qizil, sariq va ko\'k ranglar birlamchi ranglar hisoblanadi.'
    }
  ],
  analitika: [
    {
      id: 'a1',
      skillId: 'analitika',
      text: 'Ma\'lumotlar to\'plamidagi eng ko\'p takrorlanadigan qiymat nima deyiladi?',
      options: ['Mediana', 'O\'rta arifmetik', 'Moda', 'Dispersiya'],
      correctIndex: 2,
      explanation: 'Moda - bu ma\'lumotlar to\'plamida eng ko\'p uchraydigan qiymat.'
    }
  ],
  psixologiya: [
    {
      id: 'p1',
      skillId: 'psixologiya',
      text: 'Insonning tashqi muhitga moslashish qobiliyati nima deyiladi?',
      options: ['Temperament', 'Adaptatsiya', 'Introvertlik', 'Kognitivlik'],
      correctIndex: 1,
      explanation: 'Adaptatsiya - bu organizmning atrof-muhit sharoitlariga moslashish jarayoni.'
    }
  ],
  nutq: [
    {
      id: 'n1',
      skillId: 'nutq',
      text: 'Notiqlik san\'atining asosiy maqsadi nima?',
      options: ['Faqat gapirish', 'Tinglovchini ishontirish va ta\'sir o\'tkazish', 'Tez gapirish', 'Baland ovozda gapirish'],
      correctIndex: 1,
      explanation: 'Ritorika (notiqlik) tinglovchiga ta\'sir o\'tkazish va uni ishontirish san\'atidir.'
    }
  ],
  muammo_yechish: [
    {
      id: 'my1',
      skillId: 'muammo_yechish',
      text: 'Muammoni hal qilishning birinchi bosqichi nima?',
      options: ['Yechimni amalga oshirish', 'Muammoni aniqlash va tushunish', 'Natijani baholash', 'Boshqalardan yordam so\'rash'],
      correctIndex: 1,
      explanation: 'Har qanday muammoni yechish uni to\'g\'ri aniqlashdan boshlanadi.'
    },
    {
      id: 'my2',
      skillId: 'muammo_yechish',
      text: 'Muammoni yechishda "algoritm" nima?',
      options: ['Tasodifiy harakatlar', 'Aniq ketma-ketlikdagi ko\'rsatmalar to\'plami', 'Muammoni tashlab ketish', 'Faqat kompyuter kodi'],
      correctIndex: 1,
      explanation: 'Algoritm - bu ma\'lum bir natijaga erishish uchun bajariladigan aniq amallar tartibi.'
    }
  ],
  diqqat: [
    {
      id: 'd1',
      skillId: 'diqqat',
      text: 'Diqqatni jamlashni yaxshilash uchun qaysi usul eng samarali?',
      options: ['Bir vaqtning o\'zida ko\'p ish qilish', 'Pomodoro texnikasi (tanaffuslar bilan ishlash)', 'Musiqani baland qo\'yish', 'Uyquni kamaytirish'],
      correctIndex: 1,
      explanation: 'Pomodoro texnikasi diqqatni bir vazifaga qaratishga yordam beradi.'
    },
    {
      id: 'd2',
      skillId: 'diqqat',
      text: 'Inson diqqati o\'rtacha necha daqiqa davomida yuqori darajada bo\'lishi mumkin?',
      options: ['5-10 daqiqa', '20-40 daqiqa', '2-3 soat', 'Butun kun'],
      correctIndex: 1,
      explanation: 'Inson miyasi odatda 20-40 daqiqa davomida maksimal diqqatni saqlay oladi.'
    }
  ],
  kreativlik: [
    {
      id: 'k1',
      skillId: 'kreativlik',
      text: '"Brainstorming" (Aqliy hujum) usulining asosiy qoidasi nima?',
      options: ['Faqat to\'g\'ri g\'oyalarni aytish', 'G\'oyalarni tanqid qilmasdan ko\'p variantlar aytish', 'Tezda bitta qarorga kelish', 'Jim o\'tirish'],
      correctIndex: 1,
      explanation: 'Aqliy hujumda miqdor sifatdan muhimroq va tanqid taqiqlanadi.'
    }
  ],
  'ux/ui': [
    {
      id: 'ux1',
      skillId: 'ux/ui',
      text: 'UI (User Interface) nima?',
      options: ['Foydalanuvchi tajribasi', 'Foydalanuvchi interfeysi (tashqi ko\'rinish)', 'Ma\'lumotlar bazasi', 'Server kodi'],
      correctIndex: 1,
      explanation: 'UI - bu ilova yoki saytning vizual qismi va tugmalari.'
    },
    {
      id: 'ux2',
      skillId: 'ux/ui',
      text: 'UX (User Experience) dizaynining asosiy maqsadi nima?',
      options: ['Foydalanuvchi uchun mahsulotni qulay va foydali qilish', 'Faqat chiroyli rasm chizish', 'Dasturni tezroq ishlatish', 'Ranglarni tanlash'],
      correctIndex: 0,
      explanation: 'UX dizayn foydalanuvchining mahsulot bilan o\'zaro aloqasini yaxshilashga qaratilgan.'
    }
  ],
  muloqot: [
    {
      id: 'mul1',
      skillId: 'muloqot',
      text: '"Faol tinglash" nima?',
      options: ['Faqat jim turish', 'Suhbatdoshga e\'tibor berish va uni tushunishga harakat qilish', 'O\'z navbatini kutish', 'Suhbatni bo\'lish'],
      correctIndex: 1,
      explanation: 'Faol tinglash - bu suhbatdoshni tushunish va unga qayta aloqa berishdir.'
    },
    {
      id: 'mul2',
      skillId: 'muloqot',
      text: 'No-verbal muloqotga nimalar kiradi?',
      options: ['Faqat so\'zlar', 'Yuz ifodasi, imo-ishoralar va tana tili', 'Elektron pochta', 'Telefon qo\'ng\'irog\'i'],
      correctIndex: 1,
      explanation: 'No-verbal muloqot so\'zlarsiz, tana tili orqali uzatiladigan ma\'lumotdir.'
    }
  ],
  "mas'uliyat": [
    {
      id: 'mas1',
      skillId: "mas'uliyat",
      text: 'Mas\'uliyatli inson xato qilganda nima qiladi?',
      options: ['Boshqalarni ayblaydi', 'Xatosini tan oladi va uni tuzatishga harakat qiladi', 'Xatosini yashiradi', 'Hech narsa qilmaydi'],
      correctIndex: 1,
      explanation: 'O\'z xatosini tan olish va tuzatish mas\'uliyatning belgisidir.'
    }
  ],
  tezkor_qaror: [
    {
      id: 'tq1',
      skillId: 'tezkor_qaror',
      text: 'Favqulodda vaziyatda tezkor qaror qabul qilish uchun nima muhim?',
      options: ['Vahimaga tushish', 'Vaziyatni tez baholash va ustuvorlikni aniqlash', 'Uzoq o\'ylash', 'Qaror qabul qilmaslik'],
      correctIndex: 1,
      explanation: 'Tezkor qaror uchun sovuqqonlik va vaziyatni tezkor tahlil qilish kerak.'
    }
  ],
  empatiya: [
    {
      id: 'e1',
      skillId: 'empatiya',
      text: 'Empatiya nima?',
      options: ['Boshqalarga buyruq berish', 'Boshqalarning his-tuyg\'ularini tushunish va his qilish', 'Faqat o\'zini o\'ylash', 'Boshqalarga achinish'],
      correctIndex: 1,
      explanation: 'Empatiya - bu o\'zini boshqa inson o\'rniga qo\'ya olish qobiliyati.'
    },
    {
      id: 'e2',
      skillId: 'empatiya',
      text: 'Shifokor uchun empatiya nima uchun muhim?',
      options: ['Vaqtni tejash uchun', 'Bemor bilan ishonchli aloqa o\'rnatish va uni yaxshiroq tushunish uchun', 'Dori yozish uchun', 'Maoshni oshirish uchun'],
      correctIndex: 1,
      explanation: 'Empatiya bemorning holatini yaxshiroq tushunishga va davolash samaradorligini oshirishga yordam beradi.'
    }
  ],
  tizimli_fikrlash: [
    {
      id: 'tf1',
      skillId: 'tizimli_fikrlash',
      text: 'Tizimli fikrlash nima?',
      options: ['Faqat bitta qismga qarash', 'Narsalarni bir-biri bilan bog\'liq qismlar sifatida ko\'rish', 'Tartibsiz o\'ylash', 'Faqat natijani o\'ylash'],
      correctIndex: 1,
      explanation: 'Tizimli fikrlash - bu murakkab tizimlarning qismlari orasidagi bog\'liqlikni tushunish.'
    }
  ],
  aniqlik: [
    {
      id: 'an1',
      skillId: 'aniqlik',
      text: 'Muhandislikda aniqlik nima uchun muhim?',
      options: ['Chiroyli ko\'rinish uchun', 'Xavfsizlik va tizimning to\'g\'ri ishlashi uchun', 'Vaqtni tejash uchun', 'Hech qanday ahamiyati yo\'q'],
      correctIndex: 1,
      explanation: 'Kichik xato ham katta falokatga olib kelishi mumkin, shuning uchun aniqlik hayotiy muhim.'
    }
  ],
  liderlik: [
    {
      id: 'lid1',
      skillId: 'liderlik',
      text: 'Yaxshi liderning asosiy vazifasi nima?',
      options: ['Faqat buyruq berish', 'Jamoani ruhlantirish va umumiy maqsad sari yetaklash', 'Hamma ishni o\'zi qilish', 'Eng ko\'p maosh olish'],
      correctIndex: 1,
      explanation: 'Lider jamoani birlashtiradi va ularni rivojlanishga undaydi.'
    },
    {
      id: 'lid2',
      skillId: 'liderlik',
      text: 'Liderlikda "delegatsiya" nima?',
      options: ['Hamma ishni o\'zi qilish', 'Vazifalarni jamoa a\'zolariga ishonib topshirish', 'Ishdan qochish', 'Jamoani jazolash'],
      correctIndex: 1,
      explanation: 'Delegatsiya - bu mas\'uliyatni taqsimlash va boshqalarga rivojlanish imkonini berishdir.'
    }
  ],
  sotuv: [
    {
      id: 'sot1',
      skillId: 'sotuv',
      text: 'Sotuvda "mijoz ehtiyojini aniqlash" nima uchun kerak?',
      options: ['Mijozga keraksiz narsani sotish uchun', 'Mijozga haqiqatda yordam beradigan mahsulotni taklif qilish uchun', 'Vaqtni cho\'zish uchun', 'Narxni oshirish uchun'],
      correctIndex: 1,
      explanation: 'Mijozning muammosini hal qiladigan mahsulot eng yaxshi sotiladi.'
    }
  ],
  tavakkalchilik: [
    {
      id: 'tav1',
      skillId: 'tavakkalchilik',
      text: 'Tadbirkorlikda "oqilona tavakkal" nima?',
      options: ['O\'ylamasdan pul tikish', 'Xavflarni tahlil qilib, foyda ehtimolini baholash', 'Hech qachon tavakkal qilmaslik', 'Faqat omadga ishonish'],
      correctIndex: 1,
      explanation: 'Tavakkalchilik hisoblangan va tahlil qilingan bo\'lishi kerak.'
    }
  ],
  strategiya: [
    {
      id: 'str1',
      skillId: 'strategiya',
      text: 'Strategiya nima?',
      options: ['Bugungi reja', 'Uzoq muddatli maqsadlarga erishish rejasi', 'Faqat orzu qilish', 'Tezkor qaror'],
      correctIndex: 1,
      explanation: 'Strategiya - bu kelajakdagi katta maqsadlarga olib boruvchi yo\'l xaritasi.'
    },
    {
      id: 'str2',
      skillId: 'strategiya',
      text: 'SWOT tahlili nima uchun ishlatiladi?',
      options: ['Faqat xarajatlarni hisoblash uchun', 'Kuchli, kuchsiz tomonlar, imkoniyatlar va xavflarni aniqlash uchun', 'Xodimlarni ishga olish uchun', 'Reklama berish uchun'],
      correctIndex: 1,
      explanation: 'SWOT tahlili strategik rejalashtirishning asosiy vositasidir.'
    }
  ],
  sabr: [
    {
      id: 'sab1',
      skillId: 'sabr',
      text: 'O\'qituvchilikda sabr nima uchun kerak?',
      options: ['Vaqt o\'tishi uchun', 'Har bir o\'quvchining o\'zlashtirish tezligi har xilligi uchun', 'Jazolash uchun', 'Darsni tugatish uchun'],
      correctIndex: 1,
      explanation: 'Hamma bolalar har xil, ularga tushuntirish uchun sabr va vaqt kerak.'
    }
  ],
  metodika: [
    {
      id: 'met1',
      skillId: 'metodika',
      text: 'Ta\'lim metodikasi nima?',
      options: ['Kitob o\'qish', 'Bilim berishning eng samarali usullari va yo\'llari', 'Maktab binosi', 'Dars jadvali'],
      correctIndex: 1,
      explanation: 'Metodika - bu qanday qilib oson va tushunarli o\'rgatish haqidagi fan.'
    }
  ]
};
