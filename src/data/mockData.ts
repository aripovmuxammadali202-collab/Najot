import { Book, Comment, AdCampaign } from '../types';

export const INITIAL_BOOKS: Book[] = [
  // 1-sinf
  {
    id: 'grade-1-alifbe',
    title: 'Alifbe (1-Sinf)',
    author: 'T. Gʻafforova, E. Shodmonov',
    description: 'Boshlangʻich sinf oʻquvchilari uchun savod oʻrgatish, harflar dunyosi va ilk jumlalar tuzish darsligi. Najot Taʼlim boshlangʻich koʻnikmalar boʻlimi tavsiyasi.',
    price: 55000,
    type: 'ebook',
    grade: 1,
    coverColor: 'from-blue-600 to-cyan-500',
    rating: 4.8,
    pages: [
      '1-SAHIFA: Harflar olamiga xush kelibsiz! Alifbeda 29 ta harf bor. A - harfi tilimizdagi eng asosiy unli tovushlardan biridir. Masalan: Anor, Assalomu alaykum, Alma.',
      '2-SAHIFA: Assalomu alaykum maktab! Maktabimiz bizga bilim, odob va ziyo beruvchi muqaddas maskandir. Oʻqing, izlaning va buyuk inson boʻling!',
      '3-SAHIFA: Odob nima? Kattaga hurmat, kichikka izzat qilish oʻzbek farzandlarining asosiy fazilatidir. Najot Taʼlim maktabida ham odob doimo birinchi oʻrinda turadi.',
      '4-SAHIFA: Kitob bizning eng sodiq doʻstimizdir. Kim koʻp kitob oʻqisa, uning tili shirin, fikri tiniq, kelajagi esa yorqin boʻladi.'
    ]
  },
  {
    id: 'grade-1-matematika',
    title: 'Matematika Quvonchi (1-Sinf)',
    author: 'A. Abduhalimov, L. Oʻrinboyeva',
    description: 'Raqamlar, oddiy qoʻshish va ayirish amallari hamda mantiqiy fikrlashni rivojlantiruvchi qiziqarli darslik.',
    price: 59000,
    type: 'audiobook',
    grade: 1,
    coverColor: 'from-indigo-600 to-purple-500',
    rating: 4.6,
    pages: [
      '1-SAHIFA: Sonlar va raqamlar nima? 1 dan 10 gacha boʻlgan sonlar olami. 1, 2, 3, 4, 5, 6, 7, 8, 9, 10. Keling birgalikda sanaymiz!',
      '2-SAHIFA: Qoʻshish va ayirish amallari. Agar sizda 2 ta olma boʻlsa, Temurbek sizga yana 3 ta olma bersa, jami nechta olma boʻladi? Albatta, 5 ta!',
      '3-SAHIFA: Shakllar bilan tanishamiz. Doira, uchburchak, toʻrtburchak. Bu geometrik shakllar hayotimizda har qadamda uchraydi.'
    ],
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '12:45'
  },
  // 5-sinf
  {
    id: 'grade-5-tarix',
    title: 'Vatan Tarixi (5-Sinf - Audio va Elektron)',
    author: 'K. Usmonov, M. Sodiqov',
    description: 'Qadimgi Turon xalqlari, buyuk shaharlarimiz boʻlmish Samarqand, Buxoro, Xiva tarixi hamda ulugʻ bobokalonlarimiz haqida hikoyalar.',
    price: 65000,
    type: 'audiobook',
    grade: 5,
    coverColor: 'from-amber-700 to-yellow-600',
    rating: 4.9,
    pages: [
      '1-SAHIFA: Buyuk bobolarimiz yurti Turon. Bizning tuproqlarimiz juda boy tarixga ega. Temuriylar, Baburiylar davlati jahon sivilizatsiyasiga ulkan hissa qoʻshgan.',
      '2-SAHIFA: Samarqand - yer yuzining sayqali. Bu koʻhna shahar Amir Temur saltanatining poytaxti boʻlgan va Registon maydoni hanuzgacha butun dunyoni hayratga soladi.',
      '3-SAHIFA: Buyuk allomalarimiz: Al-Xorazmiy (algebra asoschisi), Ibn Sino (tibbiyot sultoni), Ulugʻbek (yulduzlar hukmdori). Ular bilan faxrlanamiz!'
    ],
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '24:15'
  },
  // 9-sinf
  {
    id: 'grade-9-biologiya',
    title: 'Sitologiya va Genetika Asoslari (9-Sinf)',
    author: 'A. Toʻxtayev, J. Hamidov',
    description: 'Hujayra tuzilishi, irsiyat va oʻzgaruvchanlik, DNK, RNK hamda tirik organizmlarning mikroskopik sirlarini ochib beruvchi chuqurlashtirilgan darslik.',
    price: 75000,
    type: 'ebook',
    grade: 9,
    coverColor: 'from-green-600 to-emerald-500',
    rating: 4.4,
    pages: [
      '1-SAHIFA: Hujayra oziqlanishi va nafas olishi. Hujayra hayotning eng kichik tarkibiy birligidir. Unda membranalar, yadro, mitoxondriyalar va sitoplazma muhim vazifalarni bajaradi.',
      '2-SAHIFA: Gregor Mendelning irsiyat qonunlari. Dominant va retsessiv genlar chatishishi natijasida belgilarni nasldan-naslga oʻtishi fanning zanjiridir.',
      '3-SAHIFA: DNK sarmoyasi. Deoksiribonuklein kislotasi organizmning butun genetik maʼlumotlarini oʻzida saqlaydi va dublyaj qilinadi.'
    ]
  },
  // 11-sinf
  {
    id: 'grade-11-astronomiya',
    title: 'Koinot Sirlari va Astronomiya (11-Sinf)',
    author: 'Sh. Eshgobilov, B. Sultonov',
    description: 'Yulduzlar, qora tuynuklar, galaktikalar tuzilishi hamda zamonaviy astrofizika asoslari. Koinotning cheksizligini oʻrganing.',
    price: 89000,
    type: 'ebook',
    grade: 11,
    coverColor: 'from-slate-800 via-indigo-950 to-purple-900',
    rating: 4.9,
    pages: [
      '1-SAHIFA: Somon Yoʻli galaktikamiz va Quyosh tizimi. Sayyoramiz koinotdagi millionlab yulduzlardan biri boʻlgan Quyosh atrofida aylanadi.',
      '2-SAHIFA: Qora tuynuk nima? Bu oʻta ulkan gravitatsiya kuchi evaziga yorugʻlikni ham oʻziga tortadigan kosmik obyektdir. Vaqt va makon bu yerda oʻzgaradi.',
      '3-SAHIFA: Mirzo Ulugʻbek rasadxonasi. Samarqandda qurilgan rasadxona va undagi ulkan sekstant yordamida buyuk bobomiz yulduzlar jadvalini nihoyatda aniq tuzgan.'
    ]
  },

  // Najot Ta'lim Professional IT Books
  {
    id: 'it-frontend-react',
    title: 'Frontend React va Zamonaviy Web (Premium IT)',
    author: 'Najot Taʼlim Ustozlari',
    description: 'Zamonaviy Javascript, Typescript, React.js komponentlari va yuqori daromadli frontend dasturchi boʻlish uchun moʻljallangan maxsus oʻquv qoʻllanma.',
    price: 120000,
    type: 'ebook',
    grade: 'it',
    coverColor: 'from-orange-600 to-amber-500',
    rating: 5.0,
    isPremium: true,
    pages: [
      '1-SAHIFA: Najot Taʼlim Frontend yoʻnalishiga xush kelibsiz! React - faol va komponentlarga asoslangan interfeys yaratish uchun eng ommabop kutubxonadir.',
      '2-SAHIFA: State va Props tushunchalari. Reactda maʼlumotlar tepadan pastga yoʻnaltiriladi. useState orqali oʻzgaruvchan holatlarni boshqaramiz va interfeysni dinamik qilamiz.',
      '3-SAHIFA: Virtual DOM va ishlash tezligi. React toʻgʻridan-toʻgʻri brauzer DOMiga yozmasdan, oʻzining xotiradagi nusxasi bilan solishtiradi va faqat kerakli qismini oʻzgartiradi. Bu tezlikni bir necha barobar oshiradi!',
      '4-SAHIFA: API bilan ishlash va useEffect muvozanati. Server maʼlumotlarini yuklashda infinite loops yaratmaslik uchun dependency listlar bilan ehtiyotkor boʻlish darkor.'
    ]
  },
  {
    id: 'it-smm-art',
    title: 'SMM va Raqamli Marketing sanʼati',
    author: 'Temurbek Adhamov (Tafakkur)',
    description: 'Brendni rivojlantirish, kreativ postlar, auditoriyani jalb qilish va millionli savdolar qilish sirlari haqida darslik.',
    price: 95000,
    type: 'audiobook',
    grade: 'it',
    coverColor: 'from-rose-600 via-orange-500 to-yellow-500',
    rating: 4.9,
    isPremium: true,
    pages: [
      '1-SAHIFA: SMM nima? Ijtimoiy tarmoqlar marketingi - brendingizni xaridor bilan bogʻlovchi bevosita yoʻldir. Kontent qirol, tarqatish esa qirolichadir.',
      '2-SAHIFA: Auditoriya psixologiyasi. Insonga mahsulot emas, balki undan keladigan his-tuygʻuni va foydani soting. Shunda siz muvaffaqiyatga erishasiz.',
      '3-SAHIFA: Najot Taʼlimda SMM oʻrganayotgan yoshlar hozirda yirik brendlar bilan ishlaydi va oʻz shaxsiy agentliklarini ochishmoqda.'
    ],
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '18:50'
  },
  {
    id: 'it-backend-python',
    title: 'Python Backend va Django Muvaffaqiyati',
    author: 'Najot Taʼlim Mentorlari',
    description: 'Python dasturlash tili asoslari, Django framework, PostgreSQL maʼlumotlar bazasi va xavfsiz API serverlar qurish qoʻllanmasi.',
    price: 110000,
    type: 'ebook',
    grade: 'it',
    coverColor: 'from-teal-700 via-emerald-600 to-green-500',
    rating: 4.8,
    isPremium: true,
    pages: [
      '1-SAHIFA: Backend - veb-saytning koʻrinmas miyasidir. Python tili esa soddaligi va oʻqilish qulayligi bilan dunyoda birinchi oʻrinda turadi.',
      '2-SAHIFA: Django arxitekturasi: Model-View-Template (MVT). Maʼlumotlar bazasi bilan aloqadorlikni osonlashtiruvchi ORM tizimi ishingizni 10 barobargacha tezlashtiradi.',
      '3-SAHIFA: Xavfsizlik eng muhim mezon. API soʻrovlarini himoya qilish, parollarni xesh qilish va sql-injectionga qarshi filtrlash bevosita Najot Taʼlim darslarida chuqur oʻrgatiladi.'
    ]
  },
  {
    id: 'it-graphic-design',
    title: 'Vizual Sanʼat va Grafik Dizayn Asoslari',
    author: 'Oripov Muhammadali',
    description: 'Adobe Photoshop, Illustrator, Figma, ranglar nazariyasi, tipografika va mukammal brending yaratish darsligi. Asoschidan maxsus sovgʻa.',
    price: 105000,
    type: 'audiobook',
    grade: 'it',
    coverColor: 'from-fuchsia-700 via-pink-600 to-rose-500',
    rating: 5.0,
    isPremium: true,
    pages: [
      '1-SAHIFA: Grafik dizayn - bu vizual fikrni yetkazishdir. Har bir rang insonda oʻziga yarasha hissiyot uygʻotadi. Misol uchun, qora hashamat va sirni anglatsa, toʻq sariq faollik va ishtiyoqni ifodalaydi.',
      '2-SAHIFA: Tipografika ahamiyati. Toʻgʻri tanlangan shrift oʻquvchining kayfiyatiga bevosita taʼsir qiladi. Biz Najot Taʼlim ilovasida "Inter" va "Space Grotesk" shriftlarini bejizga qoʻllamadik!',
      '3-SAHIFA: Kompozitsiya qonuniyatlari: Diqqat nuqtasi, contrast va oltin nisbat. Bu tamoyillar yordamida yaratilgan har qanday visual asar doimo yuqori baholanadi.'
    ],
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    duration: '32:10'
  }
];

