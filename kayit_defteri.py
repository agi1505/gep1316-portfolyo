# Kamusal Alan Gözlem Defteri: kurgusal gözlem kayıtlarını yönetir.
# Kayıt ekleme, listeleme, tarih filtresi ve özet işlemleri sunar.
from datetime import date

# Yeni bir kayıt ekle.
def kayit_ekle(kayitlar, alan_kodu, tarih, sure, etkilesim):
    # Bilgileri sözlük olarak sakla.
    kayit = {"alan_kodu": alan_kodu, "tarih": tarih, "sure": sure, "etkilesim": etkilesim}
    # Kaydı listeye ekle.
    kayitlar.append(kayit)
    # Eklenen kaydı döndür.
    return kayit

# Kayıtları tablo halinde göster.
def kayit_listele(kayitlar):
    # Boş listeyi kontrol et.
    if not kayitlar:
        # Bilgi ver.
        print("Kayıt bulunamadı.")
        # Fonksiyonu bitir.
        return
    # Başlıkları yazdır.
    print(f"{'Alan kodu':<12} {'Tarih':<12} {'Süre (dk)':>10} {'Etkileşim':>10}")
    # Her kaydı dolaş.
    for k in kayitlar:
        # Bilgileri aynı sırada göster.
        print(f"{k['alan_kodu']:<12} {k['tarih']:<12} {k['sure']:>10} {k['etkilesim']:>10}")

# Belirtilen tarihten sonraki kayıtları seç.
def tarih_filtrele(kayitlar, tarih):
    # Sınır tarihini dahil etmeden yeni liste döndür.
    return [k for k in kayitlar if k['tarih'] > tarih]

# Kayıtların özetini hesapla.
def ozet_hesapla(kayitlar):
    # Kayıt sayısını bul.
    sayi = len(kayitlar)
    # Etkileşimleri topla.
    toplam = sum(k['etkilesim'] for k in kayitlar)
    # Boş listede sıfıra bölme yapma.
    ortalama = toplam / sayi if sayi else 0
    # En yüksek etkileşimli kaydı bul.
    en_buyuk = max(kayitlar, key=lambda k: k['etkilesim']) if sayi else None
    # Özeti sözlük olarak döndür.
    return {"kayit_sayisi": sayi, "toplam_etkilesim": toplam, "ortalama_etkilesim": ortalama, "en_fazla_etkilesim": en_buyuk}

# Tarihin biçimini ve geçerliliğini kontrol et.
def tarih_dogrula(metin):
    # Gerçek bir takvim tarihine dönüştür.
    try:
        # Tarihi takvim kurallarına göre çözümle.
        sonuc = date.fromisoformat(metin)
    except ValueError:
        # Python hata mesajı yerine Türkçe açıklama ver.
        raise ValueError("Geçerli bir tarih girin (YYYY-AA-GG).") from None
    # Yalnızca standart YYYY-AA-GG biçimini kabul et.
    if sonuc.isoformat() != metin:
        # Geçersiz biçimde hata bildir.
        raise ValueError("Tarih YYYY-AA-GG biçiminde olmalı.")
    # Doğrulanmış tarihi döndür.
    return metin

# Menü üzerinden kullanıcıyla etkileşim kur.
def menu():
    # Başlangıçta boş kayıt listesi oluştur.
    kayitlar = []
    # Çıkış seçilene kadar menüyü tekrarla.
    while True:
        # Menü seçeneklerini göster.
        print("\n1. Ekle | 2. Listele | 3. Filtrele | 4. Özet | 5. Çıkış")
        # Kullanıcının seçimini al.
        secim = input("Seçim: ").strip()
        # Kayıt ekleme seçeneğini kontrol et.
        if secim == "1":
            # Hatalı girdileri yakala.
            try:
                # Alan kodunu al.
                alan_kodu = input("Alan kodu: ").strip()
                # Boş kodu engelle.
                if not alan_kodu:
                    # Hata bildir.
                    raise ValueError("Alan kodu boş olamaz.")
                # Tarihi al ve doğrula.
                tarih = tarih_dogrula(input("Tarih (YYYY-AA-GG): ").strip())
                # Süreyi tam sayıya dönüştür.
                try:
                    # Süreyi tam sayıya çevir.
                    sure = int(input("Süre (dk): "))
                except ValueError:
                    # Hatalı süreyi Türkçe bildir.
                    raise ValueError("Süre tam sayı olmalı.") from None
                # Etkileşim sayısını tam sayıya dönüştür.
                try:
                    # Etkileşim sayısını tam sayıya çevir.
                    etkilesim = int(input("Etkileşim sayısı: "))
                except ValueError:
                    # Hatalı etkileşim sayısını Türkçe bildir.
                    raise ValueError("Etkileşim sayısı tam sayı olmalı.") from None
                # Sayıların geçerli aralıkta olduğunu kontrol et.
                if sure <= 0 or etkilesim < 0:
                    # Hata bildir.
                    raise ValueError("Süre pozitif, etkileşim negatif olmayan sayı olmalı.")
                # Doğrulanmış kaydı ekle.
                kayit_ekle(kayitlar, alan_kodu, tarih, sure, etkilesim)
                # Başarı mesajını göster.
                print("Kayıt eklendi.")
            # Geçersiz girdi hatasını yakala.
            except ValueError as hata:
                # Programı durdurmadan bilgi ver.
                print(f"Geçersiz girdi: {hata}")
        # Listeleme seçeneğini kontrol et.
        elif secim == "2":
            # Tüm kayıtları yazdır.
            kayit_listele(kayitlar)
        # Filtreleme seçeneğini kontrol et.
        elif secim == "3":
            # Geçersiz tarih hatasını yakala.
            try:
                # Sınır tarihini al ve doğrula.
                tarih = tarih_dogrula(input("Hangi tarihten sonra (YYYY-AA-GG): ").strip())
                # Filtrelenmiş kayıtları göster.
                kayit_listele(tarih_filtrele(kayitlar, tarih))
            # Tarih hatasında menüye dön.
            except ValueError as hata:
                # Hata mesajını göster.
                print(f"Geçersiz girdi: {hata}")
        # Özet seçeneğini kontrol et.
        elif secim == "4":
            # Özeti hesapla.
            ozet = ozet_hesapla(kayitlar)
            # Kayıt sayısını göster.
            print(f"Kayıt sayısı: {ozet['kayit_sayisi']}")
            # Toplam etkileşimi göster.
            print(f"Toplam etkileşim: {ozet['toplam_etkilesim']}")
            # Ortalamayı iki ondalıkla göster.
            print(f"Ortalama etkileşim: {ozet['ortalama_etkilesim']:.2f}")
            # En yüksek etkileşimli kaydı al.
            en_buyuk = ozet['en_fazla_etkilesim']
            # Kayıt varsa ayrıntısını göster.
            if en_buyuk is not None:
                # En yüksek kaydı yazdır.
                kayit_listele([en_buyuk])
            # Kayıt yoksa bilgi ver.
            else:
                # Boş özet mesajı yazdır.
                print("En yüksek etkileşim: Kayıt yok.")
        # Çıkış seçeneğini kontrol et.
        elif secim == "5":
            # Veda mesajını yazdır.
            print("Program kapatıldı.")
            # Menü döngüsünü bitir.
            break
        # Diğer tüm seçimleri reddet.
        else:
            # Geçersiz seçim mesajını göster.
            print("Geçersiz seçim.")

# Dosya doğrudan çalıştırıldığında menüyü başlat.
if __name__ == "__main__":
    # Menü fonksiyonunu çağır.
    menu()
