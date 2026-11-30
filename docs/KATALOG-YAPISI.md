# Katalog Yapısı

Beyin takımının hazırladığı, kullanıcının onayladığı kart listesi (2026-11-14).
Bu dosya kategori ağacının ve kart adlarının kaynağıdır. Değişiklik yalnızca kullanıcı/beyin takımı onayıyla yapılır.

Kart tipleri (K11): `grup` = ürün ailesi tek kart · `marka_tur` = marka + tür, örneklemli · `urun` = tek ürün, teknik detaylı.
Toplam: 325 kart.

**Güncelleme 2026-11-16 (Paket 001 ile, beyin takımı kararı):** PE100 ek parçaları → Fırat; PEX kartı adı ve markaları;
ProContact Sıva & Şap → Mantolama; resmi yazımlar DuoContact, DuoFix, StarTherm, CreativTop. Toplam kart sayısı değişmedi (213).
Alt kategori slug'ları: `su-yalitimi-kimyasal`, `su-yalitimi-membran`, `mantolama-sistem`, `mantolama-boya`.


**Güncelleme 2026-11-17 (Paketler 002–007, beyin takımı kararları):** Kart listesi siteden yeniden üretildi
(`node scripts/katalog-yapisi.ts`). Ad, yer ve marka kararları her paketin NOTLAR.md > "Beyin takımı kararları" bölümünde.
Öne çıkanlar: ad sadeleştirmeleri (parantez içi açıklamalar), Momento Max ve Marshall Fit → İç Cephe, mantolama taşyünleri ve
boya mantolama kartları → Yapı Kimyasalları › Mantolama (Boya altında Mantolama ve Ekonomik Seri açılmadı), Keski & Murç ve
KBS Çiroz → El Aletleri (Tesisatçı Aletleri ikiye ayrıldı → 214 kart), "Kale" el aletleri → KL Pro, Onduline Şıngıl → UKS Şıngıl.































## 1. Tesisat Boruları & Ek Parçalar (23 kart)

### Altyapı & Drenaj
- Drenaj Boruları (Delikli / Tünel Tipi) — `seri` — Fırat
- Drenaj Kanalları & Izgaralar — `grup` — çeşitli
- Fırat Triplex Koruge Altyapı Boruları & Ek Parçaları — `seri` — Fırat
- Rögar Setleri — `grup` — çeşitli

### Metal Boru & Ek Parça
- Galvaniz Boru & Ek Parçaları — `grup` — çeşitli
- Patent Dirsek, Flanş & Pik Kolye — `grup` — çeşitli
- Sarı (Pirinç) Ek Parçalar — `grup` — çeşitli
- Siyah Boru & Ek Parçaları — `grup` — çeşitli

### PE İçme Suyu
- Fırat PE100 İçme Suyu Boruları (Kangal) — `seri` — Fırat
- PE100 Kaynaklı & Elektrofüzyon Ek Parçalar — `grup` — Fırat
- Poelsan Elektrofüzyon & Spigot Ek Parçaları — `seri` — Poelsan
- Poelsan Kaplin (Sıkıştırmalı) Ek Parçalar — `seri` — Poelsan
- Poelsan Priz Kolyeler — `seri` — Poelsan

### PEX & PE-RT
- PEX Bağlantılar & Vanalar — `seri` — Fırat

### PPRC Temiz Su
- Fırat PPRC Borular (PN20 / PN25) — `seri` — Fırat
- Fırat PPRC Ek Parçaları — `seri` — Fırat
- Fırat PPRC Kompozit (Cam Elyaf Takviyeli) Borular — `seri` — Fırat
- Fırat PPRC Vanalar — `seri` — Fırat

### PVC Atık Su
- Fırat Dublex PVC Atık Su Boruları — `seri` — Fırat
- Fırat Gediz PVC Atık Su Boruları — `seri` — Fırat
- Fırat PVC Atık Su Ek Parçaları — `seri` — Fırat
- Fırat Residence Sessiz Atık Su Sistemi — `seri` — Fırat

### Yağmur Oluğu
- Fırat PVC Yağmur Oluğu Sistemi — `seri` — Fırat

## 2. Vanalar (22 kart)

