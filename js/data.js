/* ==========================================================
   Seriden Dizilere · İçerik
   Sitedeki tüm metinler burada. İçeriği değiştirmek için
   yalnızca bu dosyayı düzenlemen yeterli.
   ========================================================== */

const OWNER = {
  name: "Nahit Boran",
  role: "Yazılım geliştirici · Web & veri odaklı uygulamalar",
  email: "260408402@ostimteknik.edu.tr",
  github: "https://github.com/BoranDur",
  githubUser: "BoranDur",
  location: "Ankara, Türkiye"
};

/* Üst bantta büyük puntoyla görünen göstergeler */
const FACTS = [
  { value: 32311, label: "oyuncunun verisini işleyen PitchLab" },
  { value: 5, label: "oyun modu, tek bir platformda" },
  { value: 60, label: "bölümlük senaryo, şimdi oyun evrenine dönüşüyor" },
  { value: 6, label: "programlama ve web dili" }
];

/* Neler yapabilirim */
const SERVICES = [
  {
    title: "Web sitesi tasarımı ve geliştirme",
    text: "Kurumsal tanıtım sayfasından etkileşimli platforma kadar hızlı, mobil uyumlu ve bakımı kolay siteler.",
    tags: ["HTML", "CSS", "JavaScript"],
    icon: "web"
  },
  {
    title: "Veri odaklı uygulamalar",
    text: "Python kütüphaneleriyle veriyi toplayıp temizleyen ve web arayüzüne aktaran çözümler.",
    tags: ["Python", "API", "Veritabanı"],
    icon: "data"
  },
  {
    title: "Algoritma ve hesaplama",
    text: "Matematik eğitiminden gelen altyapıyla, yoğun hesaplama gerektiren problemler için C ile verimli kod.",
    tags: ["C", "Analiz", "Optimizasyon"],
    icon: "calc"
  },
  {
    title: "Oyun ve hikâye tasarımı",
    text: "Senaryo yazımından oyun mekaniğine; kullanıcıyı içine çeken interaktif deneyimler.",
    tags: ["Senaryo", "Oyun tasarımı"],
    icon: "game"
  }
];

const ABOUT = {
  intro:
    "Merhaba, ben Nahit Boran. Matematikte öğrendiğim düşünme biçimini yazılıma taşıyorum: problemi parçalara ayırmak, sabırla çözmek ve sonucu sade bir ürüne dönüştürmek.",
  paragraphs: [
    "Liseyi Büyük Kolej'de bitirdikten sonra TED Üniversitesi Matematik bölümünde okudum. Analiz, teoremler ve soyut düşünme bana her problemin bir yapısı olduğunu öğretti.",
    "Beşinci yılımda Ostim Teknik Üniversitesi Bilgisayar Programcılığı'na geçtim ve teoride kurduğum fikirleri koda dökmeye başladım. Sitenin adı da buradan geliyor: matematiğin serilerinden, kodun dizilerine."
  ],
  timeline: [
    { year: "Lise", title: "Büyük Kolej", text: "Temellerin atıldığı yıllar." },
    { year: "Lisans", title: "TED Üniversitesi · Matematik", text: "Analiz, teoremler ve soyut düşünme." },
    { year: "Geçiş", title: "Ostim Teknik Üniversitesi", text: "Bilgisayar Programcılığı ile koda geçiş." },
    { year: "Bugün", title: "Web & yapay zekâ", text: "Web geliştirmede derinleşmek, yapay zekâya yönelmek." }
  ],
  interests: ["Oyun tasarımı", "Uygulama tasarımı", "Kod yazmak", "Bilgisayar donanımı", "Web tasarımı", "Yapay zekâ"]
};

const CASE = {
  title: "PitchLab",
  subtitle: "Küresel futbol oyunları ve ansiklopedisi",
  problem:
    "Futbol verisi dağınık: oyuncu, kulüp ve ülke bilgileri farklı kaynaklarda ve çoğu zaman kuru tablolar halinde.",
  solution:
    "Dünyadaki futbolcuları, kulüpleri ve ülkeleri canlı veriyle tek bir yerde toplayan; oyun modları ve ansiklopedi bölümüyle veriyi oynanabilir hale getiren bir web platformu.",
  stats: [
    { value: 32311, label: "Oyuncu" },
    { value: 22437, label: "Kulüp" },
    { value: 258, label: "Ülke" }
  ],
  modes: [
    { name: "Futboldle", text: "İpuçlarıyla gizli futbolcuyu 8 hakta bul." },
    { name: "Gol Avı", text: "Oyuncuları çarpan slotlarına yerleştir, gol barajını aş." },
    { name: "Maç & Değer Düellosu", text: "Maç sayısı ya da piyasa değeri üzerinden düello." },
    { name: "Oyuncu & Stadyum", text: "Kariyer izi ve stadyum bilgisi modları." },
    { name: "Keşfet", text: "Tüm oyuncular, kulüpler ve milli takımlar ansiklopedisi." }
  ],
  stack: ["HTML", "CSS", "JavaScript", "Python", "Wikidata"]
};

const PROJECTS = [
  {
    status: "Geliştiriliyor",
    title: "Futbol ve futbolcular web sitesi",
    text: "Futbol ve futbolcular hakkında kapsamlı bir web sitesi. Tamamlandığında yayına alınacak.",
    stack: ["HTML", "CSS", "JavaScript", "Python"]
  },
  {
    status: "Araştırma",
    title: "C ile matematiksel analiz hesaplamaları",
    text: "Teoremlere dayalı, yüksek hesaplama gücü gerektiren analiz problemleri için C ile yazılmış çözümler.",
    stack: ["C", "Analiz", "Algoritma"]
  },
  {
    status: "Tasarım aşaması",
    title: "Sitcom'dan hikâyeli oyuna",
    text: "4 sezon ve 60 bölümden oluşan kendi yazdığım sitcom evrenini hikâyeli bir oyuna dönüştürüyorum.",
    stack: ["Senaryo", "Oyun tasarımı"]
  }
];

const SKILLS = [
  { group: "Programlama", items: [
    { name: "C", note: "Performans ve matematiksel hesaplama" },
    { name: "Python", note: "Kütüphanelerle veri işleme ve aktarım" },
    { name: "Java", note: "Nesne yönelimli programlama" }
  ]},
  { group: "Web", items: [
    { name: "HTML", note: "Anlamlı, erişilebilir yapı" },
    { name: "CSS", note: "Tasarım, düzen ve animasyon" },
    { name: "JavaScript", note: "Etkileşim ve veri bağlama" }
  ]},
  { group: "Diller", items: [
    { name: "İngilizce", note: "Yabancı dil" },
    { name: "İspanyolca", note: "Yabancı dil" },
    { name: "Flemenkçe", note: "Giriş seviyesi" }
  ]}
];

const PROCESS = [
  { title: "Dinle ve analiz et", text: "İhtiyacı, hedef kitleyi ve başarı ölçütünü netleştiririz." },
  { title: "Tasarla", text: "Sayfa yapısı ve görünüm, kod yazılmadan önce birlikte onaylanır." },
  { title: "Geliştir", text: "Temiz, belgelenmiş ve her ekranda çalışan kod." },
  { title: "Yayınla ve destekle", text: "Siteyi yayına alır, sonrasında güncellemelerde yanında olurum." }
];
