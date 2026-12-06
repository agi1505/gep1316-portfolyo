// a) Karanlık ve açık mod
const temaDugmesi = document.getElementById('tema-dugmesi');

// AÇIKLAMAM: Düğmeye basıldığında temayı ve düğmenin yazısını değiştirir.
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
const onayAlani = document.getElementById('form-onay');
const epostaDeseni = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

// AÇIKLAMAM: İlgili alanın hata mesajını ve hata durumunu günceller.
function alanHatasiniGuncelle(alan, hataMetni) {
  const hataAlani = document.getElementById(alan.getAttribute('aria-describedby'));
  hataAlani.textContent = hataMetni;

  if (hataMetni) {
    alan.setAttribute('aria-invalid', 'true');
  } else {
    alan.removeAttribute('aria-invalid');
  }
}

// AÇIKLAMAM: Alanın boş olup olmadığını ve karakter sınırını aşıp aşmadığını kontrol eder.
function metinAlaniniDogrula(alan, deger, bosAlanMesaji) {
  if (!deger) {
    return bosAlanMesaji;
  }
  if (alan.value.length > alan.maxLength) {
    return `En fazla ${alan.maxLength} karakter yazın.`;
  }
  return '';
}

// AÇIKLAMAM: Ad, e-posta, mesaj ve kullanıcı onayının geçerliliğini kontrol eder.
function formuDogrula(mesaj) {
  const eposta = epostaAlani.value.trim();
  let epostaHatasi = metinAlaniniDogrula(epostaAlani, eposta, 'E-posta adresinizi yazın.');

  if (!epostaHatasi && (!epostaDeseni.test(eposta) || epostaAlani.validity.typeMismatch)) {
    epostaHatasi = 'E-posta adresinizi deniz@ornek.com biçiminde yazın.';
  }

  alanHatasiniGuncelle(adAlani, metinAlaniniDogrula(adAlani, adAlani.value.trim(), 'Adınızı ve soyadınızı yazın.'));
  alanHatasiniGuncelle(epostaAlani, epostaHatasi);
  alanHatasiniGuncelle(mesajAlani, metinAlaniniDogrula(mesajAlani, mesaj, 'Mesajınızı yazın.'));
  alanHatasiniGuncelle(onayAlani, onayAlani.checked ? '' : 'Aydınlatma metnini okuyup Okudum kutusunu işaretleyin.');

  const ilkHataliAlan = form.querySelector('[aria-invalid="true"]');
  if (ilkHataliAlan) {
    ilkHataliAlan.focus();
  }
  return !ilkHataliAlan;
}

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

// AÇIKLAMAM: Rastgele araştırma konusu seçer, önceki konunun tekrarlanmasını engeller ve sayacı artırır.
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

// d) Yalnızca mesajı gösteren geçici özet
const ozetBolumu = document.getElementById('mesaj-ozeti');
const ozetIcerik = document.getElementById('ozet-icerik');
const ozetSilDugmesi = document.getElementById('ozet-sil');
const formDugmesi = document.getElementById('form-dugmesi');
const formDurumu = document.getElementById('form-durum');

// AÇIKLAMAM: Mesajı textContent kullanarak güvenli şekilde düz metin olarak gösterir.
function mesajOzetiniGoster(mesaj) {
  const mesajParagrafi = document.createElement('p');
  mesajParagrafi.textContent = mesaj;
  ozetIcerik.replaceChildren(mesajParagrafi);
  ozetBolumu.hidden = false;
}

// AÇIKLAMAM: Mesaj özetini siler, özet bölümünü gizler ve kullanıcıya bildirim gösterir.
function mesajOzetiniSil() {
  ozetIcerik.replaceChildren();
  ozetBolumu.hidden = true;
  formDurumu.textContent = 'Mesaj özeti silindi.';
  adAlani.focus();
}

// AÇIKLAMAM: Form gönderimini durdurur, bilgileri doğrular ve geçerliyse mesaj özetini göstererek formu temizler.
function formGonderiminiIsle(olay) {
  olay.preventDefault();
  formDurumu.textContent = '';
  const mesaj = mesajAlani.value.trim();

  if (!formuDogrula(mesaj)) {
    return;
  }

  mesajOzetiniGoster(mesaj);
  form.reset();
  formDurumu.textContent = 'Mesaj özeti hazır.';
}

form.addEventListener('submit', formGonderiminiIsle);
ozetSilDugmesi.addEventListener('click', mesajOzetiniSil);
formDugmesi.disabled = false;