### Küresel Vanalar
- ECA Su Küresel Vanaları — `seri` — ECA
- Fırat Metal Küresel Vanalar — `seri` — Fırat
- KAS Su Küresel Vanaları — `seri` — KAS
- Türkoğlu Büyük Çap Küresel & Yangın Vanaları — `grup` — Türkoğlu

### Radyatör & Termostatik Vanalar
- ECA Radyatör Vanaları & Rakorları — `seri` — ECA
- ECA Termostatik Radyatör Vanaları — `seri` — ECA
- KAS Radyatör & Termostatik Vanalar — `seri` — KAS

### Sayaç & Ölçü
- Manometre & Termometre — `grup` — çeşitli
- Su Sayaçları & Kalorimetre — `grup` — KAS

### Şiber & Gaz Vanaları
- ECA Doğalgaz Küresel Vanaları — `seri` — ECA
- ECA Şiber, Stop & Kosva Vanaları — `seri` — ECA
- KAS Gaz Küresel Vanaları — `seri` — KAS
- KAS Şiber, Stop Vana & Filtreler — `seri` — KAS

### Tesisat Valfleri
- Ara Kesme Valfleri — `grup` — Visam
- ECA Çekvalfler — `seri` — ECA
- ECA Emniyet Valfleri — `seri` — ECA
- ECA Filtreler — `seri` — ECA
- ECA Flatörler — `seri` — ECA
- ECA Otomatik Hava Atıcılar — `seri` — ECA
- ECA Su Basınç Düşürücüleri — `seri` — ECA
- KAS Ankastre Ara Muslukları — `seri` — KAS
- KAS Çekvalf, Flatör & Basınç Düşürücü — `seri` — KAS

## 3. Bağlantı & Flex (5 kart)

### Flex Hortumlar
- Doğalgaz Boru Kelepçeleri & Tüpgaz Hortumu — `grup` — Baykara
- KAS Doğalgaz Flexleri — `seri` — KAS
- KAS Su & Fancoil Flexleri — `seri` — KAS

### Rakor, Conta & Sızdırmazlık
- Conta, Teflon & Sızdırmazlık — `grup` — çeşitli
- KAS Rakor, Nipel & Uzatmalar — `seri` — KAS

## 4. Isıtma (11 kart)

### Kombi Aksesuarları
- Kombi & Radyatör Aksesuarları — `seri` — Fırat

### Radyatör & Havlupan
- ECA Havlupanlar — `grup` — ECA
- ECA Panel Radyatörler — `grup` — ECA

### Yerden Isıtma
- Borel Yerden Isıtma Boruları — `seri` — Borel
- ECA Yerden Isıtma Kollektörleri — `seri` — ECA
- ECA Yerden Isıtma Kontrol & Aksesuarları — `seri` — ECA
- Fırat PE-RT Yerden Isıtma Boruları — `seri` — Fırat
- KAS Yerden Isıtma Kollektörleri — `seri` — KAS
- KAS Yerden Isıtma Kontrol & Aksesuarları — `seri` — KAS
- Yerden Isıtma Aksesuarları — `seri` — Fırat
- Yerden Isıtma Kollektörleri — `seri` — Fırat

## 5. Armatür (Batarya & Duş) (45 kart)

### Ankastre Sistemler
- ECA Termostatik Bataryalar — `seri` — ECA
- KAS Ankastre Duş Setleri — `seri` — KAS

### Banyo Bataryaları
- Diğer Marka Bataryalar — `marka_tur` — Foma
- ECA Küvet Bataryaları — `seri` — ECA

### Batarya Serileri
- Aryak Fast Serisi — `seri` — Aryak
- Aryak Fia Serisi — `seri` — Aryak
- Aryak Fine Serisi — `seri` — Aryak
- Aryak Liona Serisi — `seri` — Aryak
- Aryak Lite Serisi — `seri` — Aryak
- Aryak Lucia Serisi — `seri` — Aryak
- Aryak Melia Serisi — `seri` — Aryak
- ECA Dalia Serisi — `seri` — ECA
- ECA Dream Serisi — `seri` — ECA
- ECA Icon Serisi — `seri` — ECA
- ECA Lia Serisi — `seri` — ECA
- ECA Life Serisi — `seri` — ECA
- ECA Luna Serisi — `seri` — ECA
- ECA Niobe Serisi — `seri` — ECA
- ECA Nita Serisi — `seri` — ECA
- ECA Royal Serisi — `seri` — ECA
- ECA Spylos Serisi — `seri` — ECA
- ECA Tiera Serisi — `seri` — ECA
- KAS Antoryum Serisi — `seri` — KAS
- KAS Arnika Serisi — `seri` — KAS
- KAS Lilyum Serisi — `seri` — KAS
- KAS Raflesya Serisi — `seri` — KAS