export const INITIAL_COMMENTS: Comment[] = [
  {
    id: 'comm-1',
    bookId: 'it-frontend-react',
    authorName: 'Sardorbek Rahimov',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: 'Najot Taʼlimda frontend oʻqiyapman. Bu kitob darslarimiz bilan bir-biriga tushib ketdi. Reactni tushunishni juda osonlashtirdi!',
    timestamp: '2026-05-22'
  },
  {
    id: 'comm-2',
    bookId: 'it-frontend-react',
    authorName: 'Shahzoda Olimova',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: 'Ajoyib kitob! Har bir sahifani oʻqiganimda virtual pul berilishi esa oʻqish ishtiyoqini yanada oshirib yubordi. Judayam ijodkorona yondashuv!',
    timestamp: '2026-05-21'
  },
  {
    id: 'comm-3',
    bookId: 'grade-1-alifbe',
    authorName: 'Jasur Mavlonov',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    rating: 4,
    text: 'Ukam uchun sotib oldim, juda ham sodda va rasmlar bilan chiroyli bezatilgan ekan. Offline ishlashi yoqdi!',
    timestamp: '2026-05-20'
  },
  {
    id: 'comm-4',
    bookId: 'grade-11-astronomiya',
    authorName: 'Bobur Bobomurodov',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: 'Koinot haqidagi kitoblarga qiziqaman, Ulugʻbek rasadxonasi bilan bogʻlab yoritilgani menga juda ham manzur boʻldi.',
    timestamp: '2026-05-22'
  },
  {
    id: 'comm-5',
    bookId: 'it-graphic-design',
    authorName: 'Asadbek Toshpoʻlatov',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: 'Asoschining kitobi haqiqatan oʻzgacha! Oripov Muhammadali va Temurbek Adhamovning ishlari bilan tanishmiz, hammaga tavsiya etaman.',
    timestamp: '2026-05-22'
  }
];

