# Plan

**Kurallar:** Sırayla git. Bir oturumda bir görev. "Bitti sayılır" maddeleri sağlanmadan `[x]` yapılmaz.
Bitince: PLAN'da `[x]` → DURUM.md güncelle → commit + push → kullanıcıya kısa özet.

---

## Faz 0 — Hazırlık

- [x] **F0.1 Ortam kontrolü**
  Node.js (LTS), npm ve git kurulu mu, sürümleri ne? Eksikse kullanıcıya işletim sistemine göre adım adım
  kurulumu anlat. `git config user.name / user.email` ayarlı mı? (Commit'lerde görünen e-posta herkese açık olur;
  kullanıcıya GitHub'ın "noreply" e-posta seçeneğini anlat.)
  *Bitti sayılır:* `node -v`, `npm -v`, `git --version` çalışıyor; sonuçlar DURUM.md > Notlar'da.

- [x] **F0.2 GitHub organizasyonu ve depo** (K9)
  Yeni hesap AÇILMAZ. Kullanıcıya kendi hesabından ücretsiz organizasyon açmayı adım adım anlat:
  github.com › sağ üstte profil fotoğrafı › Organizations (veya Settings › Organizations) › New organization › Free.
  İsim önerisi: `selaminsaat` (doluysa `selam-insaat`, `selaminsaat-rize`).
  Organizasyonda **public** depo: `<org-adı>.github.io` → site `https://<org-adı>.github.io` kök adreste açılır.
  Yerelde `git init`, uzak depoyu bağla, bu başlangıç dosyalarını ilk commit olarak gönder
  (`gh` CLI varsa kullan, yoksa kullanıcıya tarayıcıdan adımları anlat).
  *Bitti sayılır:* GitHub'da depo ve ilk commit görünüyor; org adı, depo ve site adresi KARARLAR.md > K9'a yazıldı.

---

## Faz 1 — İskelet, görseller ve panel

- [x] **F1.1 Astro + Tailwind kurulumu**
  Güncel kararlı Astro, Tailwind CSS, TypeScript (strict), sharp. Mevcut dosyalara (CLAUDE.md, docs/, .claude/,
  icerik-paketleri/, kaynaklar/) dokunmadan kur. Yapı: `src/pages`, `src/components`, `src/layouts`,
  `src/content`, `public/`. `<html lang="tr">`. Sade bir "Yakında" ana sayfası.
  *Bitti sayılır:* `npm run dev` ve `npm run build` çalışıyor; CLAUDE.md > Komutlar güncel.

- [x] **F1.2 Otomatik yayın (GitHub Pages)**
  GitHub Actions ile her push'ta derle ve GitHub Pages'e yayınla. Astro `site` (gerekiyorsa `base`) ayarını yap.
  Kullanıcıya Settings › Pages › Source: "GitHub Actions" ayarını adım adım anlat.
  *Bitti sayılır:* site github.io adresinde açılıyor; kırık link/görsel yok.

- [x] **F1.3 İçerik şeması**
  Astro content collections + zod. Alan adları Türkçe-ASCII:
  - **markalar:** ad, slug, logo, logo_kaynak_url?, kisa_aciklama, aciklama (uzun), web_sitesi?, sira, yayinda
  - **kategoriler:** ad, slug, ust_kategori? (alt kategori desteği), gorsel?, kisa_aciklama, sira, yayinda
  - **kullanim_alanlari:** ad, slug, ikon — ör. iç mekân, dış mekân, ıslak hacim, yerden ısıtma, zemin, duvar,
    cephe, havuz, sıcak su, soğuk su, atık su, içme suyu, altyapı, çatı
  - **ozellik_tanimlari:** ad (ör. "Maks. karo ebadı"), birim? (ör. "cm"), aciklama?, sira
    → karşılaştırma tablosunun satırları
  - **urunler:** ad, slug, marka (ref), kategori (ref), **kart_tipi** (`grup` | `marka_tur` | `urun`, zorunlu — K11), kisa_aciklama,
    **seriler[]** (seri/model adları, ör. "Tiera", "Nita"; opsiyonel — özellikle `marka_tur` kartları için),
    **gorseller[]** ({gorsel, alt_metin, kaynak_url?} — ilk sıradaki ana görsel),
    one_cikanlar[] (kısa maddeler: "Esnek", "Dona dayanıklı"), kullanim_alanlari[] (ref),
    teknik_ozellikler[] ({ozellik: ref → ozellik_tanimlari, deger}), olculer[] (ör. "Ø20 mm", "25 kg torba"),
    teknik_foy? (PDF), ilgili_urunler[] (ref),
    **kaynak_sayfalar[]** (üreticinin resmi ürün sayfası adresleri; bilgi ve görsel kaynağı, sitede gösterilmez),
    sira, one_cikan (ana sayfada göster), yayinda.
    Markdown gövdesi = detaylı açıklama ("Nerede kullanılır", "Nasıl uygulanır" gibi bölümler).
  - **ayarlar** (tek dosya): firma bilgileri, şubeler[], ana sayfa metinleri → docs/FIRMA.md'den doldur
  Referanslar doğrulanmalı: olmayan markaya bağlı ürün, derlemeyi anlaşılır bir hata mesajıyla durdurmalı.
  `yayinda: false` olan kayıtlar sitede hiçbir yerde görünmemeli.
  `docs/ICERIK-SEMASI.md` yaz: her alanın anlamı, zorunlu/opsiyonel, birer örnek dosya.
  (Beyin takımı içerik paketlerini buna göre hazırlayacak.)
  *Bitti sayılır:* build geçiyor; ICERIK-SEMASI.md var.

- [x] **F1.4 Örnek veri**
  Kategoriler: `docs/KATALOG-YAPISI.md`'deki **11 ana kategori** (ust_kategori boş) + şu alt kategoriler:
  Tesisat Boruları › PPRC Temiz Su, PVC Atık Su, Altyapı; Yapı Kimyasalları › Seramik Yapıştırıcı.
  Markalar: Fırat, Baumit.
  Ürünler (adlar KATALOG-YAPISI.md'deki gibi):
  "Fırat PPRC Borular (PN20 / PN25)" (`grup`), "Fırat PVC Atık Su Ek Parçaları" (`grup`),
  "Fırat Triplex Koruge Altyapı Boruları & Ek Parçaları" (`grup`), "Baumit Basic" (`urun`), "Baumit Flexo" (`urun`),
  "Baumit Flex Uni" (`urun`).
  **Teknik değer UYDURMA:** hepsi `TASLAK` işaretli, teknik alanlar boş. Gerçek içerik F3.2'de paketle gelecek.
  Basit (tasarımsız) ürün listesi ve ürün detay sayfası — verinin aktığını görmek için.
  *Bitti sayılır:* 6 ürün sitede listeleniyor, detay sayfaları açılıyor.

- [x] **F1.5 Görsel hattı** (K10 — çok önemli)
  a) `npm run gorsel:hazirla -- <dosya|klasör>`: sharp ile uzun kenar ≤ 1600 px, WebP (kalite ~80), EXIF temizliği,
     dosya adı `<urun-slug>-<n>.webp`, doğru hedef klasöre kopyalama.
  b) `npm run gorsel:rapor`: görseli olmayan, tek görselli, küçük (< 800 px) ya da `kaynak_url`'si boş ürünleri listeler.
  c) Görseli olmayan ürün için yer tutucu bileşen (marka logosu + kategori adı, açık zemin) — kırık görsel asla yok.
  d) `/gorsel` komutunun adımlarıyla 6 örnek ürün + 2 marka logosu için görsel bul, doğrula, hazırla, içeriğe bağla.
  e) Üretici görsellerinin zeminleri çok dağınıksa: arka plan temizlemeyi (ör. rembg) 2–3 üründe DENE,
     önce/sonra halini kullanıcıya göster; kullanıcı onaylarsa hatta ekle, onaylamazsa ekleme.
  *Bitti sayılır:* 6 örnek ürün görselleriyle sitede; rapor komutu çalışıyor; kullanıcı görselleri gördü ve onayladı.
  Alt görevler (tek oturuma sığmadığı için bölündü, 2026-11-14):
  - [x] **F1.5a** Araçlar: a) `gorsel:hazirla`, b) `gorsel:rapor`, c) yer tutucu bileşen.
    *Bitti sayılır:* iki komut örnek dosyalarla çalışıyor; görselsiz ürün sayfasında yer tutucu görünüyor; build geçiyor.
  - [x] **F1.5b** d) `/gorsel` adımlarıyla 6 örnek ürün + 2 marka logosu; kullanıcıya gösterip onay al.
  - [x] **F1.5c** e) Arka plan temizleme denemesi (2–3 ürün, önce/sonra) → kullanıcı kararı.
    + Küçük görselleri bozmadan büyütme denemesi (kullanıcı isteği, 2026-11-14): yapay zekâ ile büyütme (ör. Real-ESRGAN)
    Fırat 710 px ve Baumit 400 px görsellerde; özellikle ambalaj yazıları bozuluyor mu bak. Önce/sonra göster → kullanıcı kararı.

