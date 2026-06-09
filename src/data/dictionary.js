// LingoMatch dictionary — 128 common words in 10 languages
// Each entry: { en, es, fr, de, it, pt, ja, ko, zh, ar }

export const LANGUAGES = {
  en: { name: 'English', native: 'English', dir: 'ltr' },
  es: { name: 'Spanish', native: 'Español', dir: 'ltr' },
  fr: { name: 'French', native: 'Français', dir: 'ltr' },
  de: { name: 'German', native: 'Deutsch', dir: 'ltr' },
  it: { name: 'Italian', native: 'Italiano', dir: 'ltr' },
  pt: { name: 'Portuguese', native: 'Português', dir: 'ltr' },
  ja: { name: 'Japanese', native: '日本語', dir: 'ltr' },
  ko: { name: 'Korean', native: '한국어', dir: 'ltr' },
  zh: { name: 'Chinese', native: '中文', dir: 'ltr' },
  ar: { name: 'Arabic', native: 'العربية', dir: 'rtl' },
}

export const LANGUAGE_LIST = Object.entries(LANGUAGES).map(([code, meta]) => ({
  code,
  ...meta,
}))

export const UI_LANGUAGES = [
  { code: 'en', name: 'English' },
]

const WORDS = [
  // === People & Family ===
  { en: 'mother', es: 'madre', fr: 'mère', de: 'Mutter', it: 'madre', pt: 'mãe', ja: '母', ko: '어머니', zh: '母亲', ar: 'أم' },
  { en: 'father', es: 'padre', fr: 'père', de: 'Vater', it: 'padre', pt: 'pai', ja: '父', ko: '아버지', zh: '父亲', ar: 'أب' },
  { en: 'sister', es: 'hermana', fr: 'sœur', de: 'Schwester', it: 'sorella', pt: 'irmã', ja: '姉', ko: '자매', zh: '姐妹', ar: 'أخت' },
  { en: 'brother', es: 'hermano', fr: 'frère', de: 'Bruder', it: 'fratello', pt: 'irmão', ja: '兄', ko: '형제', zh: '兄弟', ar: 'أخ' },
  { en: 'baby', es: 'bebé', fr: 'bébé', de: 'Baby', it: 'bambino', pt: 'bebê', ja: '赤ちゃん', ko: '아기', zh: '婴儿', ar: 'طفل' },
  { en: 'friend', es: 'amigo', fr: 'ami', de: 'Freund', it: 'amico', pt: 'amigo', ja: '友達', ko: '친구', zh: '朋友', ar: 'صديق' },
  { en: 'teacher', es: 'profesor', fr: 'professeur', de: 'Lehrer', it: 'insegnante', pt: 'professor', ja: '先生', ko: '선생님', zh: '老师', ar: 'معلم' },
  { en: 'doctor', es: 'médico', fr: 'médecin', de: 'Arzt', it: 'medico', pt: 'médico', ja: '医者', ko: '의사', zh: '医生', ar: 'طبيب' },
  { en: 'child', es: 'niño', fr: 'enfant', de: 'Kind', it: 'bambino', pt: 'criança', ja: '子供', ko: '아이', zh: '孩子', ar: 'طفل' },
  { en: 'person', es: 'persona', fr: 'personne', de: 'Person', it: 'persona', pt: 'pessoa', ja: '人', ko: '사람', zh: '人', ar: 'شخص' },

  // === Food & Drink ===
  { en: 'water', es: 'agua', fr: 'eau', de: 'Wasser', it: 'acqua', pt: 'água', ja: '水', ko: '물', zh: '水', ar: 'ماء' },
  { en: 'bread', es: 'pan', fr: 'pain', de: 'Brot', it: 'pane', pt: 'pão', ja: 'パン', ko: '빵', zh: '面包', ar: 'خبز' },
  { en: 'milk', es: 'leche', fr: 'lait', de: 'Milch', it: 'latte', pt: 'leite', ja: '牛乳', ko: '우유', zh: '牛奶', ar: 'حليب' },
  { en: 'meat', es: 'carne', fr: 'viande', de: 'Fleisch', it: 'carne', pt: 'carne', ja: '肉', ko: '고기', zh: '肉', ar: 'لحم' },
  { en: 'rice', es: 'arroz', fr: 'riz', de: 'Reis', it: 'riso', pt: 'arroz', ja: 'ご飯', ko: '밥', zh: '米饭', ar: 'أرز' },
  { en: 'fruit', es: 'fruta', fr: 'fruit', de: 'Obst', it: 'frutta', pt: 'fruta', ja: '果物', ko: '과일', zh: '水果', ar: 'فاكهة' },
  { en: 'apple', es: 'manzana', fr: 'pomme', de: 'Apfel', it: 'mela', pt: 'maçã', ja: 'りんご', ko: '사과', zh: '苹果', ar: 'تفاح' },
  { en: 'banana', es: 'plátano', fr: 'banane', de: 'Banane', it: 'banana', pt: 'banana', ja: 'バナナ', ko: '바나나', zh: '香蕉', ar: 'موز' },
  { en: 'egg', es: 'huevo', fr: 'œuf', de: 'Ei', it: 'uovo', pt: 'ovo', ja: '卵', ko: '계란', zh: '鸡蛋', ar: 'بيضة' },
  { en: 'cheese', es: 'queso', fr: 'fromage', de: 'Käse', it: 'formaggio', pt: 'queijo', ja: 'チーズ', ko: '치즈', zh: '奶酪', ar: 'جبن' },
  { en: 'sugar', es: 'azúcar', fr: 'sucre', de: 'Zucker', it: 'zucchero', pt: 'açúcar', ja: '砂糖', ko: '설탕', zh: '糖', ar: 'سكر' },
  { en: 'salt', es: 'sal', fr: 'sel', de: 'Salz', it: 'sale', pt: 'sal', ja: '塩', ko: '소금', zh: '盐', ar: 'ملح' },
  { en: 'coffee', es: 'café', fr: 'café', de: 'Kaffee', it: 'caffè', pt: 'café', ja: 'コーヒー', ko: '커피', zh: '咖啡', ar: 'قهوة' },
  { en: 'tea', es: 'té', fr: 'thé', de: 'Tee', it: 'tè', pt: 'chá', ja: 'お茶', ko: '차', zh: '茶', ar: 'شاي' },

  // === Animals ===
  { en: 'dog', es: 'perro', fr: 'chien', de: 'Hund', it: 'cane', pt: 'cachorro', ja: '犬', ko: '개', zh: '狗', ar: 'كلب' },
  { en: 'cat', es: 'gato', fr: 'chat', de: 'Katze', it: 'gatto', pt: 'gato', ja: '猫', ko: '고양이', zh: '猫', ar: 'قطة' },
  { en: 'bird', es: 'pájaro', fr: 'oiseau', de: 'Vogel', it: 'uccello', pt: 'pássaro', ja: '鳥', ko: '새', zh: '鸟', ar: 'طائر' },
  { en: 'fish', es: 'pez', fr: 'poisson', de: 'Fisch', it: 'pesce', pt: 'peixe', ja: '魚', ko: '물고기', zh: '鱼', ar: 'سمكة' },
  { en: 'horse', es: 'caballo', fr: 'cheval', de: 'Pferd', it: 'cavallo', pt: 'cavalo', ja: '馬', ko: '말', zh: '马', ar: 'حصان' },
  { en: 'cow', es: 'vaca', fr: 'vache', de: 'Kuh', it: 'mucca', pt: 'vaca', ja: '牛', ko: '소', zh: '牛', ar: 'بقرة' },
  { en: 'lion', es: 'león', fr: 'lion', de: 'Löwe', it: 'leone', pt: 'leão', ja: 'ライオン', ko: '사자', zh: '狮子', ar: 'أسد' },
  { en: 'elephant', es: 'elefante', fr: 'éléphant', de: 'Elefant', it: 'elefante', pt: 'elefante', ja: '象', ko: '코끼리', zh: '大象', ar: 'فيل' },
  { en: 'monkey', es: 'mono', fr: 'singe', de: 'Affe', it: 'scimmia', pt: 'macaco', ja: '猿', ko: '원숭이', zh: '猴子', ar: 'قرد' },
  { en: 'bear', es: 'oso', fr: 'ours', de: 'Bär', it: 'orso', pt: 'urso', ja: 'クマ', ko: '곰', zh: '熊', ar: 'دب' },

  // === Nature & Weather ===
  { en: 'sun', es: 'sol', fr: 'soleil', de: 'Sonne', it: 'sole', pt: 'sol', ja: '太陽', ko: '태양', zh: '太阳', ar: 'شمس' },
  { en: 'moon', es: 'luna', fr: 'lune', de: 'Mond', it: 'luna', pt: 'lua', ja: '月', ko: '달', zh: '月亮', ar: 'قمر' },
  { en: 'star', es: 'estrella', fr: 'étoile', de: 'Stern', it: 'stella', pt: 'estrela', ja: '星', ko: '별', zh: '星星', ar: 'نجمة' },
  { en: 'rain', es: 'lluvia', fr: 'pluie', de: 'Regen', it: 'pioggia', pt: 'chuva', ja: '雨', ko: '비', zh: '雨', ar: 'مطر' },
  { en: 'snow', es: 'nieve', fr: 'neige', de: 'Schnee', it: 'neve', pt: 'neve', ja: '雪', ko: '눈', zh: '雪', ar: 'ثلج' },
  { en: 'wind', es: 'viento', fr: 'vent', de: 'Wind', it: 'vento', pt: 'vento', ja: '風', ko: '바람', zh: '风', ar: 'ريح' },
  { en: 'fire', es: 'fuego', fr: 'feu', de: 'Feuer', it: 'fuoco', pt: 'fogo', ja: '火', ko: '불', zh: '火', ar: 'نار' },
  { en: 'tree', es: 'árbol', fr: 'arbre', de: 'Baum', it: 'albero', pt: 'árvore', ja: '木', ko: '나무', zh: '树', ar: 'شجرة' },
  { en: 'flower', es: 'flor', fr: 'fleur', de: 'Blume', it: 'fiore', pt: 'flor', ja: '花', ko: '꽃', zh: '花', ar: 'زهرة' },
  { en: 'mountain', es: 'montaña', fr: 'montagne', de: 'Berg', it: 'montagna', pt: 'montanha', ja: '山', ko: '산', zh: '山', ar: 'جبل' },
  { en: 'river', es: 'río', fr: 'rivière', de: 'Fluss', it: 'fiume', pt: 'rio', ja: '川', ko: '강', zh: '河流', ar: 'نهر' },
  { en: 'sea', es: 'mar', fr: 'mer', de: 'Meer', it: 'mare', pt: 'mar', ja: '海', ko: '바다', zh: '海', ar: 'بحر' },
  { en: 'sky', es: 'cielo', fr: 'ciel', de: 'Himmel', it: 'cielo', pt: 'céu', ja: '空', ko: '하늘', zh: '天空', ar: 'سماء' },

  // === Home ===
  { en: 'house', es: 'casa', fr: 'maison', de: 'Haus', it: 'casa', pt: 'casa', ja: '家', ko: '집', zh: '房子', ar: 'منزل' },
  { en: 'door', es: 'puerta', fr: 'porte', de: 'Tür', it: 'porta', pt: 'porta', ja: 'ドア', ko: '문', zh: '门', ar: 'باب' },
  { en: 'window', es: 'ventana', fr: 'fenêtre', de: 'Fenster', it: 'finestra', pt: 'janela', ja: '窓', ko: '창문', zh: '窗户', ar: 'نافذة' },
  { en: 'table', es: 'mesa', fr: 'table', de: 'Tisch', it: 'tavolo', pt: 'mesa', ja: 'テーブル', ko: '테이블', zh: '桌子', ar: 'طاولة' },
  { en: 'chair', es: 'silla', fr: 'chaise', de: 'Stuhl', it: 'sedia', pt: 'cadeira', ja: '椅子', ko: '의자', zh: '椅子', ar: 'كرسي' },
  { en: 'bed', es: 'cama', fr: 'lit', de: 'Bett', it: 'letto', pt: 'cama', ja: 'ベッド', ko: '침대', zh: '床', ar: 'سرير' },
  { en: 'kitchen', es: 'cocina', fr: 'cuisine', de: 'Küche', it: 'cucina', pt: 'cozinha', ja: '台所', ko: '부엌', zh: '厨房', ar: 'مطبخ' },
  { en: 'bathroom', es: 'baño', fr: 'salle de bain', de: 'Badezimmer', it: 'bagno', pt: 'banheiro', ja: '浴室', ko: '욕실', zh: '浴室', ar: 'حمام' },
  { en: 'room', es: 'habitación', fr: 'chambre', de: 'Zimmer', it: 'stanza', pt: 'quarto', ja: '部屋', ko: '방', zh: '房间', ar: 'غرفة' },
  { en: 'garden', es: 'jardín', fr: 'jardin', de: 'Garten', it: 'giardino', pt: 'jardim', ja: '庭', ko: '정원', zh: '花园', ar: 'حديقة' },

  // === Body ===
  { en: 'head', es: 'cabeza', fr: 'tête', de: 'Kopf', it: 'testa', pt: 'cabeça', ja: '頭', ko: '머리', zh: '头', ar: 'رأس' },
  { en: 'hand', es: 'mano', fr: 'main', de: 'Hand', it: 'mano', pt: 'mão', ja: '手', ko: '손', zh: '手', ar: 'يد' },
  { en: 'eye', es: 'ojo', fr: 'œil', de: 'Auge', it: 'occhio', pt: 'olho', ja: '目', ko: '눈', zh: '眼睛', ar: 'عين' },
  { en: 'ear', es: 'oreja', fr: 'oreille', de: 'Ohr', it: 'orecchio', pt: 'orelha', ja: '耳', ko: '귀', zh: '耳朵', ar: 'أذن' },
  { en: 'mouth', es: 'boca', fr: 'bouche', de: 'Mund', it: 'bocca', pt: 'boca', ja: '口', ko: '입', zh: '嘴巴', ar: 'فم' },
  { en: 'nose', es: 'nariz', fr: 'nez', de: 'Nase', it: 'naso', pt: 'nariz', ja: '鼻', ko: '코', zh: '鼻子', ar: 'أنف' },
  { en: 'foot', es: 'pie', fr: 'pied', de: 'Fuß', it: 'piede', pt: 'pé', ja: '足', ko: '발', zh: '脚', ar: 'قدم' },
  { en: 'hair', es: 'cabello', fr: 'cheveux', de: 'Haar', it: 'capelli', pt: 'cabelo', ja: '髪', ko: '머리카락', zh: '头发', ar: 'شعر' },
  { en: 'heart', es: 'corazón', fr: 'cœur', de: 'Herz', it: 'cuore', pt: 'coração', ja: '心臓', ko: '심장', zh: '心脏', ar: 'قلب' },
  { en: 'blood', es: 'sangre', fr: 'sang', de: 'Blut', it: 'sangue', pt: 'sangue', ja: '血', ko: '피', zh: '血', ar: 'دم' },

  // === Colors ===
  { en: 'red', es: 'rojo', fr: 'rouge', de: 'Rot', it: 'rosso', pt: 'vermelho', ja: '赤', ko: '빨간색', zh: '红色', ar: 'أحمر' },
  { en: 'blue', es: 'azul', fr: 'bleu', de: 'Blau', it: 'blu', pt: 'azul', ja: '青', ko: '파란색', zh: '蓝色', ar: 'أزرق' },
  { en: 'green', es: 'verde', fr: 'vert', de: 'Grün', it: 'verde', pt: 'verde', ja: '緑', ko: '초록색', zh: '绿色', ar: 'أخضر' },
  { en: 'yellow', es: 'amarillo', fr: 'jaune', de: 'Gelb', it: 'giallo', pt: 'amarelo', ja: '黄色', ko: '노란색', zh: '黄色', ar: 'أصفر' },
  { en: 'white', es: 'blanco', fr: 'blanc', de: 'Weiß', it: 'bianco', pt: 'branco', ja: '白', ko: '흰색', zh: '白色', ar: 'أبيض' },
  { en: 'black', es: 'negro', fr: 'noir', de: 'Schwarz', it: 'nero', pt: 'preto', ja: '黒', ko: '검은색', zh: '黑色', ar: 'أسود' },
  { en: 'purple', es: 'morado', fr: 'violet', de: 'Lila', it: 'viola', pt: 'roxo', ja: '紫', ko: '보라색', zh: '紫色', ar: 'أرجواني' },
  { en: 'pink', es: 'rosa', fr: 'rose', de: 'Rosa', it: 'rosa', pt: 'rosa', ja: 'ピンク', ko: '분홍색', zh: '粉色', ar: 'وردي' },
  { en: 'orange', es: 'naranja', fr: 'orange', de: 'Orange', it: 'arancione', pt: 'laranja', ja: 'オレンジ', ko: '주황색', zh: '橙色', ar: 'برتقالي' },
  { en: 'gray', es: 'gris', fr: 'gris', de: 'Grau', it: 'grigio', pt: 'cinza', ja: '灰色', ko: '회색', zh: '灰色', ar: 'رمادي' },

  // === Places & Travel ===
  { en: 'city', es: 'ciudad', fr: 'ville', de: 'Stadt', it: 'città', pt: 'cidade', ja: '都市', ko: '도시', zh: '城市', ar: 'مدينة' },
  { en: 'country', es: 'país', fr: 'pays', de: 'Land', it: 'paese', pt: 'país', ja: '国', ko: '나라', zh: '国家', ar: 'بلد' },
  { en: 'school', es: 'escuela', fr: 'école', de: 'Schule', it: 'scuola', pt: 'escola', ja: '学校', ko: '학교', zh: '学校', ar: 'مدرسة' },
  { en: 'hospital', es: 'hospital', fr: 'hôpital', de: 'Krankenhaus', it: 'ospedale', pt: 'hospital', ja: '病院', ko: '병원', zh: '医院', ar: 'مستشفى' },
  { en: 'market', es: 'mercado', fr: 'marché', de: 'Markt', it: 'mercato', pt: 'mercado', ja: '市場', ko: '시장', zh: '市场', ar: 'سوق' },
  { en: 'airport', es: 'aeropuerto', fr: 'aéroport', de: 'Flughafen', it: 'aeroporto', pt: 'aeroporto', ja: '空港', ko: '공항', zh: '机场', ar: 'مطار' },
  { en: 'hotel', es: 'hotel', fr: 'hôtel', de: 'Hotel', it: 'hotel', pt: 'hotel', ja: 'ホテル', ko: '호텔', zh: '酒店', ar: 'فندق' },
  { en: 'restaurant', es: 'restaurante', fr: 'restaurant', de: 'Restaurant', it: 'ristorante', pt: 'restaurante', ja: 'レストラン', ko: '레스토랑', zh: '餐厅', ar: 'مطعم' },
  { en: 'bank', es: 'banco', fr: 'banque', de: 'Bank', it: 'banca', pt: 'banco', ja: '銀行', ko: '은행', zh: '银行', ar: 'بنك' },
  { en: 'park', es: 'parque', fr: 'parc', de: 'Park', it: 'parco', pt: 'parque', ja: '公園', ko: '공원', zh: '公园', ar: 'حديقة' },
  { en: 'beach', es: 'playa', fr: 'plage', de: 'Strand', it: 'spiaggia', pt: 'praia', ja: '浜辺', ko: '해변', zh: '海滩', ar: 'شاطئ' },
  { en: 'museum', es: 'museo', fr: 'musée', de: 'Museum', it: 'museo', pt: 'museu', ja: '博物館', ko: '박물관', zh: '博物馆', ar: 'متحف' },

  // === Clothing ===
  { en: 'shirt', es: 'camisa', fr: 'chemise', de: 'Hemd', it: 'camicia', pt: 'camisa', ja: 'シャツ', ko: '셔츠', zh: '衬衫', ar: 'قميص' },
  { en: 'pants', es: 'pantalones', fr: 'pantalon', de: 'Hose', it: 'pantaloni', pt: 'calças', ja: 'ズボン', ko: '바지', zh: '裤子', ar: 'بنطال' },
  { en: 'shoe', es: 'zapato', fr: 'chaussure', de: 'Schuh', it: 'scarpa', pt: 'sapato', ja: '靴', ko: '신발', zh: '鞋子', ar: 'حذاء' },
  { en: 'hat', es: 'sombrero', fr: 'chapeau', de: 'Hut', it: 'cappello', pt: 'chapéu', ja: '帽子', ko: '모자', zh: '帽子', ar: 'قبعة' },
  { en: 'coat', es: 'abrigo', fr: 'manteau', de: 'Mantel', it: 'cappotto', pt: 'casaco', ja: 'コート', ko: '코트', zh: '外套', ar: 'معطف' },
  { en: 'dress', es: 'vestido', fr: 'robe', de: 'Kleid', it: 'vestito', pt: 'vestido', ja: 'ドレス', ko: '드레스', zh: '连衣裙', ar: 'فستان' },
  { en: 'jacket', es: 'chaqueta', fr: 'veste', de: 'Jacke', it: 'giacca', pt: 'jaqueta', ja: 'ジャケット', ko: '재킷', zh: '夹克', ar: 'سترة' },
  { en: 'sock', es: 'calcetín', fr: 'chaussette', de: 'Socke', it: 'calzino', pt: 'meia', ja: '靴下', ko: '양말', zh: '袜子', ar: 'جورب' },
  { en: 'glove', es: 'guante', fr: 'gant', de: 'Handschuh', it: 'guanto', pt: 'luva', ja: '手袋', ko: '장갑', zh: '手套', ar: 'قفاز' },
  { en: 'scarf', es: 'bufanda', fr: 'écharpe', de: 'Schal', it: 'sciarpa', pt: 'cachecol', ja: 'マフラー', ko: '목도리', zh: '围巾', ar: 'وشاح' },

  // === Time ===
  { en: 'morning', es: 'mañana', fr: 'matin', de: 'Morgen', it: 'mattina', pt: 'manhã', ja: '朝', ko: '아침', zh: '早上', ar: 'صباح' },
  { en: 'afternoon', es: 'tarde', fr: 'après-midi', de: 'Nachmittag', it: 'pomeriggio', pt: 'tarde', ja: '午後', ko: '오후', zh: '下午', ar: 'بعد الظهر' },
  { en: 'evening', es: 'noche', fr: 'soir', de: 'Abend', it: 'sera', pt: 'noite', ja: '夕方', ko: '저녁', zh: '晚上', ar: 'مساء' },
  { en: 'night', es: 'noche', fr: 'nuit', de: 'Nacht', it: 'notte', pt: 'noite', ja: '夜', ko: '밤', zh: '夜晚', ar: 'ليل' },
  { en: 'today', es: 'hoy', fr: 'aujourd\'hui', de: 'heute', it: 'oggi', pt: 'hoje', ja: '今日', ko: '오늘', zh: '今天', ar: 'اليوم' },
  { en: 'yesterday', es: 'ayer', fr: 'hier', de: 'gestern', it: 'ieri', pt: 'ontem', ja: '昨日', ko: '어제', zh: '昨天', ar: 'أمس' },
  { en: 'tomorrow', es: 'mañana', fr: 'demain', de: 'morgen', it: 'domani', pt: 'amanhã', ja: '明日', ko: '내일', zh: '明天', ar: 'غداً' },
  { en: 'week', es: 'semana', fr: 'semaine', de: 'Woche', it: 'settimana', pt: 'semana', ja: '週', ko: '주', zh: '星期', ar: 'أسبوع' },
  { en: 'month', es: 'mes', fr: 'mois', de: 'Monat', it: 'mese', pt: 'mês', ja: '月', ko: '달', zh: '月', ar: 'شهر' },
  { en: 'year', es: 'año', fr: 'année', de: 'Jahr', it: 'anno', pt: 'ano', ja: '年', ko: '년', zh: '年', ar: 'سنة' },
  { en: 'day', es: 'día', fr: 'jour', de: 'Tag', it: 'giorno', pt: 'dia', ja: '日', ko: '날', zh: '天', ar: 'يوم' },

  // === Verbs ===
  { en: 'eat', es: 'comer', fr: 'manger', de: 'essen', it: 'mangiare', pt: 'comer', ja: '食べる', ko: '먹다', zh: '吃', ar: 'أكل' },
  { en: 'drink', es: 'beber', fr: 'boire', de: 'trinken', it: 'bere', pt: 'beber', ja: '飲む', ko: '마시다', zh: '喝', ar: 'شرب' },
  { en: 'sleep', es: 'dormir', fr: 'dormir', de: 'schlafen', it: 'dormire', pt: 'dormir', ja: '寝る', ko: '자다', zh: '睡觉', ar: 'نام' },
  { en: 'run', es: 'correr', fr: 'courir', de: 'rennen', it: 'correre', pt: 'correr', ja: '走る', ko: '달리다', zh: '跑', ar: 'ركض' },
  { en: 'walk', es: 'caminar', fr: 'marcher', de: 'gehen', it: 'camminare', pt: 'andar', ja: '歩く', ko: '걷다', zh: '走路', ar: 'مشى' },
  { en: 'talk', es: 'hablar', fr: 'parler', de: 'sprechen', it: 'parlare', pt: 'falar', ja: '話す', ko: '말하다', zh: '说话', ar: 'تحدث' },
  { en: 'read', es: 'leer', fr: 'lire', de: 'lesen', it: 'leggere', pt: 'ler', ja: '読む', ko: '읽다', zh: '读', ar: 'قرأ' },
  { en: 'write', es: 'escribir', fr: 'écrire', de: 'schreiben', it: 'scrivere', pt: 'escrever', ja: '書く', ko: '쓰다', zh: '写', ar: 'كتب' },
  { en: 'see', es: 'ver', fr: 'voir', de: 'sehen', it: 'vedere', pt: 'ver', ja: '見る', ko: '보다', zh: '看', ar: 'رأى' },
  { en: 'hear', es: 'oír', fr: 'entendre', de: 'hören', it: 'sentire', pt: 'ouvir', ja: '聞く', ko: '듣다', zh: '听', ar: 'سمع' },
  { en: 'buy', es: 'comprar', fr: 'acheter', de: 'kaufen', it: 'comprare', pt: 'comprar', ja: '買う', ko: '사다', zh: '买', ar: 'اشترى' },
  { en: 'sell', es: 'vender', fr: 'vendre', de: 'verkaufen', it: 'vendere', pt: 'vender', ja: '売る', ko: '팔다', zh: '卖', ar: 'باع' },
  { en: 'cook', es: 'cocinar', fr: 'cuisiner', de: 'kochen', it: 'cucinare', pt: 'cozinhar', ja: '料理する', ko: '요리하다', zh: '做饭', ar: 'طبخ' },
  { en: 'sing', es: 'cantar', fr: 'chanter', de: 'singen', it: 'cantare', pt: 'cantar', ja: '歌う', ko: '노래하다', zh: '唱歌', ar: 'غنى' },
  { en: 'dance', es: 'bailar', fr: 'danser', de: 'tanzen', it: 'ballare', pt: 'dançar', ja: '踊る', ko: '춤추다', zh: '跳舞', ar: 'رقص' },
  { en: 'swim', es: 'nadar', fr: 'nager', de: 'schwimmen', it: 'nuotare', pt: 'nadar', ja: '泳ぐ', ko: '수영하다', zh: '游泳', ar: 'سبح' },
  { en: 'fly', es: 'volar', fr: 'voler', de: 'fliegen', it: 'volare', pt: 'voar', ja: '飛ぶ', ko: '날다', zh: '飞', ar: 'طار' },
  { en: 'learn', es: 'aprender', fr: 'apprendre', de: 'lernen', it: 'imparare', pt: 'aprender', ja: '学ぶ', ko: '배우다', zh: '学习', ar: 'تعلم' },

  // === Emotions ===
  { en: 'happy', es: 'feliz', fr: 'heureux', de: 'glücklich', it: 'felice', pt: 'feliz', ja: '幸せ', ko: '행복한', zh: '快乐', ar: 'سعيد' },
  { en: 'sad', es: 'triste', fr: 'triste', de: 'traurig', it: 'triste', pt: 'triste', ja: '悲しい', ko: '슬픈', zh: '悲伤', ar: 'حزين' },
  { en: 'angry', es: 'enojado', fr: 'en colère', de: 'wütend', it: 'arrabbiato', pt: 'zangado', ja: '怒っている', ko: '화난', zh: '生气', ar: 'غاضب' },
  { en: 'scared', es: 'asustado', fr: 'effrayé', de: 'ängstlich', it: 'spaventato', pt: 'assustado', ja: '怖い', ko: '무서운', zh: '害怕', ar: 'خائف' },
  { en: 'tired', es: 'cansado', fr: 'fatigué', de: 'müde', it: 'stanco', pt: 'cansado', ja: '疲れた', ko: '피곤한', zh: '累', ar: 'متعب' },
  { en: 'hungry', es: 'hambriento', fr: 'affamé', de: 'hungrig', it: 'affamato', pt: 'com fome', ja: '空腹', ko: '배고픈', zh: '饿', ar: 'جائع' },
  { en: 'thirsty', es: 'sediento', fr: 'assoiffé', de: 'durstig', it: 'assetato', pt: 'com sede', ja: '喉が渇いた', ko: '목마른', zh: '渴', ar: 'عطشان' },
  { en: 'love', es: 'amor', fr: 'amour', de: 'Liebe', it: 'amore', pt: 'amor', ja: '愛', ko: '사랑', zh: '爱', ar: 'حب' },
  { en: 'hate', es: 'odio', fr: 'haine', de: 'Hass', it: 'odio', pt: 'ódio', ja: '憎しみ', ko: '증오', zh: '恨', ar: 'كراهية' },
  { en: 'fear', es: 'miedo', fr: 'peur', de: 'Angst', it: 'paura', pt: 'medo', ja: '恐怖', ko: '두려움', zh: '恐惧', ar: 'خوف' },

  // === Numbers ===
  { en: 'one', es: 'uno', fr: 'un', de: 'eins', it: 'uno', pt: 'um', ja: '一', ko: '일', zh: '一', ar: 'واحد' },
  { en: 'two', es: 'dos', fr: 'deux', de: 'zwei', it: 'due', pt: 'dois', ja: '二', ko: '이', zh: '二', ar: 'اثنان' },
  { en: 'three', es: 'tres', fr: 'trois', de: 'drei', it: 'tre', pt: 'três', ja: '三', ko: '삼', zh: '三', ar: 'ثلاثة' },
  { en: 'four', es: 'cuatro', fr: 'quatre', de: 'vier', it: 'quattro', pt: 'quatro', ja: '四', ko: '사', zh: '四', ar: 'أربعة' },
  { en: 'five', es: 'cinco', fr: 'cinq', de: 'fünf', it: 'cinque', pt: 'cinco', ja: '五', ko: '오', zh: '五', ar: 'خمسة' },
]

// Derive word lists per language
export function getWords(langCode) {
  if (!WORDS.length) return []
  return WORDS.map(w => ({
    id: w.en.replace(/\s+/g, '-'),
    translation: w[langCode] || w.en,
    en: w.en,
  }))
}

export function getWordById(id) {
  return WORDS.find(w => w.en.replace(/\s+/g, '-') === id)
}

export function getRandomWords(count, excludeId, langCode) {
  const available = WORDS.filter(w => w.en.replace(/\s+/g, '-') !== excludeId)
  const shuffled = [...available].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count).map(w => ({
    id: w.en.replace(/\s+/g, '-'),
    translation: w[langCode] || w.en,
    en: w.en,
  }))
}

export default WORDS
