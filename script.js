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