- [x] **F1.6 Panel (Sveltia CMS)**
  `/admin` altında Sveltia CMS, GitHub backend, bu depo. Koleksiyonlar F1.3 şemasıyla birebir.
  Panel etiketleri Türkçe ve açıklayıcı (ör. "Kısa açıklama — ürün kartında görünür").
  Referans alanlar açılır listeden seçilsin. Slug'lar Türkçe karakter dönüşümüyle otomatik.
  Panelden yüklenen görseller de standarda uymalı: Sveltia'nın görsel dönüştürme ayarlarını kontrol et
  (WebP, en fazla 1600 px); olmuyorsa build sırasında Astro'nun optimizasyonu yeterli mi kontrol et.
  Telefonla çekilmiş büyük fotoğraf yüklemeyi de test et.
  Giriş: "Sign in with Token" — fine-grained token, sadece bu depo (Contents: read/write, Metadata: read,
  gerekirse Pull requests: read/write). Token oluşturmayı kullanıcıya adım adım anlat (K8: tek kullanıcı).
  Kullanıcıyla canlı test: panelden bir ürünün açıklamasını değiştir ve bir görsel ekle → kaydet → birkaç dakika içinde sitede görünsün.
  *Bitti sayılır:* canlı test başarılı; şema ile panel alanları birebir.