### Duş Setleri & Tepe Duşları
- Aryak Duş Kolonları & Duş Başlıkları — `seri` — Aryak
- Aryak El Duşu Takımları — `seri` — Aryak
- Duş Setleri (diğer markalar) — `marka_tur` — çeşitli
- ECA Duş Kolonları, Tepe Duşları & Ankastre Duş Setleri — `seri` — ECA
- ECA El Duşu Takımları — `seri` — ECA
- KAS Duş Setleri & Tepe Duşları — `seri` — KAS
- Mesa Duş Setleri — `marka_tur` — Mesa

### Eviye (Mutfak) Bataryaları
- ECA Özel Mutfak Bataryaları — `seri` — ECA

### Lavabo Bataryaları
- ECA Fotoselli Bataryalar & Zaman Ayarlı Musluklar — `seri` — ECA

### Musluklar & Taharet
- Aryak Musluklar & Ara Kesme Valfleri — `seri` — Aryak
- ECA Ara Musluklar & Taharet Muslukları — `seri` — ECA
- ECA Musluklar & Klozet Bataryası — `seri` — ECA
- KAS Filtreli & Bahçe Muslukları — `seri` — KAS
- KAS Musluklar & Taharet Muslukları — `seri` — KAS
- Musluklar (diğer markalar) — `marka_tur` — Hazal

### Yedek Parça & Uzatma
- Aryak Sifonlar — `seri` — Aryak
- Batarya Yedek Parça & Bağlantıları — `grup` — çeşitli
- ECA Sifonlar & Uzatmalar — `seri` — ECA
- KAS Armatür Yedek Parçaları — `seri` — KAS

## 6. Seramik Sağlık Gereçleri (9 kart)

### Engelli & Çocuk Serisi
- Serel Bedensel Engelli & Çocuk Serisi — `seri` — Serel

### Klozet Kapakları
- Serel Klozet Kapakları — `seri` — Serel

### Klozetler
- Güral Klozetler — `marka_tur` — Güral
- Serel Asma Klozetler — `seri` — Serel
- Serel Duvara Sıfır (BTW) Klozetler & Rezervuarlar — `seri` — Serel

### Lavabolar
- Güral Lavabolar — `marka_tur` — Güral
- Serel Duvar Lavaboları, Ayaklar & Tezgah Altı Lavabolar — `seri` — Serel
- Serel Tezgah Üstü & Etajerli Lavabolar — `seri` — Serel

### Pisuvar & Hela Taşı
- Serel Pisuvar & Hela Taşları — `seri` — Serel

## 7. Gömme Rezervuar & İç Takımlar (4 kart)

### Gömme Rezervuar & Kumanda Panelleri
- Serel Gömme Rezervuarlar — `seri` — Serel
- Serel Kumanda Panelleri — `seri` — Serel

### Rezervuar İç Takımları
- Rezervuar İç Takımları & Klozet Kapakları — `grup` — Visam
- Serel Rezervuar İç Takımları — `seri` — Serel

## 8. Banyo Mobilyası & Duşakabin (14 kart)

### Banyo Dolapları
- Orka Amorf Banyo Dolapları — `seri` — Orka
- Orka Aynalar — `seri` — Orka
- Orka Boy & Çamaşır Makinesi Dolapları — `seri` — Orka
- Orka Karma Banyo Dolapları — `seri` — Orka
- Orka Only Banyo Dolapları — `seri` — Orka
- Orka Rate Banyo Dolapları — `seri` — Orka
- Orka Thermold Banyo Dolapları — `seri` — Orka
- Samir Elit Banyo Dolapları — `seri` — Samir
- Samir Gold Banyo Dolapları — `seri` — Samir
- Samir Klasik Seri, Boy Dolapları & Aynalar — `seri` — Samir

### Duş Tekneleri
- Samir Duş Tekneleri — `seri` — Samir
- Samir Küvetler — `seri` — Samir
- Stina Duş Tekneleri — `marka_tur` — Stina

### Duşakabinler
- Samir Duşakabinler — `seri` — Samir

