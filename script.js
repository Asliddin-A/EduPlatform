// Store Application State
const state = {
    userEmail: '',
    activeSubject: 'matematika',
    activeTab: 'sertifikat',
    TELEGRAM_BOT_USERNAME: 'talimplus_test_bot',
    activeGroupIndex: { 'matematika': 0, 'fizika': 0, 'ona-tili': 0, 'tarix': 0 },
    testGroups: {},
    groupResults: JSON.parse(localStorage.getItem('talimplus_group_results') || '{}'),
    testIds: {
        'matematika': 'mat_01',
        'fizika': 'fiz_01',
        'ona-tili': 'ona_01',
        'tarix': 'tar_01'
    },
    timerSeconds: 0,
    timerInterval: null,
    testMode: 'exam', // 'practice' (darhol ko'rsatadi) | 'exam' (oxirida tekshiradi)
    examFinished: false,
    userMcqAnswers: {},
    questions: {
        matematika: [
            {
                        "type": "mcq",
                        "category": "Algebra",
                        "question": "Hisoblang: 1/(1·2·3) + 1/(2·3·4) + ... + 1/(8·9·10)",
                        "options": [
                                    "1/4",
                                    "22/45",
                                    "11/45",
                                    "11/90"
                        ],
                        "correct": 2,
                        "solution": "1/(k(k+1)(k+2)) = 1/2 · [1/(k(k+1)) - 1/((k+1)(k+2))]. Teleskopik qisqarishdan so'ng: 1/2 · (1/2 - 1/90) = 1/2 · 44/90 = 11/45."
            },
            {
                        "type": "mcq",
                        "category": "Algebra",
                        "question": "Quyidagi sonlarni kamayish tartibida joylashtiring: a = ²⁰⁰√2, b = 1 + 1/200, c = ³√(√5 + 2) - ³√(√5 - 2)",
                        "options": [
                                    "b > a > c",
                                    "a > b > c",
                                    "c > a > b",
                                    "b > c > a"
                        ],
                        "correct": 0,
                        "solution": "a = 2^(1/200) < 1 + 1/200 = b (Bernulli tengsizligi). c³ = 4 - 3c => c³ + 3c = 4 => c = 1. Demak b > a > c."
            },
            {
                        "type": "mcq",
                        "category": "Matnli masala",
                        "question": "Usta bir o'zi ishni 10 kunda, shogird esa 15 kunda tugatadi. Ikkalasi birga ishlashni boshladi, lekin shogird bir necha kundan keyin kasal bo'lib qoldi va qolgan ishni usta bir o'zi 5 kunda tugatdi. Shogird necha kun ishlagan?",
                        "options": [
                                    "2",
                                    "3",
                                    "4",
                                    "5"
                        ],
                        "correct": 1,
                        "solution": "Usta 5 kunda 5/10 = 1/2 ishni qilgan. Qolgan 1/2 ishni ikkalasi birga bajargan: 1/10 + 1/15 = 1/6 (kuniga). Demak (1/2) / (1/6) = 3 kun birga ishlashgan."
            },
            {
                        "type": "mcq",
                        "category": "Matnli masala",
                        "question": "Tuz va suv aralashmasida 39 g tuz bor. Unga 1000 g suv qo'shilgach, aralashmadagi tuzning foiz miqdori 10% ga kamaydi. Yangi aralashmada tuz necha foizni tashkil etadi?",
                        "options": [
                                    "3%",
                                    "13%",
                                    "10%",
                                    "2.7%"
                        ],
                        "correct": 0,
                        "solution": "Dastlabki aralashma x g bo'lsin: 39/x - 39/(x+1000) = 0.1. Bundan x = 300 g, yangi aralashma 1300 g. Tuz ulushi: 39/1300 = 3%."
            },
            {
                        "type": "mcq",
                        "category": "Algebra",
                        "question": "Hisoblang: (2²⁰²⁶ - 2²⁰²⁴) / (2²⁰²⁵ + 2²⁰²³)",
                        "options": [
                                    "6/5",
                                    "2",
                                    "3/5",
                                    "5/6"
                        ],
                        "correct": 0,
                        "solution": "Suratdan 2²⁰²⁴ ni, maxrajdan 2²⁰²³ ni chiqaramiz: [2²⁰²⁴(2² - 1)] / [2²⁰²³(2² + 1)] = (2 · 3) / 5 = 6/5."
            },
            {
                        "type": "mcq",
                        "category": "Algebra",
                        "question": "Hisoblang: √(10 - 2√6 + 2√10 - 2√15)",
                        "options": [
                                    "√2 + √3 - √5",
                                    "√2 + √5 - √3",
                                    "√3 + √5 - √2",
                                    "√2 + √3 + √5"
                        ],
                        "correct": 1,
                        "solution": "10 - 2√6 + 2√10 - 2√15 = (√2 + √5 - √3)². Ildiz musbat bo'lgani uchun javob: √2 + √5 - √3."
            },
            {
                        "type": "mcq",
                        "category": "Algebra",
                        "question": "Hisoblang: ³√(20 - 14√2) + ³√(20 + 14√2)",
                        "options": [
                                    "2",
                                    "4",
                                    "2√2",
                                    "3"
                        ],
                        "correct": 1,
                        "solution": "Ifodani x deb belgilab kubga ko'taramiz: x³ = 40 + 3·³√(400 - 392)·x = 40 + 6x => x³ - 6x - 40 = 0 => x = 4."
            },
            {
                        "type": "mcq",
                        "category": "Progressiya",
                        "question": "(aₙ) arifmetik progressiyada a₄ + a₇ + a₉ + a₁₁ + a₁₄ = 15. Progressiyaning dastlabki 17 ta hadi yig'indisi S₁₇ ni toping.",
                        "options": [
                                    "3",
                                    "45",
                                    "51",
                                    "255"
                        ],
                        "correct": 2,
                        "solution": "Arifmetik progressiyada a₄ + a₁₄ = a₇ + a₁₁ = 2a₉. Demak 5a₉ = 15 => a₉ = 3. S₁₇ = 17 · a₉ = 51."
            },
            {
                        "type": "mcq",
                        "category": "Progressiya",
                        "question": "(bₙ) o'suvchi geometrik progressiyada b₁ + b₂ + b₃ = 7 va b₁² + b₂² + b₃² = 21. b₄ ni toping.",
                        "options": [
                                    "8",
                                    "1/2",
                                    "8 yoki 1/2",
                                    "16"
                        ],
                        "correct": 0,
                        "solution": "b₁(1+q+q²) = 7 va b₁²(1+q²+q⁴) = 21. Ikkinchisini birinchisining kvadratiga bo'lib, q = 2 (o'suvchi) va b₁ = 1 topiladi. b₄ = 1·2³ = 8."
            },
            {
                        "type": "mcq",
                        "category": "Algebra",
                        "question": "Agar a = 1 - √5, b = √5 - √7, c = √7 - 1 bo'lsa, (a³ + b³ + c³) / (6abc) ifodaning qiymatini toping.",
                        "options": [
                                    "1/2",
                                    "3",
                                    "1/3",
                                    "0"
                        ],
                        "correct": 0,
                        "solution": "a + b + c = 0 bo'lgani uchun a³ + b³ + c³ = 3abc. Demak (3abc)/(6abc) = 1/2."
            },
            {
                        "type": "mcq",
                        "category": "Algebra",
                        "question": "x² - 3x + 1 = 0 bo'lsa, x⁷ + 1/x⁷ ning qiymatini toping.",
                        "options": [
                                    "840",
                                    "843",
                                    "846",
                                    "322"
                        ],
                        "correct": 1,
                        "solution": "x + 1/x = 3 => x² + 1/x² = 7, x³ + 1/x³ = 18, x⁴ + 1/x⁴ = 47. x⁷ + 1/x⁷ = 18·47 - 3 = 843."
            },
            {
                        "type": "mcq",
                        "category": "Trigonometriya",
                        "question": "Hisoblang: (tg 3) / (tg 1) - (3 - tg² 1) / (1 - 3·tg² 1)",
                        "options": [
                                    "0",
                                    "1",
                                    "3",
                                    "tg 2"
                        ],
                        "correct": 0,
                        "solution": "tg(3) = (3tg(1) - tg³(1))/(1 - 3tg²(1)). Uni tg(1) ga bo'lsak (3 - tg²(1))/(1 - 3tg²(1)) chiqadi, ayirma 0 ga teng."
            },
            {
                        "type": "mcq",
                        "category": "Trigonometriya",
                        "question": "cos 2x - 2 = 5 sin x + 1 tenglama [π/2; 17π/3] oraliqda nechta haqiqiy yechimga ega?",
                        "options": [
                                    "4 ta",
                                    "5 ta",
                                    "6 ta",
                                    "10 ta"
                        ],
                        "correct": 1,
                        "solution": "1 - 2sin²x - 2 = 5sinx + 1 => 2sin²x + 5sinx + 2 = 0 => sinx = -1/2. [π/2; 17π/3] oraliqda 5 ta ildiz bor."
            },
            {
                        "type": "mcq",
                        "category": "Ko'rsatkichli",
                        "question": "4ˣ + 2 = 5 · 2ˣ⁻¹/² tenglamaning ildizlari ko'paytmasini toping.",
                        "options": [
                                    "-3/4",
                                    "3/4",
                                    "-1/2",
                                    "1"
                        ],
                        "correct": 0,
                        "solution": "t = 2ˣ desak: t² - (5/√2)t + 2 = 0, ildizlari 2√2 va √2/2. Demak x₁ = 3/2, x₂ = -1/2, ko'paytmasi -3/4."
            },
            {
                        "type": "mcq",
                        "category": "Logarifm",
                        "question": "{ logₓ y - 2 logᵧ x = 1; x² + 2y² = 3 } tenglamalar sistemasi nechta haqiqiy yechimga ega?",
                        "options": [
                                    "1 ta",
                                    "2 ta",
                                    "3 ta",
                                    "haqiqiy yechimga ega emas"
                        ],
                        "correct": 0,
                        "solution": "logₓ y = t desak: t - 2/t = 1, t = 2 yoki t = -1. t = 2 (y = x²): x² + 2x⁴ = 3, x = 1, bu mumkin emas (asos 1). t = -1 (y = 1/x): x⁴ - 3x² + 2 = 0, x = √2, y = √2/2. Demak 1 ta yechim."
            },
            {
                        "type": "mcq",
                        "category": "Tenglama",
                        "question": "1/(x+1) - 1/(x+2) + 1/(x+3) + 1/(x+4) - 1/(x+5) + 1/(x+6) = 0 tenglama nechta haqiqiy yechimga ega?",
                        "options": [
                                    "1 ta",
                                    "5 ta",
                                    "6 ta",
                                    "haqiqiy yechimga ega emas"
                        ],
                        "correct": 0,
                        "solution": "u = x + 7/2 desak, tenglama u(16u⁴ - 120u² + 309) / [(4u² - 25)(4u² - 9)(4u² - 1)] = 0 ko'rinishiga keladi. 16u⁴ - 120u² + 309 = 0 haqiqiy ildizga ega emas, shuning uchun yagona ildiz u = 0, ya'ni x = -7/2."
            },
            {
                        "type": "mcq",
                        "category": "Tengsizlik",
                        "question": "Nechta butun son 2√(x² - x - 6) ≥ |x + 2| - 2 tengsizlikning yechimi bo'lmaydi?",
                        "options": [
                                    "5 ta",
                                    "4 ta",
                                    "6 ta",
                                    "8 ta"
                        ],
                        "correct": 0,
                        "solution": "Aniqlanish sohasi: x ≤ -2 yoki x ≥ 3, shuning uchun -1, 0, 1, 2 yechim emas. x = 3 da chap tomon 0, o'ng tomon 3, u ham yechim emas. Jami 5 ta."
            },
            {
                        "type": "mcq",
                        "category": "Tenglama",
                        "question": "x² + 5x + √(x² + 5x - 5) = 17 tenglamaning barcha haqiqiy ildizlari ko'paytmasini hisoblang.",
                        "options": [
                                    "14",
                                    "-5",
                                    "-12",
                                    "-14"
                        ],
                        "correct": 3,
                        "solution": "t = √(x²+5x-5) ≥ 0 desak, t² + 5 + t = 17 => t = 3 => x² + 5x - 14 = 0. Viyet bo'yicha ildizlar ko'paytmasi: -14."
            },
            {
                        "type": "mcq",
                        "category": "Tengsizlik",
                        "question": "|16 - x²| · √(x² - 10x + 9) ≤ 0 tengsizlik nechta haqiqiy yechimga ega?",
                        "options": [
                                    "4 ta",
                                    "3 ta",
                                    "2 ta",
                                    "cheksiz ko'p"
                        ],
                        "correct": 1,
                        "solution": "Aniqlanish sohasi: x ≤ 1 yoki x ≥ 9. Chap tomon manfiy bo'lolmaydi, demak u 0 ga teng bo'lishi kerak: x = -4, 1, 9 (x = 4 sohaga kirmaydi). Jami 3 ta."
            },
            {
                        "type": "mcq",
                        "category": "Funksiya",
                        "question": "Rasmda y = a|x + b| + c funksiyaning grafigi tasvirlangan. Grafik uchi A(4; 6) nuqtada, B va C – Ox o'qi bilan kesishish nuqtalari. ABC – muntazam uchburchak. (b · c)/a ni toping.",
                        "svg": "<svg width=\"260\" height=\"190\" viewBox=\"0 0 260 190\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <line x1=\"20\" y1=\"150\" x2=\"245\" y2=\"150\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n  <line x1=\"50\" y1=\"180\" x2=\"50\" y2=\"15\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n  <polygon points=\"245,150 238,146 238,154\" fill=\"#94a3b8\"/>\n  <polygon points=\"50,15 46,22 54,22\" fill=\"#94a3b8\"/>\n  <line x1=\"130\" y1=\"35\" x2=\"52\" y2=\"170\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n  <line x1=\"130\" y1=\"35\" x2=\"208\" y2=\"170\" stroke=\"#6366f1\" stroke-width=\"2.2\"/>\n  <line x1=\"130\" y1=\"35\" x2=\"130\" y2=\"150\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\" stroke-width=\"1.2\"/>\n  <circle cx=\"130\" cy=\"35\" r=\"3.5\" fill=\"#38bdf8\"/>\n  <circle cx=\"64\" cy=\"150\" r=\"3\" fill=\"#f8fafc\"/>\n  <circle cx=\"196\" cy=\"150\" r=\"3\" fill=\"#f8fafc\"/>\n  <text x=\"115\" y=\"25\" fill=\"#f8fafc\" font-size=\"12\">A(4; 6)</text>\n  <text x=\"68\" y=\"166\" fill=\"#f8fafc\" font-size=\"12\">B</text>\n  <text x=\"186\" y=\"166\" fill=\"#f8fafc\" font-size=\"12\">C</text>\n  <text x=\"36\" y=\"164\" fill=\"#94a3b8\" font-size=\"11\">0</text>\n  <text x=\"236\" y=\"166\" fill=\"#94a3b8\" font-size=\"11\">x</text>\n  <text x=\"36\" y=\"25\" fill=\"#94a3b8\" font-size=\"11\">y</text>\n  <text x=\"172\" y=\"95\" fill=\"#38bdf8\" font-size=\"11\">y = a|x+b|+c</text>\n</svg>",
                        "options": [
                                    "8√3",
                                    "-8√3",
                                    "24",
                                    "8"
                        ],
                        "correct": 0,
                        "solution": "A(4;6) uchidan balandlik h = 6. Muntazam uchburchakda a_tomon = 12/√3 = 4√3, burchak koeffitsiyenti |a| = tg(60°) = √3 => a = -√3. Uchi x=4 da => b = -4, c = 6. (b·c)/a = (-24)/(-√3) = 8√3."
            },
            {
                        "type": "mcq",
                        "category": "Analiz",
                        "question": "f(x) = x³/3 + 2x² funksiya berilgan. f(x) = a tenglama uchta haqiqiy ildizga ega bo'ladigan a parametrning barcha butun qiymatlari yig'indisini toping.",
                        "options": [
                                    "55",
                                    "66",
                                    "45",
                                    "36"
                        ],
                        "correct": 0,
                        "solution": "f'(x) = x² + 4x = 0 => x = 0, x = -4. f(0) = 0, f(-4) = 32/3 ≈ 10.67. 3 ta ildiz uchun a ∈ (0; 32/3), butunlari 1..10, yig'indisi 55."
            },
            {
                        "type": "mcq",
                        "category": "Analiz",
                        "question": "Limitni hisoblang: lim(n→∞) (2² + 4² + ... + (2n)²)² / (2 + 4 + ... + 2n)³",
                        "options": [
                                    "16/9",
                                    "4/3",
                                    "8/3",
                                    "1"
                        ],
                        "correct": 0,
                        "solution": "Surat ~ (4·n³/3)² = 16n⁶/9, maxraj ~ (n²)³ = n⁶. Limit = 16/9."
            },
            {
                        "type": "mcq",
                        "category": "Integral",
                        "question": "Aniq integralni hisoblang: ∫(π/4 dan π/3 gacha) dx / (sin⁴x · cos²x)",
                        "options": [
                                    "(36 + 8√3)/27",
                                    "(36 - 8√3)/27",
                                    "4/3",
                                    "(12 + 8√3)/27"
                        ],
                        "correct": 0,
                        "solution": "1/(sin⁴x · cos²x) ifodada t = tg x desak, integral ∫(1 + t²)²/t⁴ dt = ∫(1 + 2/t² + 1/t⁴) dt = t - 2/t - 1/(3t³). t = 1 dan √3 gacha hisoblasak: (36 + 8√3)/27."
            },
            {
                        "type": "mcq",
                        "category": "Geometriya",
                        "question": "ABC uchburchakda ∠BAC = 40°. BE kesma B burchakni ∠ABE = 40° va ∠EBC = 20° qismlarga ajratadi. AB tomonda D nuqta shunday olinganki, ∠DCA = 20°. α = ∠EDC burchakni toping.",
                        "options": [
                                    "10°",
                                    "15°",
                                    "18°",
                                    "12°"
                        ],
                        "correct": 0,
                        "solution": "∠ABE = 40°, ∠BAE = 40° => AE = BE. Burchaklar yig'indisidan va sinuslar teoremasidan α = 10°."
            },
            {
                        "type": "mcq",
                        "category": "Geometriya",
                        "question": "Uch aylana tashqi ravishda bir-biriga urinadi. Radiuslari 3, 5 va 10 ga teng. Markazlarini tutashtiradigan uchburchakning yuzini toping.",
                        "svg": "<svg width=\"240\" height=\"170\" viewBox=\"0 0 240 170\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <circle cx=\"80\" cy=\"80\" r=\"52\" stroke=\"#6366f1\" stroke-width=\"1.8\" fill=\"rgba(99,102,241,0.08)\"/>\n  <circle cx=\"165\" cy=\"70\" r=\"34\" stroke=\"#06b6d4\" stroke-width=\"1.8\" fill=\"rgba(6,182,212,0.08)\"/>\n  <circle cx=\"145\" cy=\"122\" r=\"22\" stroke=\"#10b981\" stroke-width=\"1.8\" fill=\"rgba(16,185,129,0.08)\"/>\n  <polygon points=\"80,80 165,70 145,122\" stroke=\"#f8fafc\" stroke-width=\"1.6\" fill=\"none\"/>\n  <circle cx=\"80\" cy=\"80\" r=\"2.8\" fill=\"#f8fafc\"/>\n  <circle cx=\"165\" cy=\"70\" r=\"2.8\" fill=\"#f8fafc\"/>\n  <circle cx=\"145\" cy=\"122\" r=\"2.8\" fill=\"#f8fafc\"/>\n  <text x=\"64\" y=\"94\" fill=\"#f8fafc\" font-size=\"11\">O₁</text>\n  <text x=\"170\" y=\"68\" fill=\"#f8fafc\" font-size=\"11\">O₂</text>\n  <text x=\"148\" y=\"136\" fill=\"#f8fafc\" font-size=\"11\">O₃</text>\n</svg>",
                        "options": [
                                    "30√3",
                                    "60",
                                    "15√3",
                                    "60√3"
                        ],
                        "correct": 0,
                        "solution": "Uchburchak tomonlari: 3+5=8, 5+10=15, 3+10=13. Yarim perimetr p = 18. Geron formulasi: S = √(18·10·5·3) = √2700 = 30√3."
            },
            {
                        "type": "mcq",
                        "category": "Geometriya",
                        "question": "ABC muntazam uchburchakning tomonlarini aylana kesib o'tadi: AB ni D, E da; BC ni F, G da; CA ni H, I da. Agar BF = 2, FG = 13, GC = 1 va DE = 7 bo'lsa, IH kesma uzunligini toping.",
                        "options": [
                                    "2√22",
                                    "√22",
                                    "7",
                                    "6 + √22"
                        ],
                        "correct": 0,
                        "solution": "Aylanaga o'tkazilgan kesuvchilar xossasidan (Power of a Point): B dan B nuqta uchun BE·BD = BF·BG = 2·15 = 30 => BE(BE+7)=30 => BE=3. C dan CH·CI = CG·CF = 1·14 = 14 => IH = 2√22."
            },
            {
                        "type": "mcq",
                        "category": "Geometriya",
                        "question": "Aylanaga ichki chizilgan ABCD to'rtburchakning AC va BD diagonallari o'zaro perpendikulyar. Agar AB = 6 va CD = 8 bo'lsa, aylana radiusini toping.",
                        "svg": "<svg width=\"210\" height=\"190\" viewBox=\"0 0 210 190\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <circle cx=\"105\" cy=\"95\" r=\"72\" stroke=\"#6366f1\" stroke-width=\"1.8\" fill=\"rgba(99,102,241,0.06)\"/>\n  <polygon points=\"40,65 112,24 174,74 118,165\" stroke=\"#f8fafc\" stroke-width=\"1.8\" fill=\"none\"/>\n  <line x1=\"40\" y1=\"65\" x2=\"174\" y2=\"74\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <line x1=\"112\" y1=\"24\" x2=\"118\" y2=\"165\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/>\n  <circle cx=\"105\" cy=\"95\" r=\"2.5\" fill=\"#f8fafc\"/>\n  <text x=\"92\" y=\"106\" fill=\"#94a3b8\" font-size=\"11\">O</text>\n  <text x=\"26\" y=\"67\" fill=\"#f8fafc\" font-size=\"11\">A</text>\n  <text x=\"110\" y=\"18\" fill=\"#f8fafc\" font-size=\"11\">B</text>\n  <text x=\"178\" y=\"77\" fill=\"#f8fafc\" font-size=\"11\">C</text>\n  <text x=\"115\" y=\"180\" fill=\"#f8fafc\" font-size=\"11\">D</text>\n  <text x=\"66\" y=\"42\" fill=\"#38bdf8\" font-size=\"11\">6</text>\n  <text x=\"150\" y=\"128\" fill=\"#38bdf8\" font-size=\"11\">8</text>\n</svg>",
                        "options": [
                                    "5",
                                    "10",
                                    "7",
                                    "5√2"
                        ],
                        "correct": 0,
                        "solution": "Perpendikulyar diagonalli aylanaga ichki chizilgan to'rtburchakda AB² + CD² = 4R². 6² + 8² = 100 = 4R² => R = 5."
            },
            {
                        "type": "mcq",
                        "category": "Geometriya",
                        "question": "Ikkita teng kvadrat diagonallari kesishish nuqtalari ustma-ust tushadigan qilib, biri ikkinchisiga nisbatan 45° ga burib joylashtirilgan. Tashqaridagi to'rtta uchburchak yuzlari yig'indisining bitta kvadrat yuziga nisbatini toping.",
                        "svg": "<svg width=\"200\" height=\"190\" viewBox=\"0 0 200 190\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <rect x=\"45\" y=\"40\" width=\"110\" height=\"110\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/>\n  <polygon points=\"100,18 177,95 100,172 23,95\" stroke=\"#38bdf8\" stroke-width=\"1.8\" fill=\"rgba(56,189,248,0.12)\"/>\n  <rect x=\"45\" y=\"40\" width=\"110\" height=\"110\" stroke=\"#f8fafc\" stroke-width=\"1.6\" fill=\"rgba(15,23,42,0.5)\"/>\n</svg>",
                        "options": [
                                    "3 - 2√2",
                                    "6 - 4√2",
                                    "√2 - 1",
                                    "2 - √2"
                        ],
                        "correct": 0,
                        "solution": "Kvadrat tomoni 1 bo'lsa, tashqaridagi 4 ta teng yonli to'g'ri burchakli uchburchak gipotenuzasi √2 - 1, yuzalari yig'indisi 4 · (√2 - 1)² / 4 = 3 - 2√2."
            },
            {
                        "type": "mcq",
                        "category": "Geometriya",
                        "question": "Koordinatalar tekisligida y < 6 - 2|x| va y > 3 - |x|/2 tengsizliklarni qanoatlantiruvchi nuqtalar to'plamidan iborat sohaning yuzini toping.",
                        "options": [
                                    "6",
                                    "12",
                                    "9",
                                    "8"
                        ],
                        "correct": 0,
                        "solution": "Kesishish nuqtalari x = ±2 da y = 2. Soha rombga o'xshash ikki uchburchakdan iborat, diagonal bo'yicha yuzi: 1/2 · 4 · 3 = 6."
            },
            {
                        "type": "mcq",
                        "category": "Stereometriya",
                        "question": "ABC to'g'ri burchakli uchburchakning katetlari AC = 12 va BC = 5. AB gipotenuzasi α tekislikda yotadi, uchburchak tekisligi esa α bilan 30° burchak tashkil qiladi. C uchidan α tekislikkacha eng qisqa masofani toping.",
                        "options": [
                                    "30/13",
                                    "60/13",
                                    "30√3/13",
                                    "5/2"
                        ],
                        "correct": 0,
                        "solution": "AB = √(12² + 5²) = 13. C dan AB ga tushirilgan balandlik h_c = (12·5)/13 = 60/13. α tekislikkacha masofa: h_c · sin(30°) = 30/13."
            },
            {
                        "type": "mcq",
                        "category": "To'plamlar",
                        "question": "Rasmda shtrixlangan (bo'yalgan) sohaga mos to'plamni toping.",
                        "svg": "<svg width=\"220\" height=\"190\" viewBox=\"0 0 220 190\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <defs>\n    <clipPath id=\"abClip\"><circle cx=\"78\" cy=\"70\" r=\"48\"/><circle cx=\"142\" cy=\"70\" r=\"48\"/></clipPath>\n  </defs>\n  <circle cx=\"78\" cy=\"70\" r=\"48\" fill=\"rgba(99,102,241,0.35)\" stroke=\"#f8fafc\" stroke-width=\"1.6\"/>\n  <circle cx=\"142\" cy=\"70\" r=\"48\" fill=\"rgba(99,102,241,0.35)\" stroke=\"#f8fafc\" stroke-width=\"1.6\"/>\n  <circle cx=\"110\" cy=\"122\" r=\"48\" fill=\"#0f172a\" stroke=\"#f8fafc\" stroke-width=\"1.6\"/>\n  <circle cx=\"78\" cy=\"70\" r=\"48\" stroke=\"#f8fafc\" stroke-width=\"1.6\"/>\n  <circle cx=\"142\" cy=\"70\" r=\"48\" stroke=\"#f8fafc\" stroke-width=\"1.6\"/>\n  <text x=\"24\" y=\"34\" fill=\"#f8fafc\" font-size=\"12\">A</text>\n  <text x=\"184\" y=\"34\" fill=\"#f8fafc\" font-size=\"12\">B</text>\n  <text x=\"106\" y=\"184\" fill=\"#f8fafc\" font-size=\"12\">C</text>\n</svg>",
                        "options": [
                                    "(A ∩ B) \\ C",
                                    "(A ∪ B) ∩ C'",
                                    "(A ∪ B) ∩ C",
                                    "A ∪ B ∪ C"
                        ],
                        "correct": 1,
                        "solution": "Shtrixlangan qism A va B doiralarning birlashmasida yotadi, lekin C doiraga kirmaydi: (A ∪ B) ∩ C'."
            },
            {
                        "type": "mcq",
                        "category": "Sonlar nazariyasi",
                        "question": "a va b – turli raqamlar va a + b = 7. aba ko'rinishidagi uch xonali sonlardan nechtasi 7 ga qoldiqsiz bo'linadi?",
                        "options": [
                                    "3 ta",
                                    "6 ta",
                                    "7 ta",
                                    "8 ta"
                        ],
                        "correct": 2,
                        "solution": "aba = 101a + 10b = 101a + 10(7-a) = 91a + 70 = 7(13a + 10). Bu har doim 7 ga bo'linadi! a ∈ {1,2,3,4,5,6,7}, a≠b => 7 ta son."
            },
            {
                        "type": "matching",
                        "category": "Stereometriya (Moslashtirish)",
                        "question": "Topshiriqlar (33–35) va javob variantlarini (A–F) o'zaro moslashtiring. Barcha qirralari 1 ga teng bo'lgan ABCA₁B₁C₁ muntazam uchburchakli prizma berilgan.",
                        "svg": "<svg width=\"220\" height=\"200\" viewBox=\"0 0 220 200\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <polygon points=\"45,45 100,20 175,50\" stroke=\"#f8fafc\" stroke-width=\"1.8\" fill=\"none\"/>\n  <polygon points=\"45,160 100,135 175,165\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\" stroke-width=\"1.5\" fill=\"none\"/>\n  <line x1=\"45\" y1=\"160\" x2=\"175\" y2=\"165\" stroke=\"#f8fafc\" stroke-width=\"1.8\"/>\n  <line x1=\"45\" y1=\"45\" x2=\"45\" y2=\"160\" stroke=\"#f8fafc\" stroke-width=\"1.8\"/>\n  <line x1=\"175\" y1=\"50\" x2=\"175\" y2=\"165\" stroke=\"#f8fafc\" stroke-width=\"1.8\"/>\n  <line x1=\"100\" y1=\"20\" x2=\"100\" y2=\"135\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\" stroke-width=\"1.5\"/>\n  <line x1=\"45\" y1=\"45\" x2=\"175\" y2=\"165\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/>\n  <line x1=\"45\" y1=\"45\" x2=\"100\" y2=\"135\" stroke=\"#38bdf8\" stroke-dasharray=\"4 4\" stroke-width=\"1.5\"/>\n  <text x=\"30\" y=\"45\" fill=\"#f8fafc\" font-size=\"11\">A₁</text>\n  <text x=\"98\" y=\"14\" fill=\"#f8fafc\" font-size=\"11\">C₁</text>\n  <text x=\"180\" y=\"52\" fill=\"#f8fafc\" font-size=\"11\">B₁</text>\n  <text x=\"32\" y=\"168\" fill=\"#f8fafc\" font-size=\"11\">A</text>\n  <text x=\"90\" y=\"132\" fill=\"#f8fafc\" font-size=\"11\">C</text>\n  <text x=\"180\" y=\"170\" fill=\"#f8fafc\" font-size=\"11\">B</text>\n</svg>",
                        "choices": {
                                    "A": "√3 / 2",
                                    "B": "3√7 / 16",
                                    "C": "√7 / 2",
                                    "D": "2√7 / 7",
                                    "E": "√3 / 4",
                                    "F": "√21 / 7"
                        },
                        "items": [
                                    {
                                                "num": 33,
                                                "prompt": "A uchidan A₁BC tekislikkacha bo'lgan masofani toping.",
                                                "answer": "F"
                                    },
                                    {
                                                "num": 34,
                                                "prompt": "A₁BC va ABC tekisliklar orasidagi burchak sinusini toping.",
                                                "answer": "D"
                                    },
                                    {
                                                "num": 35,
                                                "prompt": "AA₁, BB₁ va A₁C₁ qirralarning o'rtalari orqali o'tuvchi tekislik bilan prizma kesimining yuzini toping.",
                                                "answer": "B"
                                    }
                        ],
                        "solution": "33) V(A-A₁BC) = V(A₁-ABC) = √3/12, S(A₁BC) = √7/4 => d = √21/7 (F). 34) sin(α) = 1 / (√7/2) = 2√7/7 (D). 35) Kesim teng yonli trapetsiya: asoslari 1 va 1/2, balandligi √7/4 => S = 3√7/16 (B)."
            },
            {
                        "type": "open",
                        "category": "Algebra (Ochiq)",
                        "num": 36,
                        "question": "Tenglama berilgan (x, y – natural sonlar): x² - y² = 15",
                        "parts": [
                                    {
                                                "label": "a) Tenglama nechta natural (x; y) yechimga ega?",
                                                "answer": "2",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) Barcha natural yechimlardagi x qiymatlarining yig'indisini toping.",
                                                "answer": "12",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "a) (x-y)(x+y) = 15. Natural bo'luvchilar juftlari: (1,15) => (8,7) va (3,5) => (4,1). Jami 2 ta. b) x qiymatlari: 8 + 4 = 12."
            },
            {
                        "type": "open",
                        "category": "Trigonometriya (Ochiq)",
                        "num": 37,
                        "question": "Tenglama berilgan: sin(x) + cos(x) = 1",
                        "parts": [
                                    {
                                                "label": "a) Tenglama [0; 2π] oraliqda nechta haqiqiy yechimga ega?",
                                                "answer": "3",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) [0; 2π] oraliqdagi eng kichik va eng katta ildizlari yig'indisini toping (π ni pi deb yozing).",
                                                "answer": "2pi",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "a) sinx + cosx = 1 => sin(x + π/4) = √2/2 => x = 0, π/2, 2π (3 ta). b) Eng kichigi 0, eng kattasi 2π => yig'indi 2π."
            },
            {
                        "type": "open",
                        "category": "Funksiya (Ochiq)",
                        "num": 38,
                        "question": "y = k/(x + a) + b funksiyaning asimptotalari x = 1 va y = 2 to'g'ri chiziqlar bo'lib, grafik (-1/2; 0) nuqtadan o'tadi. A va B nuqtalar grafikning turli tarmoqlarida yotadi.",
                        "parts": [
                                    {
                                                "label": "a) k + a + b ning qiymatini toping.",
                                                "answer": "4",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) A va B nuqtalar orasidagi eng qisqa masofani toping (ildizli bo'lsa sqrt bilan yozing).",
                                                "answer": "2sqrt(6)",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "a) Asimptotalar x=1 => a=-1; y=2 => b=2. (-1/2; 0) dan o'tadi: k/(-1.5) + 2 = 0 => k = 3. k+a+b = 3-1+2 = 4. b) Eng qisqa masofa 2√(2k) = 2√6."
            },
            {
                        "type": "open",
                        "category": "Analiz (Ochiq)",
                        "num": 39,
                        "question": "f(x) = x² + ax + b va g(x) = ln(x) funksiyalarning grafiklari x₀ = 1 nuqtada umumiy urinmaga ega.",
                        "parts": [
                                    {
                                                "label": "a) a + b ning qiymatini toping.",
                                                "answer": "-1",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) Umumiy urinma Oy o'qini qanday ordinatali nuqtada kesib o'tadi?",
                                                "answer": "-1",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "a) x₀=1 da g(1)=0, g'(1)=1 => f(1)=1+a+b=0 => a+b=-1. b) Urinma y = x - 1, Oy o'qini y = -1 da kesadi."
            },
            {
                        "type": "open",
                        "category": "Integral (Ochiq)",
                        "num": 40,
                        "question": "Rasmda y₁ – to'g'ri chiziq, y₂ – parabola va x = 1 uning simmetriya o'qi. Ular A(-2; 0) va B(x; y) nuqtalarda kesishadi.",
                        "svg": "<svg width=\"240\" height=\"190\" viewBox=\"0 0 240 190\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <line x1=\"15\" y1=\"145\" x2=\"225\" y2=\"145\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n  <line x1=\"85\" y1=\"180\" x2=\"85\" y2=\"15\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n  <path d=\"M 35 170 Q 115 -10 195 170\" stroke=\"#6366f1\" stroke-width=\"2.2\" fill=\"rgba(99,102,241,0.12)\"/>\n  <line x1=\"25\" y1=\"158\" x2=\"210\" y2=\"68\" stroke=\"#38bdf8\" stroke-width=\"2\"/>\n  <line x1=\"115\" y1=\"30\" x2=\"115\" y2=\"165\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\" stroke-width=\"1.3\"/>\n  <text x=\"18\" y=\"138\" fill=\"#f8fafc\" font-size=\"11\">A(-2;0)</text>\n  <text x=\"182\" y=\"92\" fill=\"#f8fafc\" font-size=\"11\">B(x;y)</text>\n  <text x=\"56\" y=\"65\" fill=\"#94a3b8\" font-size=\"11\">(0;8)</text>\n  <text x=\"56\" y=\"124\" fill=\"#94a3b8\" font-size=\"11\">(0;2)</text>\n  <text x=\"118\" y=\"160\" fill=\"#94a3b8\" font-size=\"11\">x=1</text>\n</svg>",
                        "parts": [
                                    {
                                                "label": "a) Kesishish nuqtasi B(x; y) uchun x + y ni hisoblang.",
                                                "answer": "8",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) Parabola va to'g'ri chiziq orasidagi soha yuzini toping (kasr ko'rinishida yozing).",
                                                "answer": "125/6",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "Parabola: y = -x² + 2x + 8, to'g'ri chiziq: y = x + 2. Kesishish: x² - x - 6 = 0, B(3; 5), x + y = 8. b) Yuz = ∫(-x² + x + 6)dx, -2 dan 3 gacha = 125/6."
            },
            {
                        "type": "open",
                        "category": "Geometriya (Ochiq)",
                        "num": 41,
                        "question": "ACD uchburchakning AC tomonida B, AD tomonida E nuqta olingan. CE va BD kesmalar F nuqtada kesishadi. ∠CAD = 50°, ∠ECD = 50°, ∠BDC = 30° va ∠BDE = 20°.",
                        "parts": [
                                    {
                                                "label": "a) x = ∠EBD burchakni toping (gradusda).",
                                                "answer": "40",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) Agar AB = √3 bo'lsa, ABE uchburchakka tashqi chizilgan aylana radiusini toping.",
                                                "answer": "1",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "∠ADC = 30° + 20° = 50°, ∠CAD = 50°, demak AC = CD va ∠ACD = 80°. Sinuslar teoremasi bilan BC va DE topiladi: ∠EBD = 40°. b) ∠AEB = 60°, AB/sin 60° = 2R, R = 1."
            },
            {
                        "type": "open",
                        "category": "Geometriya (Ochiq)",
                        "num": 42,
                        "question": "ABCD qavariq to'rtburchakda ∠ABC = 90°, BC = 6, ∠BCA = 40°, ∠CAD = 5° va ∠ADC = 45°.",
                        "parts": [
                                    {
                                                "label": "a) DA tomon uzunligini toping (ildizli bo'lsa sqrt bilan yozing).",
                                                "answer": "6sqrt(2)",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) ∠ACD burchakni toping (gradusda).",
                                                "answer": "130",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "a) AC = 6/cos 40°. ∠ACD = 180° - 5° - 45° = 130°. Sinuslar teoremasi: DA/sin 130° = AC/sin 45°, sin 130° = cos 40°, demak DA = 6√2. b) ∠ACD = 130°."
            },
            {
                        "type": "open",
                        "category": "Geometriya (Ochiq)",
                        "num": 43,
                        "question": "ABCDEFGH sakkizburchakda AB = BC = CD = DE = EF = FG = √3 va barcha burchaklar to'g'ri burchak (zinapoya shakli). M ∈ FG, N ∈ AH.",
                        "parts": [
                                    {
                                                "label": "a) MN kesma sakkizburchak yuzini teng ikkiga bo'lsa, |P(ABCDEF MN) - P(MGHN)| ayirmani toping.",
                                                "answer": "0",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) Sakkizburchakning umumiy yuzini toping.",
                                                "answer": "18",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "a) Shakl simmetriyasi va teng yuzali bo'linishdan perimetrlar ayirmasi 0. b) Har bir pog'ona yuzasi 3 dan: 6 ta kvadrat bo'lak => 6·(√3)² = 18."
            },
            {
                        "type": "open",
                        "category": "Stereometriya (Ochiq)",
                        "num": 44,
                        "question": "Sirt yuzi 784π/3 bo'lgan sharga asosining tomonlari 5, 7 va 8 bo'lgan uchburchakli to'g'ri prizma ichki chizilgan.",
                        "parts": [
                                    {
                                                "label": "a) Prizmaning yon sirtini toping.",
                                                "answer": "280",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) Prizmaning hajmini toping.",
                                                "answer": "140sqrt(3)",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "4πR² = 784π/3, R² = 196/3. Asos (5, 7, 8) ga tashqi aylana radiusi r = 7/√3. (h/2)² = R² - r² = 49, h = 14. a) Yon sirt: 20 · 14 = 280. b) Asos yuzi 10√3, hajm 140√3."
            },
            {
                        "type": "open",
                        "category": "Analiz / Geometriya (Ochiq)",
                        "num": 45,
                        "question": "Tunnelning kirish qismi pastki qismi to'g'ri to'rtburchak (eni 2r, bo'yi h), ustki qismi esa radiusi r bo'lgan yarim doiradan iborat. Ko'ndalang kesimning perimetri 18 ga teng.",
                        "svg": "<svg width=\"200\" height=\"190\" viewBox=\"0 0 200 190\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n  <path d=\"M 45 80 A 55 55 0 0 1 155 80 L 155 160 L 45 160 Z\" stroke=\"#38bdf8\" stroke-width=\"2\" fill=\"rgba(56,189,248,0.08)\"/>\n  <line x1=\"45\" y1=\"80\" x2=\"155\" y2=\"80\" stroke=\"#94a3b8\" stroke-dasharray=\"4 4\" stroke-width=\"1.5\"/>\n  <line x1=\"100\" y1=\"80\" x2=\"138\" y2=\"42\" stroke=\"#f8fafc\" stroke-width=\"1.5\"/>\n  <circle cx=\"100\" cy=\"80\" r=\"2.5\" fill=\"#f8fafc\"/>\n  <text x=\"114\" y=\"58\" fill=\"#f8fafc\" font-size=\"11\">r</text>\n  <text x=\"32\" y=\"125\" fill=\"#f8fafc\" font-size=\"11\">h</text>\n  <text x=\"160\" y=\"125\" fill=\"#f8fafc\" font-size=\"11\">h</text>\n  <text x=\"94\" y=\"175\" fill=\"#f8fafc\" font-size=\"11\">2r</text>\n</svg>",
                        "parts": [
                                    {
                                                "label": "a) Yuz eng katta bo'lishi uchun yarim doira radiusi r nechaga teng bo'lishi kerak (pi orqali yozing)?",
                                                "answer": "18/(pi+4)",
                                                "placeholder": "Javobni yozing"
                                    },
                                    {
                                                "label": "b) r = 18/(π+4) bo'lganda to'g'ri to'rtburchak balandligi h ning r ga nisbati h/r nechaga teng?",
                                                "answer": "1",
                                                "placeholder": "Javobni yozing"
                                    }
                        ],
                        "solution": "a) P = 2h + 2r + πr = 18 => h = 9 - r(1 + π/2). S(r) = 2rh + πr²/2 = 18r - r²(2 + π/2). Maksimum S'(r) = 0 => r = 18/(π+4). b) r = 18/(π+4) da h = r, ya'ni h/r = 1."
            }
],
        fizika: [
            {
                type: "mcq",
                category: "Mexanika",
                question: "Jism 5 m/s² tezlanish bilan harakatlanmoqda. 10 kg massali jismga ta'sir etuvchi kuchni toping.",
                options: ["2 N", "50 N", "15 N", "20 N"],
                correct: 1,
                solution: "Nyutonning ikkinchi qonuniga ko'ra F = m · a = 10 · 5 = 50 N."
            }
        ],
        'ona-tili': [
            {
                type: "mcq",
                category: "Leksikologiya",
                question: "'Baland' so'ziga ma'nodosh bo'lgan so'zni belgilang.",
                options: ["Yuksak", "Poyon", "Chuqur", "Past"],
                correct: 0,
                solution: "'Baland' so'zining sinonimi (ma'nodoshi) 'yuksak' so'zidir."
            }
        ],
        tarix: [
            {
                type: "mcq",
                category: "O'zbekiston tarixi",
                question: "Amir Temur nechanchi yilda tug'ilgan?",
                options: ["1336-yil", "1405-yil", "1221-yil", "1370-yil"],
                correct: 0,
                solution: "Amir Temur 1336-yil 9-aprelda Shahrisabz yaqinidagi Xo'ja Ilg'or qishlog'ida tug'ilgan."
            }
        ]
    }
};

// DOM Elements
const welcomeCurtain = document.getElementById('welcome-curtain');
const loginForm = document.getElementById('login-form');
const userEmailInput = document.getElementById('user-email');
const displayUserEmail = document.getElementById('display-user-email');

const subjectCards = document.querySelectorAll('.subject-card');
const tabBtns = document.querySelectorAll('.tab-btn');
const viewPanels = document.querySelectorAll('.view-panel');
const questionsWrapper = document.getElementById('questions-wrapper');
const questionCounter = document.getElementById('question-counter');

const adminModal = document.getElementById('admin-modal');
const openAdminBtn = document.getElementById('open-admin-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const addQuestionForm = document.getElementById('add-question-form');

// --- 1. LOGIN & CURTAIN OPEN ANIMATION ---
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = userEmailInput.value.trim();
    if (email) {
        state.userEmail = email;
        displayUserEmail.textContent = email;
        welcomeCurtain.classList.add('slide-up');
        localStorage.setItem('talimplus_email', email);
        setTimeout(() => {
            document.body.style.overflow = 'hidden';
        }, 800);
    }
});

// Email avval kiritilgan bo'lsa, qayta so'ramaymiz
const savedEmail = localStorage.getItem('talimplus_email');
if (savedEmail) {
    state.userEmail = savedEmail;
    displayUserEmail.textContent = savedEmail;
    welcomeCurtain.style.display = 'none';
}

// --- 2. PREVENT SCROLL / SWIPE BETWEEN MENUS ---
window.addEventListener('wheel', (e) => {
    const isScrollable = e.target.closest('.main-content, .sidebar');
    if (!isScrollable) {
        e.preventDefault();
    }
}, { passive: false });

// --- 3. SUBJECT SWITCHING ---
subjectCards.forEach(card => {
    card.addEventListener('click', () => {
        subjectCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        state.activeSubject = card.getAttribute('data-subject');
        state.userMcqAnswers = {};
        resetOpenTest();
        updateSubjectView();
    });
});

// --- 4. SUB-MENU TABS SWITCHING ---
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeTab = btn.getAttribute('data-tab');
        updateTabPanels();
    });
});

function updateTabPanels() {
    viewPanels.forEach(panel => {
        panel.classList.remove('active');
        if (panel.id === `${state.activeTab}-panel`) {
            panel.classList.add('active');
        }
    });
    if (state.activeTab === 'testlar') {
        renderQuestions();
    }
}

function updateSubjectView() {
    const subjectName = getSubjectName(state.activeSubject);
    document.getElementById('subject-title-cert').textContent = `${subjectName} - Milliy Sertifikat`;
    const descEl = document.getElementById('exam-format-desc');
    if (descEl) {
        const formatDescs = {
            'matematika': "1–32 yopiq (A–D), 33–35 moslashtirish (A–F) va 36–45 ochiq (a, b) topshiriqlar. Jami 45 ta savol (A+ dan C gacha daraja).",
            'fizika': "Fizikadan Milliy sertifikat testlari: 1–35 yopiq va moslashtirish, 36–45 yozma topshiriqlar. Jami 45 ta savol (A+ dan C gacha daraja).",
            'ona-tili': "Ona tili va adabiyotdan Milliy sertifikat: o'qish savodxonligi, grammatika, testlar va esse. A+ dan C gacha daraja.",
            'tarix': "O'zbekiston va jahon tarixidan Milliy sertifikat testlari: xronologiya, manba tahlili va ochiq topshiriqlar (A+ dan C gacha daraja)."
        };
        descEl.textContent = formatDescs[state.activeSubject] || formatDescs['matematika'];
    }
    if (state.activeTab === 'testlar') {
        renderQuestions();
    }
}

function getSubjectName(key) {
    const names = {
        'matematika': 'Matematika',
        'fizika': 'Fizika',
        'ona-tili': 'Ona Tili va Adabiyot',
        'tarix': "O'zbekiston Tarixi"
    };
    return names[key] || 'Fan';
}

function getTotalQuestionCount(list) {
    return list.reduce((sum, q) => {
        if (q.type === 'matching' && Array.isArray(q.items)) return sum + q.items.length;
        return sum + 1;
    }, 0);
}

window.setTestMode = function(mode) {
    renderedKey = null;
    state.testMode = mode;
    state.examFinished = false;
    state.userMcqAnswers = {};
    renderQuestions();
};


function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatDurationText(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    if (m === 0) return `${s} soniya`;
    return `${m} daqiqa ${s} soniya`;
}

function startTestTimer() {
    stopTestTimer();
    state.timerSeconds = 0;
    state.timerInterval = setInterval(() => {
        state.timerSeconds++;
        const el = document.getElementById('live-timer-display');
        if (el) el.textContent = formatDuration(state.timerSeconds);
    }, 1000);
}

function stopTestTimer() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }
}


function ensureTestGroups() {
    Object.keys(state.questions).forEach(subj => {
        if (!state.testGroups[subj] || state.testGroups[subj].length === 0) {
            state.testGroups[subj] = [{
                label: '1-test',
                test_id: state.testIds[subj] || `${subj.slice(0,3)}_01`,
                questions: state.questions[subj] || []
            }];
        }
    });
}

window.selectTestGroup = function(idx) {
    openTest = true;
    renderedKey = null;
    state.activeGroupIndex[state.activeSubject] = idx;
    state.examFinished = false;
    state.userMcqAnswers = {};
    renderQuestions();
    document.querySelector('.main-content').scrollTo({ top: 0 });
};

// Testlar ro'yxati: har bir tugmada oxirgi natija ko'rinadi
function renderTestList(groups) {
    stopTestTimer();
    renderedKey = null;
    questionCounter.textContent = `${groups.length} ta test`;
    questionsWrapper.innerHTML = `<div class="test-list">${groups.map((grp, i) => {
        const res = state.groupResults[`${state.activeSubject}_${grp.test_id}`];
        const count = getTotalQuestionCount(grp.questions || []);
        const color = !res ? '' : res.pct >= 70 ? 'good' : res.pct >= 50 ? 'mid' : 'low';
        return `
        <button type="button" class="test-card" onclick="selectTestGroup(${i})" ${count ? '' : 'disabled'}>
            <span class="test-card-top">
                <strong>${grp.label}</strong>
                ${res ? `<span class="test-card-pct ${color}">${res.pct}%</span>` : ''}
            </span>
            <span class="test-card-info">#${grp.test_id} · ${count} ta savol</span>
            <span class="test-card-info">${res ? `Natija: ${res.score}/${res.total} to'g'ri` : 'Hali ishlanmagan'}</span>
            <span class="test-card-action">${res ? 'Qayta ishlash' : 'Boshlash'} <i class="fa-solid fa-arrow-right"></i></span>
        </button>`;
    }).join('')}</div>`;
}

window.closeTest = function() {
    const started = Object.keys(state.userMcqAnswers).length > 0 ||
        [...questionsWrapper.querySelectorAll('input, select')].some(el => el.value);
    if (state.testMode === 'exam' && !state.examFinished && started &&
        !confirm("Test hali yakunlanmadi. Chiqsangiz javoblar o'chadi va natija saqlanmaydi. Chiqasizmi?")) {
        return;
    }
    resetOpenTest();
    renderQuestions();
    document.querySelector('.main-content').scrollTo({ top: 0 });
};

function resetOpenTest() {
    openTest = false;
    renderedKey = null;
    state.examFinished = false;
    state.userMcqAnswers = {};
    stopTestTimer();
}

// --- 5. RENDER TEST QUESTIONS ---
let renderedKey = null;
let openTest = false; // false: testlar ro'yxati, true: test ochiq
function renderQuestions() {
    ensureTestGroups();
    const groups = state.testGroups[state.activeSubject] || [];
    let gIdx = state.activeGroupIndex[state.activeSubject] || 0;
    if (gIdx >= groups.length) gIdx = 0;
    const activeGroup = groups[gIdx] || { label: '1-test', test_id: 'mat_01', questions: [] };
    const list = activeGroup.questions || [];
    state.questions[state.activeSubject] = list;
    state.testIds[state.activeSubject] = activeGroup.test_id;

    if (!openTest) {
        renderTestList(groups);
        return;
    }

    // Shu test allaqachon ekranda bo'lsa qayta chizmaymiz (javoblar o'chib ketmasin)
    const key = `${state.activeSubject}|${activeGroup.test_id}|${state.testMode}|${groups.length}`;
    if (key === renderedKey) return;
    renderedKey = key;

    const totalCount = getTotalQuestionCount(list);
    questionCounter.textContent = `${totalCount} ta savol`;

    if (list.length === 0) {
        questionsWrapper.innerHTML = `<p style="color: var(--text-muted);">Hozircha bu fandan testlar qo'shilmadi.</p>`;
        return;
    }

    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    startTestTimer();
    const currentTestId = activeGroup.test_id || state.testIds[state.activeSubject] || 'test_01';
    const groupsHtml = `
        <button type="button" class="btn-back-tests" onclick="closeTest()">
            <i class="fa-solid fa-arrow-left"></i> Testlar ro'yxati
        </button>
        <h3 class="open-test-title">${activeGroup.label}</h3>
    `;
    let html = groupsHtml + `
        <div class="test-controls-bar">
            <div>
                <strong style="font-size: 0.92rem;">Ishlash rejimi:</strong>
                <span style="font-size: 0.8rem; color: var(--text-muted); display: block;">
                    ${state.testMode === 'practice'
                        ? "Mashq rejimi — javob tanlanganda darhol to'g'ri/noto'g'ri va xato bo'lsa yechimi chiqadi."
                        : "Imtihon rejimi — barchasini belgilab, oxirida umumiy natija va xato savollar yechimini ko'rasiz."}
                </span>
            </div>
            <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
                <span class="badge">Test №: ${currentTestId}</span>
                <span class="timer-pill"><i class="fa-regular fa-clock"></i> <span id="live-timer-display">00:00</span></span>
            </div>
            <div class="mode-switch">
                <button type="button" class="mode-btn ${state.testMode === 'practice' ? 'active' : ''}" onclick="setTestMode('practice')">Mashq rejimi</button>
                <button type="button" class="mode-btn ${state.testMode === 'exam' ? 'active' : ''}" onclick="setTestMode('exam')">Imtihon rejimi</button>
            </div>
        </div>
    `;

    let addedMcqBanner = false;
    let addedMatchBanner = false;
    let addedOpenBanner = false;

    list.forEach((q, qIndex) => {
        const qType = q.type || 'mcq';

        if (state.activeSubject === 'matematika') {
            if (qType === 'mcq' && !addedMcqBanner) {
                html += `<div class="test-section-banner"><h3>1–32-topshiriqlar: Test savollari (A–D)</h3><span>Har bir savolda bitta to'g'ri javobni tanlang</span></div>`;
                addedMcqBanner = true;
            } else if (qType === 'matching' && !addedMatchBanner) {
                html += `<div class="test-section-banner"><h3>33–35-topshiriqlar: Moslashtirish (A–F)</h3><span>Berilgan shart asosida har bir savolga mos harfni tanlang</span></div>`;
                addedMatchBanner = true;
            } else if (qType === 'open' && !addedOpenBanner) {
                html += `<div class="test-section-banner"><h3>36–45-topshiriqlar: Ochiq (yozma) topshiriqlar</h3><span>Har bir band (a va b) uchun javobingizni kiriting</span></div>`;
                addedOpenBanner = true;
            }
        }

        const catBadge = q.category ? `<span class="badge">${q.category}</span>` : '';
        const svgBlock = q.svg ? `<div class="diagram-box">${q.svg}</div>` : '';
        const solBlock = q.solution
            ? `<div class="solution-box" id="solution-${qIndex}"><strong><i class="fa-solid fa-lightbulb"></i> Yechimi:</strong> ${q.solution}</div>`
            : '';

        if (qType === 'mcq') {
            html += `
                <div class="question-box" id="qbox-${qIndex}">
                    <div class="question-header-row">
                        <div class="question-title">${qIndex + 1}. ${q.question}</div>
                        ${catBadge}
                    </div>
                    ${svgBlock}
                    <div class="options-list">
                        ${q.options.map((opt, optIndex) => `
                            <div class="option-item" onclick="checkAnswer(this, ${qIndex}, ${optIndex})">
                                <i class="fa-regular fa-circle"></i>
                                <span><strong>${letters[optIndex]})</strong> ${opt}</span>
                            </div>
                        `).join('')}
                    </div>
                    ${solBlock}
                </div>
            `;
        } else if (qType === 'matching') {
            const choiceKeys = Object.keys(q.choices);
            html += `
                <div class="question-box" id="matching-box-${qIndex}">
                    <div class="question-header-row">
                        <div class="question-title">${q.question}</div>
                        ${catBadge}
                    </div>
                    ${svgBlock}
                    <div class="matching-grid">
                        <div>
                            ${q.items.map((item, idx) => `
                                <div class="matching-row">
                                    <span><strong>${item.num}.</strong> ${item.prompt}</span>
                                    <select id="match-${qIndex}-${idx}">
                                        <option value="">Tanlang</option>
                                        ${choiceKeys.map(k => `<option value="${k}">${k}</option>`).join('')}
                                    </select>
                                </div>
                            `).join('')}
                            ${state.testMode === 'practice' ? `<button class="btn-check-inline" onclick="checkMatching(${qIndex})">Moslashtirishni tekshirish</button>` : ''}
                            <div id="match-feedback-${qIndex}"></div>
                        </div>
                        <div class="matching-options-list">
                            <strong>Javob variantlari:</strong>
                            ${choiceKeys.map(k => `<div><strong>${k})</strong> ${q.choices[k]}</div>`).join('')}
                        </div>
                    </div>
                    ${solBlock}
                </div>
            `;
        } else if (qType === 'open') {
            html += `
                <div class="question-box" id="open-box-${qIndex}">
                    <div class="question-header-row">
                        <div class="question-title">${q.num}. ${q.question}</div>
                        ${catBadge}
                    </div>
                    ${svgBlock}
                    <div class="open-parts">
                        ${q.parts.map((part, pIdx) => `
                            <div class="open-part-row">
                                <label for="open-input-${qIndex}-${pIdx}">${part.label}</label>
                                <div class="open-input-wrap">
                                    <input type="text" id="open-input-${qIndex}-${pIdx}" placeholder="${part.placeholder || 'Javobni yozing...'}">
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    ${state.testMode === 'practice' ? `<button class="btn-check-inline" onclick="checkOpen(${qIndex})">Javobni tekshirish</button>` : ''}
                    <div id="open-feedback-${qIndex}"></div>
                    ${solBlock}
                </div>
            `;
        }
    });

    if (state.testMode === 'exam') {
        html += `
            <div class="exam-footer-bar">
                <button type="button" class="btn-finish-exam" onclick="finishExam()">
                    <i class="fa-solid fa-check-double"></i> Testni yakunlash va natijani ko'rish
                </button>
                <div id="exam-result-summary"></div>
            </div>
        `;
    }

    questionsWrapper.innerHTML = html;
}

// --- 6. CHECK ANSWER INTERACTIONS ---
window.checkAnswer = function(element, qIndex, selectedOpt) {
    const currentQuestions = state.questions[state.activeSubject];
    const q = currentQuestions[qIndex];
    const parent = element.parentElement;
    const allOptions = parent.querySelectorAll('.option-item');

    if (state.testMode === 'exam') {
        if (state.examFinished) return;
        allOptions.forEach(opt => {
            opt.classList.remove('selected');
            opt.querySelector('i').className = 'fa-regular fa-circle';
        });
        element.classList.add('selected');
        element.querySelector('i').className = 'fa-solid fa-circle-dot';
        state.userMcqAnswers[qIndex] = selectedOpt;
        return;
    }

    // Practice mode: immediate feedback + show solution if wrong
    allOptions.forEach(opt => opt.style.pointerEvents = 'none');
    const solEl = document.getElementById(`solution-${qIndex}`);

    if (selectedOpt === q.correct) {
        element.classList.add('correct');
        element.querySelector('i').className = 'fa-solid fa-circle-check';
    } else {
        element.classList.add('wrong');
        element.querySelector('i').className = 'fa-solid fa-circle-xmark';
        if (allOptions[q.correct]) {
            allOptions[q.correct].classList.add('correct');
        }
        if (solEl) solEl.classList.add('visible');
    }
};

window.checkMatching = function(qIndex) {
    const q = state.questions[state.activeSubject][qIndex];
    let correctCount = 0;
    const details = q.items.map((item, idx) => {
        const val = document.getElementById(`match-${qIndex}-${idx}`).value;
        const ok = val === item.answer;
        if (ok) correctCount++;
        return `${item.num}: ${ok ? '✓' : '✗ (to\'g\'ri: ' + item.answer + ')'}`;
    }).join(' | ');

    const fb = document.getElementById(`match-feedback-${qIndex}`);
    fb.innerHTML = `<div class="feedback-badge ${correctCount === q.items.length ? 'ok' : 'err'}">${correctCount}/${q.items.length} to'g'ri — ${details}</div>`;

    const solEl = document.getElementById(`solution-${qIndex}`);
    if (solEl && correctCount < q.items.length) {
        solEl.classList.add('visible');
    }
    return correctCount;
};

function normalizeAns(s) {
    return (s || '').trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.')
        .replace(/π/g, 'pi').replace(/−/g, '-').replace(/\*/g, '')
        .replace(/√\(?(\d+)\)?/g, 'sqrt($1)');
}

window.checkOpen = function(qIndex) {
    const q = state.questions[state.activeSubject][qIndex];
    let correctCount = 0;
    const details = q.parts.map((part, pIdx) => {
        const userVal = normalizeAns(document.getElementById(`open-input-${qIndex}-${pIdx}`).value);
        const expected = normalizeAns(part.answer);
        const ok = userVal === expected;
        if (ok) correctCount++;
        const band = pIdx === 0 ? 'a)' : 'b)';
        return `${band} ${ok ? '✓' : '✗ (to\'g\'ri: ' + part.answer + ')'}`;
    }).join(' | ');

    const fb = document.getElementById(`open-feedback-${qIndex}`);
    fb.innerHTML = `<div class="feedback-badge ${correctCount === q.parts.length ? 'ok' : 'err'}">${correctCount}/${q.parts.length} to'g'ri — ${details}</div>`;

    const solEl = document.getElementById(`solution-${qIndex}`);
    if (solEl && correctCount < q.parts.length) {
        solEl.classList.add('visible');
    }
    return correctCount === q.parts.length ? 1 : 0;
};

window.finishExam = function() {
    const list = state.questions[state.activeSubject] || [];
    state.examFinished = true;
    stopTestTimer();

    const elapsedText = formatDurationText(state.timerSeconds);
    const currentTestId = state.testIds[state.activeSubject] || 'test_01';
    const letters = ['A', 'B', 'C', 'D'];

    let mcqChars = '';
    let matchChars = '';
    let openChars = '';
    let totalQuestions = getTotalQuestionCount(list);
    let score = 0;

    list.forEach((q, qIndex) => {
        const qType = q.type || 'mcq';
        if (qType === 'mcq') {
            const box = document.getElementById(`qbox-${qIndex}`);
            if (box) {
                box.querySelectorAll('.option-item').forEach(opt => opt.style.pointerEvents = 'none');
            }
            const chosen = state.userMcqAnswers[qIndex];
            mcqChars += (chosen !== undefined && letters[chosen]) ? letters[chosen] : '-';
            if (chosen === q.correct) score++;
        } else if (qType === 'matching') {
            q.items.forEach((item, idx) => {
                const el = document.getElementById(`match-${qIndex}-${idx}`);
                const val = el ? el.value : '';
                if (el) el.disabled = true;
                matchChars += val ? val : '-';
                if (val === item.answer) score++;
            });
        } else if (qType === 'open') {
            let allOk = true;
            q.parts.forEach((part, pIdx) => {
                const inp = document.getElementById(`open-input-${qIndex}-${pIdx}`);
                const userVal = normalizeAns(inp ? inp.value : '');
                const expected = normalizeAns(part.answer);
                if (inp) inp.disabled = true;
                if (userVal !== expected) allOk = false;
            });
            openChars += allOk ? '1' : '0';
            if (allOk) score++;
        }
    });

    // Telegram ?start= uchun qisqa (<=64 belgi) javoblar va sarflangan vaqt
    const timeTag = `_t${state.timerSeconds}`;
    let payload = currentTestId;
    if (currentTestId === 'mat_01' && mcqChars.length === 32 && matchChars.length === 3 && openChars.length === 10) {
        payload = `mat01_${mcqChars}${matchChars}_${openChars}${timeTag}`;
    } else {
        const compact = `${currentTestId.replace(/[^a-zA-Z0-9]/g, '')}_${mcqChars}${timeTag}`;
        if (mcqChars.length > 0 && compact.length <= 64) payload = compact;
    }

    const tgUrl = `https://t.me/${state.TELEGRAM_BOT_USERNAME}?start=${payload}`;
    const pct = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
    const resKey = `${state.activeSubject}_${currentTestId}`;
    state.groupResults[resKey] = { score, total: totalQuestions, pct };
    localStorage.setItem('talimplus_group_results', JSON.stringify(state.groupResults));

    const summaryEl = document.getElementById('exam-result-summary');
    summaryEl.className = 'exam-result-summary';
    summaryEl.innerHTML = `
        <div style="font-size: 1.1rem; font-weight: 800; margin-bottom: 0.35rem;">
            ✅ Test yakunlandi!
        </div>
        <div style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 0.5rem;">
            Sarflangan vaqt: <strong style="color: #38bdf8;">${elapsedText}</strong> | Test raqami: <strong>#${currentTestId}</strong>
        </div>
        <div style="color: var(--text-muted); font-size: 0.85rem;">
            Javoblaringiz tayyor! Necha foiz to'g'ri ishlaganingizni, xato savollarni va yechimlarni ko'rish uchun Telegram botga o'ting:
        </div>
        <a href="${tgUrl}" target="_blank" rel="noopener" class="btn-telegram-solutions">
            <i class="fa-brands fa-telegram"></i> Javob va yechimlarni ko'rish
        </a>
        <div style="margin-top: 0.75rem;">Natijangiz: <strong>${pct}%</strong></div>
        <button type="button" class="btn-back-tests" style="margin: 0.75rem auto 0;" onclick="closeTest()">
            <i class="fa-solid fa-arrow-left"></i> Testlar ro'yxatiga qaytish
        </button>
    `;
};

// --- 7. ADMIN MODAL & ADDING QUESTIONS ---
if (openAdminBtn && adminModal) {
    openAdminBtn.addEventListener('click', () => adminModal.classList.add('active'));
}
if (closeModalBtn && adminModal) {
    closeModalBtn.addEventListener('click', () => adminModal.classList.remove('active'));
}
if (addQuestionForm) addQuestionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const subj = document.getElementById('modal-subject-select').value;
    const qText = document.getElementById('modal-q-text').value;
    const optA = document.getElementById('modal-opt-a').value;
    const optB = document.getElementById('modal-opt-b').value;
    const optC = document.getElementById('modal-opt-c').value;
    const correctIdx = parseInt(document.getElementById('modal-correct-idx').value);

    const newQuestion = {
        type: 'mcq',
        question: qText,
        options: [optA, optB, optC],
        correct: correctIdx,
        solution: "Ushbu savol foydalanuvchi tomonidan qo'shilgan."
    };

    if (!state.questions[subj]) {
        state.questions[subj] = [];
    }
    state.questions[subj].push(newQuestion);

    addQuestionForm.reset();
    adminModal.classList.remove('active');

    if (subj === state.activeSubject && state.activeTab === 'testlar') {
        renderQuestions();
    }
    alert("Savol muvaffaqiyatli qo'shildi!");
});

// --- 8. EXAM FORMAT CARD: ONLINE TEST OR PDF CHOICE ---
const examFormatCard = document.getElementById('exam-format-card');
const formatChoiceModal = document.getElementById('format-choice-modal');
const closeFormatModalBtn = document.getElementById('close-format-modal-btn');
const btnOpenOnlineTest = document.getElementById('btn-open-online-test');
const btnOpenPdfTest = document.getElementById('btn-open-pdf-test');

if (examFormatCard) {
    examFormatCard.addEventListener('click', () => {
        const subjName = getSubjectName(state.activeSubject);
        document.getElementById('format-modal-title').textContent = `${subjName} — Testni Ochish`;
        formatChoiceModal.classList.add('active');
    });
}

if (closeFormatModalBtn) {
    closeFormatModalBtn.addEventListener('click', () => {
        formatChoiceModal.classList.remove('active');
    });
}

if (btnOpenOnlineTest) {
    btnOpenOnlineTest.addEventListener('click', () => {
        formatChoiceModal.classList.remove('active');
        tabBtns.forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-tab') === 'testlar');
        });
        state.activeTab = 'testlar';
        updateTabPanels();
        document.querySelector('.main-content').scrollTo({ top: 0, behavior: 'smooth' });
    });
}

if (btnOpenPdfTest) {
    btnOpenPdfTest.addEventListener('click', () => {
        formatChoiceModal.classList.remove('active');
        openPrintablePdfView();
    });
}

function openPrintablePdfView() {
    const subjName = getSubjectName(state.activeSubject);
    const list = state.questions[state.activeSubject] || [];
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    let bodyHtml = '';
    list.forEach((q, idx) => {
        const qType = q.type || 'mcq';
        const svgHtml = q.svg ? `<div class="pdf-svg">${q.svg}</div>` : '';
        if (qType === 'mcq') {
            bodyHtml += `
                <div class="pdf-q">
                    <p><strong>${idx + 1}.</strong> ${q.question}</p>
                    ${svgHtml}
                    <div class="pdf-opts">
                        ${q.options.map((o, i) => `<div><strong>${letters[i]})</strong> ${o}</div>`).join('')}
                    </div>
                </div>
            `;
        } else if (qType === 'matching') {
            const keys = Object.keys(q.choices);
            bodyHtml += `
                <div class="pdf-q">
                    <p><strong>Moslashtirish (33–35):</strong> ${q.question}</p>
                    ${svgHtml}
                    ${q.items.map(it => `<p style="margin:4px 0;"><strong>${it.num}.</strong> ${it.prompt}</p>`).join('')}
                    <div class="pdf-opts" style="margin-top:6px;">
                        ${keys.map(k => `<div><strong>${k})</strong> ${q.choices[k]}</div>`).join('')}
                    </div>
                </div>
            `;
        } else if (qType === 'open') {
            bodyHtml += `
                <div class="pdf-q">
                    <p><strong>${q.num}.</strong> ${q.question}</p>
                    ${svgHtml}
                    ${q.parts.map(p => `<p style="margin:6px 0;">${p.label}<br><em>Javob: ______________________</em></p>`).join('')}
                </div>
            `;
        }
    });

    const printWin = window.open('', '_blank');
    if (!printWin) {
        alert("Brauzer yangi oynani blokladi. Pop-up ruxsatini yoqing.");
        return;
    }

    printWin.document.write(`<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>${subjName} - Milliy Sertifikat Testlari (PDF)</title>
<style>
    body { font-family: 'Segoe UI', Arial, sans-serif; color: #111; padding: 28px 36px; line-height: 1.45; }
    h1 { text-align: center; font-size: 20px; margin-bottom: 4px; }
    .sub { text-align: center; color: #555; font-size: 13px; margin-bottom: 20px; border-bottom: 2px solid #222; padding-bottom: 10px; }
    .pdf-q { margin-bottom: 16px; page-break-inside: avoid; }
    .pdf-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; margin-top: 6px; padding-left: 14px; }
    .pdf-svg { margin: 8px 0; background: #0f172a; display: inline-block; padding: 8px; border-radius: 8px; }
    @media print { body { padding: 12px 18px; } }
</style>
</head>
<body>
    <h1>MILLIY SERTIFIKAT — ${subjName.toUpperCase()}</h1>
    <div class="sub">Ta'limPlus | Jami: ${getTotalQuestionCount(list)} ta savol</div>
    ${bodyHtml || '<p>Bu fanda hozircha savollar mavjud emas.</p>'}
    <script>window.onload = function() { setTimeout(function(){ window.print(); }, 300); };<\/script>
</body>
</html>`);
    printWin.document.close();
}