- [x] **F1.7 Panel kılavuzu**
  `docs/PANEL-KULLANIMI.md`: kod bilmeyen biri için Türkçe, kısa, ekran adımlarıyla. Token alma, panele giriş,
  ürün ekleme, **görsel ekleme ve sıralama (ilk görsel = ana görsel)**, yayından kaldırma, değişikliğin siteye
  düşme süresi, "bir şey bozulursa ne yapılır".
  *Bitti sayılır:* kılavuz var, kullanıcı okuyup onayladı.

---

## Faz 2 — Vitrin tasarımı (görsel öncelikli)

- [x] **F2.1 Tasarım sistemi**
  docs/FIRMA.md'deki kimlik. Renkler logodan (siyah + turuncu). Font: Türkçe destekli, Fontsource ile.
  Bileşenler: buton, **ürün kartı (görsel baskın: büyük, sabit oranlı görsel alanı, açık zemin, object-contain)**,
  rozet, kullanım alanı ikonu, bölüm başlığı, header (logo, menü, ara butonu), footer (şubeler, iletişim).
  Mobilde altta sabit "Ara" butonu.
  *Bitti sayılır:* `/stil-rehberi` sayfasında tüm bileşenler gerçek ürün görselleriyle görülüyor (noindex). Kullanıcı onayı alındı.