## 9. Banyo Aksesuarları & Süzgeçler (7 kart)

### Banyo Aksesuarları
- Banyo Aksesuarları (diğer markalar) — `marka_tur` — çeşitli
- Dömark Banyo Aksesuarları — `marka_tur` — Dömark
- Mesa Banyo Aksesuarları — `marka_tur` — Mesa
- Serel Banyo Aksesuarları — `seri` — Serel

### Sifon & Kada
- Sifonlar & Kadalar — `grup` — Fırat · Visam

### Yer Süzgeçleri & Duş Kanalları
- Dömark Paslanmaz Süzgeçler — `marka_tur` — Dömark
- Yer Süzgeçleri & Duş Kanalları — `grup` — çeşitli

## 10. Pompa & Su Deposu (8 kart)

### Pompalar
- Hidroforlar — `grup` — Baymak · Teknopomp
- Sumak Drenaj & Kirli Su Dalgıç Pompaları — `seri` — Sumak
- Sumak Foseptik Dalgıç Pompaları — `seri` — Sumak
- Sumak Hidrofor Genleşme Tankları — `seri` — Sumak
- Sumak Hidroforlar — `seri` — Sumak
- Sumak Santrifüj Pompalar — `seri` — Sumak
- Sumak Temiz Su & Derin Kuyu Dalgıç Pompaları — `seri` — Sumak

### Su Depoları
- Polietilen Su Depoları — `grup` — çeşitli

## 11. Seramik, Karo & Profil (10 kart)

### Karolar
- Güral Seramik Karolar — `marka_tur` — Güral Seramik
- Yurtbay Seramik — Ahşap Görünümlü — `marka_tur` — Yurtbay Seramik
- Yurtbay Seramik — Duvar Fayansı & Dekorlar — `marka_tur` — Yurtbay Seramik
- Yurtbay Seramik — Mermer Görünümlü — `marka_tur` — Yurtbay Seramik
- Yurtbay Seramik — Metro, Mozaik & Küçük Format — `marka_tur` — Yurtbay Seramik
- Yurtbay Seramik — Taş & Beton Görünümlü — `marka_tur` — Yurtbay Seramik

### Seramik & Parke Profilleri
- Seramik & Parke Bitiş / Köşe Profilleri — `grup` — çeşitli
- Tesay Bu Fayans & Bordür Profilleri — `seri` — Tesay Bu
- Tesay Bu Merdiven, Geçiş & Süpürgelik Profilleri — `seri` — Tesay Bu

### Uygulama Malzemeleri
- Seramik Seviye (Tesviye) Sistemi — `grup` — çeşitli

## 12. Yapı Kimyasalları (60 kart)

### Beton Katkısı
- Sika Kalıp Yağları (Separol) — `seri` — Sika
- Sika Kür Malzemeleri (Antisol) — `seri` — Sika
- Sika Plastocrete N TR — `seri` — Sika
- Sika Su Geçirimsizlik ve Harç Katkıları — `seri` — Sika

### Dekoratif Kaplama
- Baumit Cephe Astarları — `seri` — Baumit
- Baumit Classico Dekoratif Kaplamalar — `urun` — Baumit
- Baumit CreativTop — `urun` — Baumit
- Baumit Dekoratif Son Kat Kaplamalar — `seri` — Baumit
- Baumit Uni Primer Dış Cephe Astarı — `urun` — Baumit

### Mantolama
- Baumit DuoContact Yapıştırma & Sıva Harcı — `urun` — Baumit
- Baumit DuoFix Yalıtım Yapıştırma Harcı — `urun` — Baumit
- Baumit Isı Yalıtım Levhaları — `seri` — Baumit
- Baumit Mantolama Aksesuarları (file, dübel, köşe profili) — `urun` — Baumit
- Baumit Mantolama File, Dübel & Profilleri — `seri` — Baumit
- Baumit Mantolama Yapıştırma & Sıva Harçları — `seri` — Baumit
- Baumit ProContact Sıva Harcı — `urun` — Baumit
- Baumit StarTherm Karbonlu EPS — `urun` — Baumit
- Dalmaçyalı Dübel, File & Profiller — `seri` — Filli Boya
- Dalmaçyalı Isı Yalıtım Levhaları (EPS & Taşyünü) — `seri` — Filli Boya
- Dalmaçyalı Yapıştırıcı, Sıva & Kaplamalar — `seri` — Filli Boya
- Fawori Optimix Mantolama Sistemi — `seri` — Fawori
- İzocam Dış Cephe & Mantolama Levhaları — `seri` — İzocam
- İzocam Terrawool Manto Taşyünü — `urun` — İzocam