// Initialize view
updateSubjectView();

// --- 9. SITE ADMIN PANEL (Saytda test joylash -> Server & Telegram Botga raqam yuborish) ---
const openSiteAdminBtn = document.getElementById('open-site-admin-btn');
const siteAdminModal = document.getElementById('site-admin-modal');
const closeSiteAdminBtn = document.getElementById('close-site-admin-btn');
const adminServerUrlInput = document.getElementById('admin-server-url');
const adminSecretInput = document.getElementById('admin-secret-code');
const btnStageQuestion = document.getElementById('btn-stage-question');
const btnPublishTest = document.getElementById('btn-publish-test');
const stagedCountEl = document.getElementById('staged-count');
const stagedPreviewEl = document.getElementById('staged-questions-preview');
const adminPublishStatus = document.getElementById('admin-publish-status');

let stagedQuestions = [];

if (adminServerUrlInput) {
    const savedUrl = localStorage.getItem('talimplus_server_url') || '';
    if (savedUrl) adminServerUrlInput.value = savedUrl;
}

// Admin tugmasi oddiy foydalanuvchilarga ko'rinmaydi: sayt manzili oxiriga #admin yozilsa chiqadi
function toggleSiteAdminButton() {
    if (openSiteAdminBtn) openSiteAdminBtn.style.display = location.hash === '#admin' ? '' : 'none';
}
window.addEventListener('hashchange', toggleSiteAdminButton);
toggleSiteAdminButton();

