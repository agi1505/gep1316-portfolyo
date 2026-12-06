// a) Karanlık ve açık mod
const temaDugmesi = document.getElementById('tema-dugmesi');

temaDugmesi.addEventListener('click', () => {
  const karanlikModAcik = document.documentElement.classList.toggle('karanlik-mod');
  if (karanlikModAcik) {
    temaDugmesi.textContent = 'Açık moda geç';
  } else {
    temaDugmesi.textContent = 'Karanlık moda geç';
  }
});

temaDugmesi.hidden = false;

// b) İletişim formu doğrulaması
const form = document.getElementById('iletisim-formu');
const adAlani = document.getElementById('ad-soyad');
const epostaAlani = document.getElementById('eposta');
const mesajAlani = document.getElementById('mesaj');
const formDurumu = document.getElementById('form-durum');
const epostaDeseni = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

function alanHatasiniGuncelle(alan, hataMetni) {
  const hataAlani = document.getElementById(alan.getAttribute('aria-describedby'));
  hataAlani.textContent = hataMetni;

  if (hataMetni) {
    alan.setAttribute('aria-invalid', 'true');
  } else {
    alan.removeAttribute('aria-invalid');
  }
}

form.addEventListener('submit', (olay) => {
  olay.preventDefault();
  formDurumu.textContent = '';

  const ad = adAlani.value.trim();
  const eposta = epostaAlani.value.trim();
  const mesaj = mesajAlani.value.trim();

  const adHatasi = ad ? '' : 'Adınızı ve soyadınızı yazın.';
  let epostaHatasi = '';
  if (!eposta) {
    epostaHatasi = 'E-posta adresinizi yazın.';
  } else if (!epostaDeseni.test(eposta) || epostaAlani.validity.typeMismatch) {
    epostaHatasi = 'E-posta adresinizi deniz@ornek.com biçiminde yazın.';
  }
  const mesajHatasi = mesaj ? '' : 'Göndermek istediğiniz mesajı yazın.';

  alanHatasiniGuncelle(adAlani, adHatasi);
  alanHatasiniGuncelle(epostaAlani, epostaHatasi);
  alanHatasiniGuncelle(mesajAlani, mesajHatasi);

  const ilkHataliAlan = form.querySelector('[aria-invalid="true"]');
  if (ilkHataliAlan) {
    ilkHataliAlan.focus();
    return;
  }

  formDurumu.textContent = 'Deneme tamamlandı. Mesajınız gönderilmedi.';
});

// c) Sosyolojik araştırma konusu üretici
const konuUretici = document.getElementById('konu-uretici');
const konuDugmesi = document.getElementById('konu-dugmesi');
const konuMetni = document.getElementById('konu-metni');
const konuSayaci = document.getElementById('konu-sayaci');

const arastirmaKonulari = [
  'Üniversite öğrencilerinin çalışma saatleri kampüs yaşamına katılımlarını nasıl etkiliyor?',
  'Mahalle sakinleri ortak alanları kullanırken komşularıyla nasıl ilişkiler kuruyor?',
  'Aile içinde ev işlerinin paylaşımına ilişkin beklentiler kuşaklar arasında nasıl değişiyor?',
  'Üniversite öğrencileri sosyal medyada kendilerini farklı arkadaş gruplarına nasıl sunuyor?',
  'Toplu taşıma kullanıcılarının güvenlik algısı yolculuk saatine göre nasıl değişiyor?',
  'Başka bir şehirden gelen öğrenciler kampüste aidiyet duygusunu nasıl geliştiriyor?',
  'Öğrenci kulüplerindeki gönüllü faaliyetler yeni arkadaşlıkların kurulmasını nasıl etkiliyor?',
  'Kütüphane kullanıcıları ortak çalışma alanlarında yazılı olmayan kuralları nasıl öğreniyor?',
];

let sonKonuIndeksi = -1;
let gosterilenOneriSayisi = 0;

konuDugmesi.addEventListener('click', () => {
  const ilkOneri = sonKonuIndeksi === -1;
  const secimSayisi = ilkOneri ? arastirmaKonulari.length : arastirmaKonulari.length - 1;
  let secilenIndeks = Math.floor(Math.random() * secimSayisi);

  if (!ilkOneri && secilenIndeks >= sonKonuIndeksi) {
    secilenIndeks += 1;
  }

  sonKonuIndeksi = secilenIndeks;
  gosterilenOneriSayisi += 1;
  konuMetni.textContent = arastirmaKonulari[secilenIndeks];
  konuSayaci.textContent = `Gösterilen öneri sayısı: ${gosterilenOneriSayisi}`;
});

konuUretici.hidden = false;