### Mastik, Silikon, Köpük & Yapıştırıcı
- Sika AnchorFix Kimyasal Dübeller — `seri` — Sika
- Sika Boom Poliüretan Köpükler — `seri` — Sika
- Sika Mastik & Silikonlar (Sikaflex, Sikacryl, Sikasil) — `seri` — Sika
- Sikabond 181 Hızlı MDF Yapıştırıcı — `urun` — Sika
- Yapıştırıcılar (mermer, epoksi, süpürgelik) — `grup` — Selsil

### Seramik Yapıştırıcı & Derz
- Baumit Basic — `urun` — Baumit
- Baumit Bianco (beyaz) — `urun` — Baumit
- Baumit Flex Uni — `urun` — Baumit
- Baumit Flexo — `urun` — Baumit
- Baumit Karo Yapıştırıcıları & Derz — `seri` — Baumit
- Baumit Premium Fuga (standart & silikonlu) — `urun` — Baumit
- Filli Fayans Yapıştırıcı & Derz Dolguları — `seri` — Filli Boya
- SikaCeram Derz Dolguları (Flexfuga) — `seri` — Sika
- SikaCeram Seramik Yapıştırıcıları — `seri` — Sika

### Sıva & Şap
- Baumit All in Beton — `urun` — Baumit
- Baumit Brüt Beton Astarı — `urun` — Baumit
- Baumit Ionit Finish Saten Alçı — `urun` — Baumit
- Baumit Klima İç Mekân Serisi — `seri` — Baumit
- Baumit Nivello Uno Yayılan Şap — `urun` — Baumit
- Baumit Örgü, Tamir Harçları & Kuru Beton — `seri` — Baumit
- Baumit Sıvalar & Alçılar — `seri` — Baumit
- Baumit Şap & Zemin — `seri` — Baumit
- Filli Hazır Harç & Katkılar (Stako, Grout, Lateks) — `seri` — Filli Boya
- Weber Dress İnce Sıva — `urun` — Weber

### Su Yalıtımı
- Baumit Protect 2K (tam / yarı elastik) — `urun` — Baumit
- Baumit Su Yalıtım Ürünleri — `seri` — Baumit
- Filli Su Yalıtım Ürünleri (Sutut, Bitümfleks, Polycrete) — `seri` — Filli Boya
- Sika Bitüm Esaslı Su Yalıtımı (Igolflex, Igasol) — `seri` — Sika
- Sika Çimento Esaslı Su Yalıtımı (SikaTop Seal) — `seri` — Sika
- Sika Hızlı Priz Alan Harçlar (MonoPlug, 596 Seal) — `seri` — Sika
- Sika Islak Hacim Su Yalıtım Bantları (SealTape) — `seri` — Sika
- Sika Likit Çatı & Teras Su Yalıtımı — `seri` — Sika
- SikaSwell Şişen Su Tutucu Bantlar — `seri` — Sika

### Zemin & Astar
- Baumit Sıva & Zemin Astarları — `seri` — Baumit
- MBT Seramik Astarı 303 — `urun` — MBT
- Sikafloor Yüzey Sertleştiriciler — `seri` — Sika
- Weber Yüzey Sertleştirici — `urun` — Weber

## 13. Yalıtım & Çatı (18 kart)

### Çatı Kaplama & Aksesuar
- Çatı & Yalıtım Yardımcı Malzemeleri — `grup` — çeşitli
- Onduline HR Çatı Levhası — `urun` — Onduline
- Onduline Mahya & Montaj Aksesuarları — `seri` — Onduline
- Onduline Ondubant & İsobant Yalıtım Bantları — `urun` — Onduline
- Trapez Aksesuarları (mahya, karlık, vida, semer) — `grup` — çeşitli
- Trapez Saç — `grup` — çeşitli
- UKS Şıngıl (Shingle) — `urun` — UKS