if (openSiteAdminBtn && siteAdminModal) {
    openSiteAdminBtn.addEventListener('click', () => siteAdminModal.classList.add('active'));
}
if (closeSiteAdminBtn && siteAdminModal) {
    closeSiteAdminBtn.addEventListener('click', () => siteAdminModal.classList.remove('active'));
}

if (btnStageQuestion) {
    btnStageQuestion.addEventListener('click', () => {
        const qText = document.getElementById('admin-q-text').value.trim();
        const opts = [0, 1, 2, 3].map(i => document.getElementById(`admin-opt-${i}`).value.trim());
        const correct = parseInt(document.getElementById('admin-correct-opt').value, 10);

        if (!qText || opts.some(o => !o)) {
            alert("Savol matni va barcha 4 ta variantni to'ldiring!");
            return;
        }

        stagedQuestions.push({ type: 'mcq', question: qText, options: opts, correct });
        stagedCountEl.textContent = stagedQuestions.length;
        stagedPreviewEl.innerHTML = stagedQuestions.map((q, i) => `<div>${i + 1}. ${q.question}</div>`).join('');

        document.getElementById('admin-q-text').value = '';
        [0, 1, 2, 3].forEach(i => document.getElementById(`admin-opt-${i}`).value = '');
    });
}

if (btnPublishTest) {
    btnPublishTest.addEventListener('click', async () => {
        const serverUrl = (adminServerUrlInput.value || '').trim().replace(/\/+$/, '');
        const adminCode = (adminSecretInput.value || '').trim();
        const subject = document.getElementById('admin-test-subject').value;
        const title = (document.getElementById('admin-test-title').value || 'Yangi test').trim();

        if (!adminCode) {
            alert("Admin kodini kiriting!");
            return;
        }
        if (stagedQuestions.length === 0) {
            alert("Avval kamida 1 ta savolni ro'yxatga qo'shing!");
            return;
        }

        if (!serverUrl) {
            if (adminCode !== 'talimplus2026') {
                adminPublishStatus.innerHTML = '<div class="feedback-badge err">Admin kodi noto\'g\'ri!</div>';
                return;
            }
            ensureTestGroups();
            const nextNum = state.testGroups[subject].length + 1;
            const localId = `T${Math.floor(100000 + Math.random() * 900000)}`;
            const localEntry = { test_id: localId, subject, title, questions: [...stagedQuestions] };
            const savedLocal = JSON.parse(localStorage.getItem('talimplus_local_tests') || '[]');
            savedLocal.push(localEntry);
            localStorage.setItem('talimplus_local_tests', JSON.stringify(savedLocal));

            state.testGroups[subject].push({
                label: `${nextNum}-test`,
                test_id: localId,
                questions: localEntry.questions
            });
            state.activeGroupIndex[subject] = state.testGroups[subject].length - 1;
            stagedQuestions = [];
            stagedCountEl.textContent = '0';
            stagedPreviewEl.innerHTML = '';
            adminPublishStatus.innerHTML = `<div class="feedback-badge ok">✅ Saytga ${nextNum}-test sifatida qo'shildi! Raqami: <strong>#${localId}</strong></div>`;
            if (state.activeSubject === subject && state.activeTab === 'testlar') {
                renderQuestions();
            }
            return;
        }

        localStorage.setItem('talimplus_server_url', serverUrl);
        adminPublishStatus.innerHTML = '<span style="color: #38bdf8;">Yuborilmoqda...</span>';

        try {
            const res = await fetch(`${serverUrl}/api/tests`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    admin_code: adminCode,
                    subject,
                    title,
                    questions: stagedQuestions
                })
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
                adminPublishStatus.innerHTML = `<div class="feedback-badge err">Xato: ${data.error || 'Server rad etdi'}</div>`;
                return;
            }

            const created = data.test;
            ensureTestGroups();
            const nextNum = state.testGroups[subject].length + 1;
            state.testGroups[subject].push({
                label: `${nextNum}-test`,
                test_id: created.test_id,
                questions: created.questions
            });
            state.activeGroupIndex[subject] = state.testGroups[subject].length - 1;

            stagedQuestions = [];
            stagedCountEl.textContent = '0';
            stagedPreviewEl.innerHTML = '';

            adminPublishStatus.innerHTML = `<div class="feedback-badge ok">✅ Joylandi! Test raqami: <strong>#${created.test_id}</strong> — Telegram botingizga xabar yuborildi.</div>`;
            if (state.activeSubject === subject && state.activeTab === 'testlar') {
                renderQuestions();
            }
        } catch (err) {
            adminPublishStatus.innerHTML = `<div class="feedback-badge err">Serverga ulanib bo'lmadi. Render URL ni tekshiring.</div>`;
        }
    });
}

