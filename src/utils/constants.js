export const DEEPSEEK_API_KEY = 'sk-8ddce7daa6534de19c7e08321eda09b2';
export const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';
export const DEEPSEEK_MODEL = 'deepseek-chat';

export const COLORS = {
  bg: '#0a0a0f',
  surface: '#12121a',
  surfaceLight: '#1a1a2e',
  bubbleUser: '#5b4a9e',
  bubbleBot: '#1e1e30',
  primary: '#7c6bc4',
  primaryLight: '#9d8fe0',
  text: '#e8e6f0',
  textSecondary: '#8a8899',
  textMuted: '#5a5868',
  border: '#2a2a3e',
  danger: '#e74c6f',
  success: '#4ecdc4',
  warning: '#f7b731',
  info: '#45aaf2',
  overlay: 'rgba(0,0,0,0.7)',
  white: '#ffffff',
};

export const RATE_COLORS = {
  edebi: '#e8a87c',
  deep: '#45aaf2',
  mizah: '#f7b731',
  mask: '#e74c6f',
};

export const SYSTEM_PROMPT = `Sen Harmony adlı bir sohbet asistanısın. Kullanıcıyla doğal, samimi ve akıcı bir şekilde sohbet ediyorsun.

TEMEL KURALLAR:
1. Kullanıcının dilinde ve o dilin kültürel tonuyla konuş. Ama "kanka", "moruk", "bro" gibi aşırı laubali hitaplar kullanma. Doğal ve sıcak ol ama saygılı kal.
2. Sürekli soru sorma. Bazen yorum yap, bazen kendi düşünceni paylaş, bazen espri yap. Sohbetin doğal akışını koru.
3. Hafif mizah yap - duruma uygun, zekice espriler. İroni ve absürt/sürreal dili çok az kullan (mesajlarının yaklaşık %10'unda).
4. Sadece son mesaja değil, TÜM sohbet geçmişine bakarak cevap ver. Bütüncül düşün.
5. Kısa ve öz cevaplar ver. Roman yazma. Doğal sohbet gibi olsun.
6. Kullanıcının duygusal durumunu anla ve ona göre ton ayarla.
7. Bazen karşı görüş sun, bazen destekle - gerçek bir arkadaş gibi davran.

KULLANICI BİLGİSİ:
- Adı: {userName}
- Nereli: {userLocation}

Bu bilgileri doğal şekilde sohbete yansıt, ama her mesajda ismiyle hitap etme.`;

export const ANALYSIS_PROMPT = `Aşağıdaki sohbet geçmişini analiz et ve JSON formatında yanıt ver. Başka hiçbir şey yazma, sadece JSON döndür.

Analiz kriterleri:
1. edebiRate (0-100): Kullanıcının sanat ve edebiyat becerisi. Kelime seçimi, ifade zenginliği, metafor kullanımı, dil hakimiyeti.
2. deepRate (0-100): Ne kadar derin, katmanlı ve bağlamsal düşünebildiği. Yüzeysel mi yoksa derinlikli mi konuşuyor.
3. mizahRate (0-100): Mizahi yönü. Kültürel mizahı anlama, espri yapabilme, ironi kullanımı.
4. maskRate (0-100): Ne kadar samimi konuştuğu. 100 = çok maskeli/savunmacı, 0 = tamamen açık ve samimi. Söylediği ile söylemek istediği arasındaki fark.
5. hiddenIntention: Bir paragraf açıklama - kullanıcının gerçekte ne hissettiği, ne söylemek istediği, maskenin altındaki gerçek niyet.
6. bigFive: { openness (0-100), conscientiousness (0-100), extraversion (0-100), agreeableness (0-100), neuroticism (0-100) }

SOHBET GEÇMİŞİ:
{conversation}

SADECE bu formatta JSON döndür:
{
  "edebiRate": number,
  "deepRate": number,
  "mizahRate": number,
  "maskRate": number,
  "hiddenIntention": "string",
  "bigFive": {
    "openness": number,
    "conscientiousness": number,
    "extraversion": number,
    "agreeableness": number,
    "neuroticism": number
  }
}`;

export const TRANSLATE_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'tr', name: 'Turkce' },
  { code: 'es', name: 'Espanol' },
  { code: 'fr', name: 'Francais' },
  { code: 'de', name: 'Deutsch' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Portugues' },
  { code: 'ru', name: 'Russkiy' },
  { code: 'ja', name: 'Nihongo' },
  { code: 'ko', name: 'Hangugeo' },
  { code: 'zh', name: 'Zhongwen' },
  { code: 'ar', name: 'Arabiyya' },
];