### Isı & Ses Yalıtımı
- İzocam Camyünü Boru Kılıfları — `urun` — İzocam
- İzocam Camyünü Çatı Şilteleri — `seri` — İzocam
- İzocam Maxibord XPS Levhalar — `urun` — İzocam
- İzocam Taşyünü Ara Bölme & Bina Levhaları — `seri` — İzocam

### Membranlar
- BTM Bitümer BTR 200 Likit Membran — `urun` — BTM
- BTM Ekobit Membran — `urun` — BTM
- BTM Elasto Dry Roof — `urun` — BTM
- Çukurova Bitümlü Membranlar & Fondaline — `urun` — Çukurova · Onduline
- Onduline Bitüline Astar — `urun` — Onduline
- Onduline Bitümlü Membranlar — `seri` — Onduline
- Onduline Ondulikit Sürme Su Yalıtımı — `seri` — Onduline

## 14. Boya (30 kart)

### Ahşap & Metal
- Fawori Panel Kapı Boyası — `urun` — Fawori
- Fawori Sentetik Antipas — `urun` — Fawori
- Fawori Sentetik, Vernik & Yol Çizgi — `seri` — Fawori
- Filli Sentetik & Metal Boyaları — `seri` — Filli Boya
- Filli Woodmaxx Ahşap Boya & Vernikleri — `seri` — Filli Boya
- Marshall Enamel Yağlı Boya & Antipas — `seri` — Marshall

### Astar & Yardımcı
- Fawori Astar & Macunlar — `seri` — Fawori
- Filli Bepermo — `urun` — Filli Boya
- Filli İç Cephe Astar & Macunları — `seri` — Filli Boya
- Filli Kapatan — `urun` — Filli Boya
- Filli Panzer Astar — `urun` — Filli Boya
- Marshall Astarlar (Akrikor örtücü, geçiş, izolasyon) — `seri` — Marshall
- Marshall Sentetik Tiner — `urun` — Marshall

### Dış Cephe
- Baumit Cephe & Efekt Boyaları — `seri` — Baumit
- Fawori Dış Cephe Boyaları & Astarları — `seri` — Fawori
- Filli Aqusto & Betakril Dış Cephe — `seri` — Filli Boya
- Filli Nucleus Dış Cephe Serisi — `seri` — Filli Boya
- Marshall Akrikor & Protect Dış Cephe — `seri` — Marshall

### İç Cephe
- Fawori İç Cephe Boyaları — `seri` — Fawori
- Filli İç Cephe Boyaları — `seri` — Filli Boya
- Marshall Fit Serisi — `seri` — Marshall
- Marshall İç Cephe Boyaları — `seri` — Marshall

### Özel Boyalar
- Filli Filox Su İtici & Küf Önleyiciler — `seri` — Filli Boya
- Filli Yol Çizgi Boyaları — `seri` — Filli Boya

### Tavan
- Fawori Tavan Boyaları — `seri` — Fawori
- Filli Tavan Boyaları — `seri` — Filli Boya
- Marshall Tavan Boyası — `urun` — Marshall

### Tiner & Boya Yardımcıları
- Boya Yardımcıları (karıştırıcı, örtü, sökücü, toz oksit) — `grup` — çeşitli
- Sprey Boyalar — `grup` — Master
- Tinerler — `grup` — Genç

## 15. Fırça, Rulo & Boya-Sıva Aletleri (6 kart)

### Fırça & Rulo
- Fırça & Rulolar — `grup` — Dekor · Master
- İstanbul Fırça Boya Fırçaları — `seri` — İstanbul Fırça

### Mala, Ispatula & Uygulama Aletleri
- Dekor Ispatula & Macun Küreği — `seri` — Dekor
- Dekor Malalar & Fayans Tarakları — `seri` — Dekor
- Mala, Ispatula & Sıva Aletleri — `grup` — Dekor · Master
- Silikon & Köpük Tabancaları — `grup` — Master

## 16. El Aletleri & Makineler (23 kart)