async function loadRemoteSiteTests() {
    const serverUrl = (localStorage.getItem('talimplus_server_url') || '').trim().replace(/\/+$/, '');
    if (!serverUrl) return;
    try {
        const res = await fetch(`${serverUrl}/api/tests`);
        if (!res.ok) return;
        const data = await res.json();
        const tests = data.tests || [];
        ensureTestGroups();
        tests.forEach(t => {
            if (t.subject && Array.isArray(t.questions) && t.questions.length > 0) {
                const exists = state.testGroups[t.subject].some(g => g.test_id === t.test_id);
                if (!exists) {
                    const nextNum = state.testGroups[t.subject].length + 1;
                    state.testGroups[t.subject].push({
                        label: `${nextNum}-test`,
                        test_id: t.test_id,
                        questions: t.questions
                    });
                }
            }
        });
        if (state.activeTab === 'testlar' && Object.keys(state.userMcqAnswers).length === 0) {
            renderQuestions();
        }
    } catch (e) {
        // Server offline bo'lsa standart testlar ishlayveradi
    }
}


function loadLocalSiteTests() {
    ensureTestGroups();
    const localTests = JSON.parse(localStorage.getItem('talimplus_local_tests') || '[]');
    localTests.forEach(t => {
        if (t.subject && Array.isArray(t.questions) && t.questions.length > 0) {
            const exists = state.testGroups[t.subject].some(g => g.test_id === t.test_id);
            if (!exists) {
                const nextNum = state.testGroups[t.subject].length + 1;
                state.testGroups[t.subject].push({
                    label: `${nextNum}-test`,
                    test_id: t.test_id,
                    questions: t.questions
                });
            }
        }
    });
}
loadLocalSiteTests();
loadRemoteSiteTests();
