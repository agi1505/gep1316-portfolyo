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