export const ADS: AdCampaign[] = [
  {
    id: 'ad-nt-bootcamp',
    title: 'Najot Taʼlim - Sifatli IT Kurslari',
    subtitle: 'Uzbekistondagi eng nufuzli IT maktabida oʻqing: Frontend, Node.js Backend, Grafik Dizayn hamda SMM.',
    image: 'https://picsum.photos/seed/najotedu/800/400',
    linkText: 'Kurslarga Yozilish',
    themeColor: 'from-orange-600 to-red-600'
  },
  {
    id: 'ad-nt-scholarship',
    title: 'Muhammadali va Temurbek Granatlari',
    subtitle: 'Eng faol kitobxonlar va iqtidorli oʻquvchilar uchun 100% gacha bepul oʻqish imkoniyati!',
    image: 'https://picsum.photos/seed/scholar/800/400',
    linkText: 'Grantda Qatnashish',
    themeColor: 'from-purple-600 to-indigo-600'
  },
  {
    id: 'ad-nt-club',
    title: 'IT Kitobxonlar Jamiyati',
    subtitle: 'Najot Taʼlim aʼzolari bilan doimiy muloqotda boʻling, loyihalaringizni muhokama qiling.',
    image: 'https://picsum.photos/seed/readingclub/800/400',
    linkText: 'Aʼzo Boʻlish',
    themeColor: 'from-emerald-600 to-teal-600'
  }
];
export const INITIAL_CHATS = [
  { id: '1', sender: 'Temurbek Adhamov', text: 'Assalomu alaykum, Najot Taʼlim kitobxonlari! Ushbu oʻquv-kutubxona tizimi sizga foydali boʻlyaptimi?', timestamp: '14:32', isUser: false, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face' },
  { id: '2', sender: 'Muhammadali Oripov', text: 'Vaalaykum assalom ustoz! Ha, ilovamiz offline ishlaydi, kitob oʻqiganda bolalar tangalar va virtual balans sovgʻa olishadi.', timestamp: '14:33', isUser: false, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face' },
  { id: '3', sender: 'Admin Bot (Najot Taʼlim)', text: 'Platformamiz doimiy rivojlanmoqda. Istalgan paytda yangi kitoblar qoʻshing, arqon tortish oʻyinini uynab tangalarni koʻpaytiring!', timestamp: '14:34', isUser: false, avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face' },
];