### El Aletleri
- Anahtarlar, Kaynak & Diğer El Aletleri — `grup` — çeşitli
- Çekiç, Keser, Balyoz & Kazma — `grup` — Master · Yakar · İzeltaş
- Dekor Şerit Metre & Su Terazisi — `seri` — Dekor
- İzeltaş Çekiç, Keser & Keskiler — `seri` — İzeltaş
- İzeltaş Kontrol Kalemleri — `seri` — İzeltaş
- İzeltaş Kurbağacık Anahtarlar — `seri` — İzeltaş
- İzeltaş Pense, Yan Keski, Kargaburun & Kerpeten — `seri` — İzeltaş
- Kalkanlı Keski & Murç — `grup` — çeşitli
- KBS Çiroz & Çiroz Anahtarları — `grup` — KBS · Master
- Merdivenler — `grup` — Master · Saraylı
- Ölçüm Aletleri (metre, su terazisi, şakul, gönye, çırpı) — `grup` — Master · İzeltaş · Dekor
- Pense, Kerpeten, Tornavida & Kesici El Aletleri — `grup` — İzeltaş · Knipex · Yakar · Master

### Makineler
- Elektrikli & Akülü El Aletleri — `grup` — KL Pro · Wonder
- Elektrikli Vinçler & Kaldırma Sapanları — `grup` — KL Pro · Master
- Seramik & Mermer Kesme Makineleri — `grup` — Master

### Tesisatçı Aletleri
- Candan Plastik Boru Makasları — `seri` — Candan
- Candan PPRC Boru Kaynak Makineleri — `seri` — Candan
- Candan PPRC Kaynak Paftaları — `seri` — Candan
- Tesisatçı Aletleri (boru anahtarı, boru makası, boru çıkarıcı) — `grup` — çeşitli

### Uçlar & Sarf
- Kesici Diskler, Elmas Testereler & El Testereleri — `grup` — Master · Bosch
- Master Panç Delik Testereleri — `grup` — Master
- Matkap Uçları (SDS, HSS, ağaç, cam-seramik) — `grup` — Master · Bosch
- Zımparalar & Flap Diskler — `grup` — Master

## 17. Hırdavat & Nalburiye (30 kart)

### Bağlantı Elemanları
- Civata, Somun, Pul & Klemens — `grup` — çeşitli
- Çiviler — `grup` — çeşitli
- Dübeller — `grup` — çeşitli
- Vidalar — `grup` — çeşitli

### Bahçe
- Bahçe Aletleri (makas, tırmık, kürek) — `grup` — Master · Yapar
- Bahçe Telleri — `grup` — Samtel
- El Arabası & Tekerlekler — `grup` — Yapar · Master
- Fırat Hortumlar — `seri` — Fırat
- Hortumlar & Hortum Bağlantıları — `grup` — çeşitli

### Bant & Yapıştırıcı
- Bantlar (maskeleme, ikaz, çift taraflı, alüminyum) — `grup` — Master
- Silikon, Yapıştırıcı, Sprey Yağlayıcı & Pas Sökücü — `grup` — Master

### Diğer Nalburiye
- Diğer Nalburiye (branda, naylon, çuval, vantuz, temizlik) — `grup` — çeşitli
- İstanbul Fırça Temizlik Ürünleri — `seri` — İstanbul Fırça

### İş Güvenliği
- Baret, Gözlük & Kaynak Maskesi — `grup` — çeşitli
- Dekor İş Ayakkabıları — `seri` — Dekor
- Emniyet Kemeri, İkaz Yeleği, Yağmurluk & Güvenlik Filesi — `grup` — çeşitli
- İş Ayakkabısı & Çizmeler — `grup` — Gezer · Master
- İş Eldivenleri — `grup` — AKY · Beybi

### Kaba İnşaat
- Kalıp Yağı, Derz Dolgu & Diğer — `grup` — Master
- Paspayları — `grup` — çeşitli
- Sıva, Alçı & Köşe Profilleri — `grup` — Master
- Tesay Bu Alçı & Sıva Köşe Profilleri — `seri` — Tesay Bu
- Tie-Rot, Rot Mili & Aksesuarları — `grup` — çeşitli

### Kaldırma & Bağlama
- Halat, Makara & İskele Kelepçesi — `grup` — çeşitli
- Kelepçe, Zincir Kilidi & Karabina — `grup` — çeşitli
- Teller (kümes, rabız, bağlama, elek) — `grup` — çeşitli

### Kapı & Pencere
- Asma Kilitler — `grup` — Kale Kilit · Yuma · Master
- Fırat Perde Rayları — `grup` — Fırat
- Menteşe, Kapı Yayı & Panjur — `grup` — çeşitli

### Yangın
- Yangın Tüpü, Dolabı & Sprinkler — `grup` — çeşitli
