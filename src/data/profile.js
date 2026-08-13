/**
 * =============================================
 *  PROFİL KONFİGÜRASYONU — TEK KAYNAK
 * =============================================
 *  Kariyer boyunca sadece bu dosyayı güncelle.
 *  Tüm bileşenler buradan beslenecek.
 * =============================================
 */

const profile = {
  // ── Kimlik ──────────────────────────────────
  name: 'Enes Talay',
  initials: 'ET',
  title: 'Yazılım Mühendisi',
  tagline: 'Kod ile Değer Üretiyorum',

  // ── Konum & İletişim ────────────────────────
  location: 'Ankara, Türkiye',
  email: 'enesstalay@gmail.com',

  // ── Müsaitlik (Hero badge için) ─────────────
  // Hero'da görünür — işverenin değil, sana açık olup olmadığın
  // true = "Pozisyonlara açık" | false = "Şu an müsait değil"
  openToWork: true,

  // Şu anki rol — sadece About info kartında görünür, Hero'da değil
  // Kariyer ilerledikçe güncelle:
  // 'Junior Developer @ X' | 'Mid-level @ Y' | 'Senior @ Z' | 'Freelance'
  currentRole: 'Stajyer @ Youreye Teknoloji',

  // ── Özet (hero altındaki kısa açıklama) ─────
  bio: 'Problem çözmeye ve değer üretmeye odaklanan bir yazılım mühendisiyim. Fikri çalışan ürüne dönüştürme sürecinin her aşamasında aktif rol alıyor, temiz kod ve sürdürülebilir mimari ile kalıcı çözümler ortaya koyuyorum.',

  // ── Hakkımda sayfası uzun biyografi ─────────
  aboutLong: [
    'Yazılım geliştirmeye tutkuyla bağlı bir Yazılım Mühendisiyim. Teknolojiyi yalnızca bir araç olarak değil, anlam taşıyan ürünler yaratmanın yolu olarak görüyorum.',
    'Birden fazla teknoloji ve paradigmayla çalışma deneyimim sayesinde hem ürün hem mühendislik perspektifinden düşünebiliyor, fikri somut ve çalışan yazılıma dönüştürebiliyorum. Öğrenmeyi, üretmeyi ve iyi yazılmış kodun yarattığı farkı gözlemlemeyi seviyorum.',
  ],



  // ── Hero floating badge teknolojileri ───────
  techBadges: ['React', 'C#', 'Python', 'TypeScript', '.NET', 'AI / ML'],

  // ── Sosyal medya bağlantıları ────────────────
  socials: {
    github: 'https://github.com/EnessTalay',
    linkedin: 'https://www.linkedin.com/in/enes-talay/',
    twitter: null,
    email: 'enesstalay@gmail.com',
  },

  // ── Hakkımda bilgi kartı (sol kolon) ─────────
  // Kariyer değişince sadece burayı güncelle
  infoCard: [
    { label: 'Konum', value: 'Ankara, Türkiye 🇾🇷' },
    { label: 'Rol', value: 'Stajyer @ Youreye Teknoloji' }, // ← güncelle
    { label: 'Eğitim', value: 'MCBU Yazılım Müh. 2023–2027' },  // ← güncelle
  ],

  // ── CV bağlantısı ────────────────────────────
  cvUrl: '/cv.pdf',

  // ── Web3Forms access key ─────────────────────
  // https://web3forms.com adresinden ücretsiz al → e-postana gönder
  web3formsKey: '08775f4f-2eb9-4e23-a8ef-c2dce9ac6c52',
}

export default profile