- [x] **F2.2 Ana sayfa** (K12) — dengeli genel görünüm, tek bir kategori büyütülmez: arama + kısa güven mesajı →
  11 ana kategorinin **eşit boyutlu görselli kartları** → marka logoları şeridi (**Fırat Boru ilk ve vurgulu**) →
  farklı kategorilerden karışık öne çıkan ürünler → çözüm sayfaları alanı (F4.5'e kadar gizli) → şubeler/iletişim özeti.
- [x] **F2.3 Kategori sayfası** — alt kategoriler, görselli ürün kartları, filtre (marka, kullanım alanı).
  Kategoride birden çok marka varsa ürünler **marka başlıkları altında gruplanır** (ör. Bataryalar: ECA / KAS).
  JavaScript kapalıyken de liste görünür.
- [x] **F2.4 Ürün detay sayfası** — **büyük görsel galerisi: küçük resimlerle geçiş, tıklayınca tam ekran büyütme,
  mobilde kaydırarak geçiş ve parmakla yakınlaştırma**; öne çıkanlar, kullanım alanı ikonları, teknik özellik tablosu,
  ölçüler, teknik föy indir, detaylı açıklama, ilgili ürünler (görselli), "Bilgi almak için arayın".
  Sadece dolu bölümler görünür. `kart_tipi`'ne göre vurgu: `grup` → ölçüler öne; `marka_tur` → seriler ve örnek
  görseller; `urun` → teknik tablo ve karşılaştırma. Her üç tiple de test et.
- [x] **F2.5 Marka sayfaları** — marka listesi (logolar) + marka detay (logo, tanıtım, ürünleri kategoriye göre gruplu).
- [x] **F2.6 Karşılaştırma tablosu** — kategoride teknik özelliği dolu 2+ ürün varsa otomatik tablo
  (satırlar: ozellik_tanimlari, sütunlar: ürünler, sütun başında ürün görseli). Mobilde okunur olmalı.
- [x] **F2.7 Arama** — Pagefind ile site içi arama, sonuçlarda küçük görsel; header'da arama kutusu.
  Türkçe karakterle test et.
- [x] **F2.8 İletişim** — şubeler (adres, telefon, saatler, Google Haritalar linki), tıklayınca arayan telefon linkleri.
  Kurumsal sayfa yok (K3).
- [x] **F2.9 Kalite turu** — 360px / 768px / masaüstü, Lighthouse 90+ (özellikle görsel yükleme hızı / LCP:
  ilk ekrandaki görsel öncelikli, diğerleri lazy), sitemap, robots.txt, title/description, Open Graph görseli
  (ürün sayfalarında ürün görseli), 404 sayfası, favicon. Görsel sayısı arttıkça build uzarsa Actions'a önbellek ekle.

---

## Faz 3 — Gerçek içerik ve görseller

- [x] **F3.1 İçerik paketi içe aktarıcı**
  Beyin takımı içerikleri `icerik-paketleri/NNN-ad/` klasörlerinde, ICERIK-SEMASI.md formatında gönderir
  (Markdown/JSON; her ürün için `kaynak_sayfalar`). `npm run icerik:aktar -- 001-firat-baumit` komutu paketi
  doğrular (şema, referanslar), varsa paketteki görselleri hazırlar, `src/content`'e kopyalar, özet rapor verir.
  Aynı slug varsa üzerine yazmadan önce raporlar.
- [x] **F3.2 Paket 001: Fırat + Baumit** — içe aktar, TASLAK örnekleri gerçek içerikle değiştir,
  ardından `/gorsel eksikler` ile görselleri tamamla.
- [x] **F3.3–F3.7 Paketler 002–006** (2026-11-17): 002 Banyo & Mutfak (v3), 003 Tesisat tamamlama (v2), 004 Yapı Kimyasalları +
  Yalıtım & Çatı (v2), 005 Boya (v2), 006 Seramik + El Aletleri (v2) içe aktarıldı → 189 kart, 45 marka, 60 kategori. Görseller: ayrı iş.
- [x] **F3.8 Paket 007 Hırdavat & Nalburiye** (2026-11-17): 25 kart + 3 karta elle ek; KATALOG-YAPISI siteden yeniden üretildi
  (`node scripts/katalog-yapisi.ts`). KATALOG'un tamamı sitede: 214 kart, 52 marka, 68 kategori.
- [x] **F3.9 Ana kategori görselleri** (2026-11-18 kullanıcı onayı) — görseli olmayan ana kategorilere o kategorideki en iyi
  ürün görselini ata (`npm run gorsel:rapor` listeler).
- [x] **F3.10 Marka logoları** (2026-11-18 kullanıcı onayı) — logosu olmayan ~50 markaya resmi sitelerden logo (`/gorsel` adımları,
  SVG tercih). Birkaç oturum sürebilir (F3.10a, b…).
  - [x] F3.10a Büyük markalar (15/17; KAS ve Weber siteleri bot korumalı → F3.10b'ye taşındı): ECA, Serel, KAS, Güral, Orka, Baymak, Filli Boya, Kale Kilit, Sika, Yurtbay, Weber,
    Güral Seramik, Marshall, Bosch, Fawori, İzocam, Onduline.
  - [x] F3.10b (11/19; KAS, Weber, Knipex, MBT, BTM, Çukurova, Gezer, Master → F3.10c): İzeltaş, Knipex, MBT, Mesa, Dömark, Samir, Stina, BTM, UKS, Çukurova, Poelsan, Sumak, Selsil, KL Pro, Beybi,
    Gezer, Master.
  - [x] F3.10c (6/24 bulundu: Visam, Teknopomp, Yuma, Yapar/YPR, Wonder, Türkoğlu; kalan 18 logosuz → yazı gösteriliyor): KAS, Weber, Knipex, MBT, BTM, Çukurova, Gezer, Master, AKY, Baykara, Dekor, Foma, Genç, Hazal, KBS, Samtel, Saraylı, Teknopomp, Türkoğlu, Visam, Wonder, Yakar,
    Yapar, Yuma.
- [~] **F3.11 PDF katalog sayfa düzeni** (→ F6.6'ya katıldı) (2026-11-18 kullanıcı onayı) — sayfa altlarındaki boşlukları azalt (DURUM > Öneriler).
- [ ] **F3.x Diğer paketler** — geldikçe buraya eklenir (her paket: içe aktar → `/gorsel eksikler` → rapor).

---

## Faz 6 — Marka ağırlıklı yeni yapı (K16, 2026-11-19)

Kaynak: `kataloglar/` (fiyat içerir, gitignore) + `docs/KATALOG-INCELEME.md`. Fiyat hiçbir yerde yok. Her adım marka marka, onaylı ilerler.

- [x] **F6.1 Yeni yapı tasarımı** — `docs/YENI-YAPI.md`: içerik modeli (marka → ürün grubu → seri; seri içinde model satırları +
  ürün kodları), iki menü (Markalar varsayılan, Ürün Grupları), marka sayfası düzeni, ürün grupları
  ağacı (Banyo'nun bölünmesi vb.), mevcut 213 kartın yeni yere eşlemesi, PDF düzeni (her marka sağ sayfada başlar, çift sayfa,
  marka açılış açılımı). → kullanıcı onayı.
- [x] **F6.2 Şema + panel + sayfalar** — content.config, ICERIK-SEMASI, Sveltia panel, marka sayfası, Ürün Grupları menüsü,
  seri kartı/detay (model tablosu, kod). Mevcut içerik yeni modele taşınır.
  - [x] F6.2a Ürün grupları ağacı (17 ana grup, YENI-YAPI §3); 46 kart taşındı; kaldırılan 9 kategori adresi yönlendirildi
    (astro.config redirects); ikonlar; KATALOG-YAPISI yeniden üretildi.
  - [x] F6.2b Şema + panel: `modeller` (kod, ad, ölçü, açıklama, görsel), `kart_tipi` seri, marka `sira` (K17 sırası) ve
    `one_cikan_gorsel`; ICERIK-SEMASI + config.yml.
  - [x] F6.2c Sayfalar: üst menü (Markalar varsayılan + Ürün Grupları), ana sayfa marka vitrini, marka sayfası (ürün grubuna göre
    bölümler), ürün grubu sayfası (marka marka), seri sayfasında model tablosu.
- [x] **F6.3 Katalog çıkarma aracı** — PDF'ten sayfa metni (fiyat sütunları atılarak) + gömülü görseller, marka bazında çalışma
  klasörüne (gitignore). Taslak kart listesi üretimi. → `npm run katalog:cikar`; taslak listeler F6.4'te marka marka bu çıktıdan.
- [x] **F6.3b Yeni ürün katalogları** (kullanıcı 2026-11-28: `kataloglar/ÜRÜN KATALOGLARI/`, 27 PDF; birebir aynı dosya YOK).
  katalog-cikar.py alt klasörü de okusun + KATALOGLAR desenleri; her PDF'i markasına bağla, OZET üret. Gruplar:
  (1) mevcut listelerin ESKİ sürümleri (ECA armatür/aksesuar/Aryak/Serel/teknik 2021, KAS 2021, Poelsan 2021, Samir Banyo) → içerik
  güncel listeden kalır, bunlardan yalnız ürün GÖRSELİ alınır (F6.5); (2) mevcut markaların ilk katalogları: Baumit, Marshall
  (2018), Mesa + Mesa Teknik, Onduline 1–3, Yurtbay, İzocam ürün kataloğu, İstanbul Fırça 2019, Akyüz (aky), ECA banyo dolabı,
  Fırat genel/P100/üst yapı/tünel → ilgili F6.4 alt görevine eklenir; (3) sitede olmayan markalar: Candan, Nesil Vana, Tellioğlu →
  kullanıcıya sorulur (satılıyor mu?). Sonunda F6.4 listesine yeni alt görevler (Baumit, Marshall, Onduline, Yurtbay, Akyüz…).
- [x] **F6.4 Marka marka içerik** (her marka bir alt görev; taslak → kullanıcı onayı → içe aktar → görseller): Elginkan (ECA,
  Serel, Aryak, Borel) · KAS · Fırat · Poelsan · Sumak · Orka · Samir · Sika · Filli + Dalmaçyalı · Fawori · İzocam · İzeltaş ·
  Dekor · İstanbul Fırça · Tesay Bu · Işık · katalogsuz mevcut markaların gözden geçirilmesi · Mesa (katalog gelince).
  Her alt görev: mevcut kartları markanın serilerine böl/dönüştür (`kart_tipi: seri`, `modeller` kod tablosu), az sayıda yakın
  seri ekle, çok markalı kartlardan o markanın payını ayır, katalog görselleri. Taslak `docs/taslaklar/<marka>.md` → onay → içe aktar.
  - [x] F6.4a ECA (armatür + teknik ürünler) — taslak onaylı (docs/taslaklar/eca.md)
    - [x] F6.4a1 Batarya Serileri grubu + 11 seri kartı (Tiera, Life, Luna, Nita, Dalia, Dream, Lia, Niobe, Spylos + Icon, Royal — kullanıcı 2026-11-19)
    - [x] F6.4a2 Diğer armatür kartları (mutfak, termostatik, fotoselli, küvet, el duşu, duş, ara musluk, musluk, sifon)
    - [x] F6.4a3 Teknik: 13 ECA kartı (flatorler kartı ECA'ya dönüştü). Ortak kartlardan eca çıkarma + ECA görsellerinin
      değişmesi F6.4d'ye kaldı (KAS katalog görselleriyle birlikte; yanlış marka görseli kalmasın)
  - [x] F6.4b Serel (seramik sağlık, gömme rezervuar, banyo aksesuarları) — tür bazında 11 kart
  - [x] F6.4c Aryak + Borel (yeni markalar) — Aryak 7 seri + 4 kart, Borel 1 kart
  - [x] F6.4d KAS — ayrıca ECA+KAS ortak kartlarından eca çıkar, gövdedeki ECA satırları ve eca.com.tr görselleri temizlenir
    (radyatör/termostatik, pex, rakor, prüjör, emniyet, yerden ısıtma ×2, su küresel, şiber, çekvalf, filtre, basınç düşürücü, ara kesme)
    - [x] F6.4d1 KAS tesisat (vana, valf, yerden ısıtma, flex, Kastak) + ECA/KAS ortak kartlarının temizliği
    - [x] F6.4d2 KAS armatür (batarya serileri, duş, musluk, yedek parça)
  - [x] F6.4e Fırat
  - [x] F6.4f Poelsan
  - [x] F6.4g Sumak
  - [x] F6.4h Orka
  - [x] F6.4i Samir
  - [x] F6.4j Sika
  - [x] F6.4k Filli Boya + Dalmaçyalı — taslak onaylı (docs/taslaklar/filli-boya.md; 15 kart, Expert/Fil-Fix/rulo YOK)
    - [x] F6.4k1 Boyalar: iç cephe, tavan, iç cephe astar & macun, Nucleus, Aqusto & Betakril, Filox, Woodmaxx, sentetik & metal, yol çizgi
    - [x] F6.4k2 Yapı kimyasalları (fayans yapıştırıcı & derz, su yalıtımı, hazır harç & katkı) + 3 Dalmaçyalı mantolama kartı
  - [x] F6.4s Baumit — taslak onaylı (docs/taslaklar/baumit.md; kullanıcı 2026-11-28: aile kartları, 13 ailenin hepsi)
    - [x] F6.4s1 13 aile kartı (katalogdaki ≈70 ürün tabloda: ambalaj + tanım/sınıf/tüketim; katalog görselleri)
    - [x] F6.4s2 Mağazadaki 18 Baumit kartı katalogdaki teknik değerlerle güncellenir, aile kartlarına bağlanır
  - [x] F6.4l Fawori
  - [x] F6.4m İzocam (+ ürün kataloğu, 60 s)
  - [x] F6.4n İzeltaş
  - [x] F6.4o Dekor + İstanbul Fırça (+ İstanbul Fırça kataloğu 2019)
  - [x] F6.4p Tesay Bu + Işık (profiller)
  - [x] F6.4t Marshall (2018 listesi, güncel siteyle karşılaştırıldı)
  - [x] F6.4u Onduline (3 broşür, taranmış; Ondulikit, Bituline, HR levha + aksesuarlar)
  - [x] F6.4v Yurtbay (katalog 2018, 122 s; güncel sitede olan 91 seri 5 karta tablo)
  - [x] F6.4w Akyüz (aky; 370 s ürün kataloğu) — kullanıcı 2026-11-30: yalnız "Mağazamızdakiler"deki ürünler tabloya
    - [x] F6.4w1 (6 karta tablo; vida/dübel/çivi/bant/tabanca/baret kartlarında katalog yeni bilgi vermedi → değişmedi) İş güvenliği (eldiven, ayakkabı/çizme, baret/gözlük, kemer/yelek), ölçüm aletleri, vida/dübel/çivi, bantlar, tabancalar, silikon/yapıştırıcı/sprey
    - [x] F6.4w2 (13 karta tablo; hortum, bahçe aletleri, el arabası, menteşe, halat, kelepçe/karabina, sapan, merdiven, makineler, boya yardımcıları: mağaza ürünü katalogla açıkça eşleşmedi → değişmedi) Fırça/rulo, mala, matkap uçları, kesici disk/zımpara, teller, bahçe, el aletleri, el arabası, paspayı/tie-rot, kilit/menteşe, halat/branda, makineler, merdivenler
  - [x] F6.4x Candan (YENİ marka; kullanıcı 2026-11-28: boru makası, kaynak makinesi paftaları, CM serisi PPRC boru kaynak makineleri)
  - [x] F6.4q (3/6 görsellendi; kalan 3 → mağaza fotoğrafı, DURUM) Katalogsuz mevcut markaların gözden geçirilmesi (görselsiz kalanlar: Visam iç takım, Visam ara kesme valfleri, Türkoğlu büyük çap vanalar, doğalgaz kelepçe/tüpgaz, Stina duş tekneleri, Sika ıslak hacim bantları — F6.4b/d1'de yanlış marka görselleri kaldırıldı)
  - [x] F6.4r Mesa (katalog geldi: ÜRÜN KATALOGLARI/MESA.pdf + MESA TEKNİK — F6.3b)
  - [x] F6.4z (kullanıcı 2026-12-03: üçü de EKLENMEZ — Nesil Vana satılmıyor; Tellioğlu marka olarak açılmaz, trapez kartları markasız kalır; banyo dolabı kataloğu = Serel 2021 banyo mobilyası, güncel ECA sitesinde yok) Sorulacak markalar: Nesil Vana, Tellioğlu (sac çatı ürünleri), ECA banyo dolabı kataloğu (taranmış)
- [x] **F6.5 Görsel yenileme**
  - [x] F6.5e (281 kartın ana görseli 10 sayfada kontrol; tek düzeltme: Sprey Boyalar Napron → Master kutusu, Akyüz kataloğundan) Görsel turu devamı: diğer markaların ana görselleri toplu kontrol (model/marka uyuşmazlığı)
  - [x] F6.5d (Gediz → mavi çizgili katalog görseli, SikaBond-181 → Sika TR ambalajı; MonoPlug (MonoTop-108 torbası) ve Tinerler (DYO) görselleri kaldırıldı; Fırat + Sika tüm kartlar gözden geçirildi) Görsel turu (kullanıcı 2026-11-30): yanlış model görselleri — Fırat Gediz (mavi çizgili olmalı, dublex görseli var), Sika hızlı yapıştırıcı (ürün o değil), DURUM'daki "başka model" listesi — geçici/zayıf/başka model görsellerini katalog görselleriyle değiştir (liste DURUM'da). Ek kaynak (F6.3b):
  eski sürüm kataloglar (eca/*-2021, aryak/armatur-2021, serel/seramik-saglik-2021, kas/fiyat-listesi-2021, poelsan/katalog-2021,
  samir/samir-banyo, firat/genel-urun-katalogu, p100-ek-parca, ust-yapi-2022) — içerik değil, yalnız görsel.
  2026-11-30 tarama: 95 görselin kaynağı markanın resmi sitesi değil (çoğu dağıtıcı = kabul). Alt görevler:
  - [x] F6.5a (3 kart doğru marka görseli: Mesa Arte, UKS Winroof, Master panç; 4 kartın yanlış marka görseli kaldırıldı; çok markalı kartlar zaten doğru) Yanlış marka görselleri: yer-suzgecleri-ve-dus-kanallari (Mesa kartı, Dömark görseli), uks-singil-shingle (Onduline),
    cukurova-bitumlu-membranlar (Onduline), diger-marka-bataryalar (Foma, KAS görseli), musluklar-diger-markalar (Hazal, KAS),
    kombi-ve-radyator-aksesuarlari (Fırat, KAS), sifonlar-ve-kadalar (Fırat, ECA), master-panc-delik-testereleri (Bosch),
    cekic-keser + olcum-aletleri (Master kartı, İzeltaş görseli — kart çok markalı, kontrol)
  - [x] F6.5b (7 kart resmi görsele geçti: Güral klozet/lavabo, Marshall tiner + Protect, BTM ×3; kalanların resmi kaynağında uygun görsel yok → satıcı görseli kaldı, DURUM) Satıcı/pazaryeri görselleri → resmi ya da katalog görseli: gural-klozetler, gural-lavabolar, gural-seramik-karolar,
    mesa-banyo-aksesuarlari, mesa-dus-setleri, marshall-akrikor, marshall-sentetik-tiner, btm ×3, mbt-seramik-astari,
    weber-dress, weber-yuzey-sertlestirici, tinerler (DYO), polietilen-su-depolari, drenaj-kanallari
  - [x] F6.5c (Serel klozet kapakları → katalogdaki Irmak Slim / Pelin Slim; diğerlerinin eski kataloglarında daha iyi görsel yok: Baumit ≤350 px, ECA/KAS yalnız kolaj, Fırat koruge başka ürün → mağaza fotoğrafı) K14 büyütülmüş ve "fotoğraf gerekli" listesi → eski kataloglardaki gömülü görseller (Fırat PPRC/PVC/Triplex, Baumit
    Basic/Flexo/Flex Uni, ECA çekvalf/flatör/basınç düşürücü, KAS Safir/eviye, Serel gömme/kapak, İzocam, Fırat sifon), Ondulikit kaynak_url
- [x] **F6.6 PDF katalog yeni düzen** — marka bölümleri, sağ sayfada başlama, sağlı-sollu açılım (F3.11 buna katıldı).
  Kullanıcı 2026-11-30: "şu anki format çok kötü, profesyonel, bize yakışır kaliteli bir katalog" → F6.4z askıda, önce bu.
  - [x] F6.6a (tam 284 · kısa ~204 · vitrin ~152 sayfa; K18: üç sürüm, küçük markalar bir arada) Yapı: kendi sayfalayıcımız (JS, A4 sabit sayfalar), marka bölümleri (sol sayfada açılım, çift sayfaya tamamlama →
    "Notlar" sayfası), sayfa çerçevesi (üst şerit marka + ürün grubu, kenar sekmesi, sayfa no), ürün blokları + bölünen kod
    tabloları, içindekiler sayfa numaraları, Genel Ürünler bölümü
  - [x] F6.6b (yeni kapak + arka kapak; bloklar sıkı: tam 272 · kısa 176 · vitrin 130 sayfa; sitede üç PDF bağlantısı) Cila: kapak, hakkımızda/mağazalar, arka kapak, görsel kalitesi ve PDF boyutu, ince ayar (boşluklar, uzun tablolar)
- [x] **F6.7 Marka belgeleri** (kullanıcı 2026-11-30, SIRADA BEKLİYOR — kullanıcı "başla" deyince): her markanın kalite belgeleri
  (TSE, ISO, CE, garanti belgeleri vb.) marka sayfasında, web sitesi linkinin yanında link gibi sıralanır; tıklayınca belge açılır.
  Belgeler markaların resmi sitelerinden bulunur (PDF/sayfa linki). Şema: markalar > `belgeler[]` {ad, url} + panel alanı.
  Kullanıcı 2026-11-30 "başlayalım". ~45 markanın sitesi var → üç parça:
  - [x] F6.7a (95 belge, süresi geçmişler dahil — K19: Fırat 21, ECA 24, Serel 17, Baumit 15, Sika 4, Marshall 3, İzocam 11; KAS/Filli/Fawori bulunamadı) Altyapı (şema, panel, marka sayfasında belge linkleri, ICERIK-SEMASI) + büyük markalar: Fırat, ECA, Serel, KAS,
    Filli, Baumit, Sika, Fawori, Marshall, İzocam
  - [x] F6.7b (87 belge, 10 marka; Aryak/Weber/Baymak/Selsil bulunamadı) Yapı/tesisat markaları: Aryak, Tesay, Candan, Onduline, Weber, MBT, BTM, UKS, Poelsan, Sumak, Baymak, Teknopomp,
    Türkoğlu, Selsil
  - [x] F6.7c (38 belge, 10 marka; Stina, Mesa, Dömark, İzeltaş, Bosch, KL Pro, Wonder, İstanbul Fırça bulunamadı) Banyo/hırdavat markaları: Orka, Samir, Stina, Güral, Yurtbay, Visam, Mesa, Domark, İzeltaş, Bosch, Knipex, KL Pro,
    Wonder, Kale Kilit, Yuma, Yapar, İstanbul Fırça, Beybi
  - [x] F6.7d (15 belge, 3 marka: İzeltaş 6 + sayfa, Bosch 4 + sayfa, Filli Boya 4 EPD; kalan 23 markada resmi belge yok — DURUM) (kullanıcı 2026-12-03: "belgesi olmayan markaları tekrar kontrol et") Belgesiz 26 marka yeniden aranır (Baymak, Selsil hariç);
    sitesi kayıtlı olmayanların resmi sitesi de aranır.
- [x] **F6.8 Grup kartlarına birleşik resim** (K20, kullanıcı 2026-12-03): 91 grup/marka_tur kartında kart listelerinde
  içindeki ürünlerin fotoğrafları tek resimde. Kart listesi ve oturum bölümü: `docs/KOLAJ-LISTESI.md` (oturum başına ~10 kart).
  - [x] F6.8a Birleşik resim görünümü: `kolaj` alanı (şema, panel, ICERIK-SEMASI), UrunGorseli 2/3/4'lü düzen; 4 deneme kartı
  - [x] F6.8b (7/10 kolaj; drenaj, rögar, bahçe teli yapılmadı — KOLAJ-LISTESI) · [x] F6.8c (3/8; diğer 5 kaynak yok) · [x] F6.8d (4/10) · [x] F6.8e (7/10) · [x] F6.8f (8/10) · [x] F6.8g (8/10) · [x] F6.8h (4/10) · [x] F6.8i (6/10) · [x] F6.8j (8/10) · [x] F6.8k (1/1) — toplam 58/91; kalan 33 kartın nedeni KOLAJ-LISTESI'nde ([-])
    — her biri KOLAJ-LISTESI'ndeki 10 kart: ürün türlerinden 3–4'ünün ayrı fotoğrafı bulunur (/gorsel adımları), `kolaj: true`

- [x] **F6.9 Logo ve eksik görseller** (kullanıcı 2026-12: "logoyu değiştir, eksik fotoları giderelim, önce markalar")
  - [x] F6.9a Yeni Selam logosu: site, koyu zeminli footer, PDF arka kapağı, paylaşım görseli
  - [x] F6.9b Marka logoları: 14 yeni (logosuz 21 → 7)
  - [x] F6.9c Görselsiz 9 yayında kart görsellendi (kalan: yalnız gizli Güral banyo aksesuarları)

---

## Faz 4 — Bilgilendirici ekstralar

- [ ] **F4.1 "Hangisini seçmeliyim?" sihirbazı** — önce seramik yapıştırıcılar (ne yapıştırılacak → nereye →
  karo ebadı → görselli öneri kartı). Kurallar veri dosyasında, panelden düzenlenebilir.
  ⏸ BEKLİYOR (2026-11-16, kullanıcı kararı): kurallar beyin takımından gelecek (format: ICERIK-SEMASI.md §9). Önce F4.2.
- [x] **F4.2 QR etiketleri** — her ürün ve kategori için yazdırılabilir QR sayfası (mağaza rafları için).
- [x] **F4.3 PDF katalog** — yazdırmaya uygun, görselli katalog sayfası (kapak, içindekiler, kategoriler, ürünler) +
  GitHub Actions'ta otomatik PDF üretimi; sitede "Kataloğu indir" linki.
- [ ] **F4.4 WhatsApp butonu** — numara gelince.
  ⏸ ATLANDI (2026-11-16, kullanıcı kararı: "şimdilik atlayalım"). Numara gelince yapılır (ayarlar → firma.whatsapp alanı hazır).
- [ ] **F4.5 Çözüm sayfaları** (K13) — `cozumler` koleksiyonu (başlık, kapak görseli, kısa açıklama,
  adımlar[]: {başlık, açıklama, ilgili_urunler[] ref}), panelden yönetilir. Ana sayfadaki alanı aç.
  İlk sayfa: Mantolama (içeriği beyin takımından gelir).

---

## Faz 5 — İleride (acelesi yok, kullanıcı isteyince)

- [ ] **F5.1 Alan adı** — ör. `katalog.selaminsaat.com.tr` alt alan adını bu siteye bağlama (DNS, HTTPS, `site` ayarı).
