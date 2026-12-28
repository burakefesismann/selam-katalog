# Durum

> Her oturumun başında oku, sonunda güncelle. Kısa tut.

## Şu an
- Aktif görev: yok (F6.9 bitti: yeni logo, marka logoları, eksik fotoğraflar) — sıradakiler kullanıcı kararı bekliyor
- Site: https://burakefesismann.github.io/selam-katalog/
- Faz: 3 — Gerçek içerik ve görseller

## Yarım kalan
- **`/gorsel eksikler` — paketler 002–007 görselleri** (2026-11-17 başladı). Görselli: 213/213 yayında (Güral banyo aksesuarları kullanıcı kararıyla gizli). Paket 001 kartları da artık Claude'da (kullanıcı 2026-11-18).
  - Yapılan (oturum 1): 10 ECA/Serel kartı (lavabo/eviye bataryası, havlupan, panel radyatör, termostatik vana, küresel vana,
    ara musluk, Serel klozet/pisuvar/lavabo).
  - Yapılan (oturum 2): banyo aksesuarı, Y filtre, pürjör, rakor, tepe duşu, ara kesme (krom), Tiera ankastre, Life banyo
    bataryası, çekvalf (2 görsel, küçük → K14 büyütüldü), basınç düşürücü (ECA'da büyük görsel yok → KAS resmi görseli).
  - Yapılan (oturum 3): emniyet ventili, gaz vanası, şiber vana, su flexi, KAS banyo/lavabo bataryası, KAS duş seti (440 px →
    K14), Serel engelli seti, Serel gömme rezervuar (2: rezervuar K14 + krom panel).
  - Yapılan (oturum 4): doğalgaz flex seti, KAS taharet musluğu, Filli 9 kart (Aqusto Silan, Bepermo, Betakril Tavan, Kapatan,
    Momento Max, Nucleus, Panzer Astar, Sutut, Yol Çizgi).
  - Yapılan (oturum 5): Fawori 5 (Dönüşüm Astarı, Tavan Extra, Panel Kapı, Sentetik Antipas, Silikonlu Mat), Marshall 5
    (Geçiş Astarı, Enamel Antipas, Fit Silikonlu, Silikonlu Mat, Tavan Boyası).
  - Yapılan (oturum 6): İzocam 4 (boru kılıfı, çatı şiltesi, manto taşyünü, ara bölme; her biri ürün + uygulama, 690 px → K14),
    Onduline bitümlü membran (Bituline Prima, 620 px → K14), Fawori Optimix (karbonlu EPS, 800 px).
  - Yapılan (oturum 7): Yurtbay 5 (resmi mekân fotoğrafları, 1920 px), İzeltaş 3 (keser, opak pense, 5 m metre).
  - Yapılan (oturum 10): Akyüzler Nalburiye (Trabzon toptancı = K15 "dağıtıcı" sınıfı, pazaryeri değil) sitesinden 8 kart:
    çiviler, el arabası (Yaparlar YPR 1.20), bahçe aletleri, iş ayakkabısı/çizme, baret, emniyet kemeri/ikaz yeleği, merdiven,
    mala. Çoğu 600 px → K14 büyütüldü. Merdiven (Master) görselinde kırmızı açıklama yazısı vardı → alüminyum A tipi kullanıldı.
    Eldiven: sitede mağazadaki model/renk yok → yine atlandı.
  - **Akyüzler yöntemi:** https://www.akyuzlernalburiye.com.tr — ürünler kategori (POST katid) → marka → alt kategori
    (&urun=1) → ürün (&tur_id=). Sayfalar windows-1254. Tüm dizin (961 ürün: kategori, marka, alt kategori, ad, görsel, sayfa)
    `.gorsel-orijinal/akyuzler.tsv` içinde (gitignore'da; yeniden üretmek için `.gorsel-orijinal/akyuzler-tara.mjs <çıktı.tsv>`).
    Eşleştirme: `node .gorsel-orijinal/eslestir.mjs <tsv> <hedef.json>` (hedef: {slug: "regex"}, Türkçe harfler sadeleştirilmiş).
    Bağlama: `node .gorsel-orijinal/bagla.mjs <liste.json>`. kaynak_url'den `&marka=` kısmı çıkarılır (Türkçe harf bozuluyor).
  - Yapılan (oturum 11, Akyüzler): paspayları, tie-rot, silikon tabancaları, bantlar, teller (rabız + elek), su zımparası,
    branda/streç, zincir kilidi/karabina. Kalıp yağı görseli "Mould" marka (kart Master) → kullanılmadı.
  - Yapılan (oturum 12, Akyüzler — Master ürünleri): KBS çiroz (Master kollu çiroz anahtarı; soluk yazı kalıntısı açık
    pikseller beyaza çekilerek temizlendi), sprey/yapıştırıcı/silikon (3), vidalar, trapez vidası, seramik kesme (Class+Titan),
    sapan/spanzet, etriye kolu + elektrod, klemens. Master'ın resmi sitesi yok (master.com.tr = Master Kauçuk, başka firma).
  - Yapılan (oturum 13): Pakkens MG 063 manometre (görsel ürün PDF'inden çıkarıldı: pakkens.com/en/product-export/<kod>
    → PDF; 430×594 görsel + ayrı alfa maskesi birleştirildi, K14), KAS pirinç redüksiyon (sarı pirinç ek parçalar).
  - Yapılan (oturum 14): Trakya Döküm (trakyadokum.com.tr/endustriler/boru-ek-parcalari.php, 960 px, galvaniz + siyah dirsek/te/nipel
    — galvaniz ve siyah boru kartları 3'er görsel), gevşetilmiş kuralla Akyüzler'den eldiven (Beybi), sprey boya (Napron),
    kalıp yağı (Mould), hortum seti + hortum eki, kapı tel yayı; drenaj kanalı (bosta.com), PE su deposu (idefix).
    Engelli: Koçtaş/Trendyol/n11/Hepsiburada (403/000), knauf.com (403). nalburtek.com görselleri filigranlı (Watermark=true) → alınmaz.
  - Yapılan (oturum 15, gevşek kural): kesici diskler + matkap uçları + boya karıştırıcı (Akyüzler/Master), flatör (KAS),
    İzocam XPS (Foamboard görseli, Maxibord kartı) ve Terrawool (İzocam manto taşyünü görseli), KAS eviye (Reyhan kuğu),
    rezervuar iç takım (Serel Kibele), Serel klozet kapağı (Leona Slim). Bunlar "Kullanıcıdan beklenenler"deki eski
    eksik listesinden düşüldü (ayrıca Beybi eldiven, Fırat dışındakiler).
  - Yapılan (oturum 16): Sika Boom (global Boom broşür PDF'inden kutu görseli 119×528 + alfa maskesi, K14), SikaSwell
    (tur.sika.com pim2 görseli 210 px, K14), rögar (mesateknik.com MTR 40 katalog kartı: ürün kırpıldı, köşelerdeki yazı/logo
    beyazla kapatıldı; panel.mesateknik.com sadece http ile iniyor). Sika ülke sitelerinde ürün sayfalarında genelde
    ambalaj fotoğrafı YOK (AnchorFix'te yine çizim). Mesa süzgeç görselleri pembe zemin + yazılı banner → kullanılmadı.
  - Yapılan (oturum 17): Akyüzler'den boya rulosu (2), kalkanlı murç/keski, teflon bant, fileli köşe profili + sıva filesi;
    kalıp yağı görseli "Mould" yerine Master plywood kalıp ayırıcı ile değiştirildi (--uzerine-yaz). Dübel: Commons
    "S-Plug 8mm" (kamu malı, atıf gerekmez). Commons'ta halat (iskele sahnesi) ve panç (paslı, kullanılmış) beğenilmedi.
  - Yapılan (oturum 18, gevşek kural — "diğer markalar" kartlarına ECA/KAS benzer ürün görselleri): sifon (ECA), batarya
    uzatma (ECA), banyo aksesuarı diğer (ECA Rita), musluk diğer (KAS Derya), duş seti diğer (KAS Raflesya), batarya diğer
    (KAS Lilyum), boru anahtarı (İzeltaş). Alt metinlerde marka adı yazılmadı (kart başka marka). KAS TR ?s= araması çalışmıyor →
    kategori sayfalarından ürün linki al.
  - Yapılan (oturum 19): seviye sistemi (kalekim.com Level Master pense + takoz, 2000 px; markalı torba görseli
    kullanılmadı), köşe/bitiş profili (Profilpas = Mapei, mapei.com/profilpas Cerfix Protrim, 1080 px), iskele kelepçesi
    (Akyüzler "Master İskele Kelepçesi", K14), Onduline mahya (in.onduline.com ridge, kırmızı + yeşil), Onduband bant
    (ph.onduline.com), Bituline astar (ph.onduline.com — Türkçe etiketli 17 kg teneke). **Onduline yöntemi:** başka ülke
    siteleri (ph., in., uk.) → /sites/onduline_xx/files/styles/1199x840/public/... (TR sitesinde olmayan ürünler orada).
    Commons bu oturumda "Too many requests" verdi (CC0 panç: One_and_one_quarter_inch_hole_saw_bit.jpg — sonra indir).
    Marshall Akrikor: sitede 160 px packshot, broşür PDF'inde ambalaj görseli yok. Sika TR sayfalarında yine packshot yok.
  - Yapılan (oturum 20): Master panç (bosch-professional.com bi-metal set — testerelerde BOSCH yazıyor, geçici),
    Çukurova membran/Fondaline (uk.onduline.com Fondaline broşür PDF'inden rulo fotoğrafı 1404 px), UKS şıngıl (ph.onduline.com
    Bardoline: kırmızı + yeşil şerit + gri çatı uygulaması; markasız). Commons hâlâ "Too many requests" (upload.wikimedia dahil).
    Sonuçsuz: Fondaline'ın web sayfalarında ürün fotoğrafı yok; Onduline TR temel sayfasındaki ruloların hepsi Bituline markalı;
    Ondulikit başka ülkede yok; ECA'da yerden ısıtma aksesuarı ve yer süzgeci yok; Dömark'ın sitesi bulunamadı; MBCC (mbcc.sika.com) boş sayfa.
  - Yapılan (oturum 21, kullanıcı "internette bulunur, gayret"): Sika 6 kart — **Sika yöntemi:** irl.sika.com / gbr.sika.com
    KATEGORİ sayfalarında dynamicmedia.sika.com ambalaj fotoğrafları var (ürün sayfasının kendisinde çoğu zaman yok). Tarama:
    scratchpad sikadm.sh + kategori listesi (695 görsel adı). Sika-1 (5 L bidon), AnchorFix-1 (kart S1), Antisol-3E (kart E 200),
    Sikaflex-11FC (mastik/silikon kartı), Sikafloor-2 SynTop (kart Sikafloor-3 — geçici), Separol (global broşür PDF'inden
    püskürtme fotoğrafı; bidon görselinin etiketi büyütmede bozuldu → kullanılmadı). Yangın tüpü + dolap: dalgicyangin.com.tr
    (resmi, 2080 px; .com değil .com.tr). Trapez saç: kjg.sk (Slovak üretici) + genclertel.com.tr. Tinerler (Genç): DYO resmi
    sentetik tiner (K14). Sonuçsuz: BTM (btm.co hâlâ kapalı), Güral (satıcılar Trendyol/Koçtaş — engelli), Marshall tiner (sadece
    Özbekistan şişe ambalajı), idefix yangın tüpleri (çoğu yazı bindirmeli). Sika'da kalan: Plastocrete, MonoPlug/596, SikaBond-181.
  - Yapılan (oturum 22): Sika son 3 — Plastocrete N (tha.sika.com resmi), MonoPlug kartı ← Sika MonoTop-108 Water Plug
    (irl.sika.com, 5 kg tıkaç harcı), SikaBond-181 kartı ← Everbuild (Sika markası) Mitre Fast siyanoakrilat+aktivatör seti
    (irl.sika.com, 2 görsel). Weber: tüm weber siteleri + PDF'ler bot doğrulamalı (403) → satıcı siteleri: weber.dress ince sıva
    (umityapimarket.com, 768 px; büyütmede küçük yazılar bozuldu → büyütülmedi, "küçük"), weber.floor YS 4 (birlikcati.com.tr)
    + YS 6 (itcyapi.com). Güral: sozerisi.com (Eskişehir bayi; /upload/urunler/urun-<ad>.jpg) Uno siyah + Jade altın şerit +
    Jade kırmızı klozet, siyah-altın oval lavabo; Güral Seramik Misha (itcyapi.com karo + dushome.com.tr uygulama).
    Seycan görselinde satıcı adı var → alınmadı. Yardımcı: scratchpad ogal.sh (sayfalardan og:image toplu indirir).
    Kalan Güral: banyo aksesuarları (Quare) — satıcıda bulunamadı.
  - Yapılan (oturum 23): Dömark resmi sitesi **edomark.com** (OpenCart; görsel /image/cache/catalog/products_2023/<kod>-750x750.webp,
    K14): paslanmaz süzgeç (DMT 610 + 209 SUÇ), genel "yer süzgeçleri" kartı (DMT 167M membranlı + DMT 600), banyo aksesuarı
    (Deniz serisi sitede yok → aynı türden kare seri onn_209/215/212). Mesa: Dicle altın set (banyomega.com), Karlim Point krom
    duş seti (tesisatmarketi.net). Filli Dalmaçyalı dübel (kartın dübel PDF'inden, plastik çivili model, K14). Su sayacı +
    ultrasonik kalorimetre: ista.com/turkey-2026 (resmi sayaç üreticisi). Sonuçsuz: Samir duşakabin (Relax başka marka),
    patent dirsek (tesisatmarketi görselleri yapay zekâ üretimi "chatgpt-image" → alınmadı), MasterTile P 303 (satıcı og:image'ları logo).
  - Yapılan (oturum 24, Paket 001'in 11 kartı — kullanıcı "onlara da sen bak"): Fırat 6 (firat.com Türkçe sayfaları,
    710×320 → K14): PE kangal (PE boru + şantiye kaynağı), PE EF ek parçalar, PPRC vanalar kartı ← pirinç küresel vana + radyatör vanası,
    Gediz ← Fırat PVC dublex atık su borusu (Gediz ayrı sayfa yok), PEX ← klips + dirsek yönlendirici, kollektörler (beyaz zemin + montaj).
    Baumit 5: **baumit.com.tr ürün sayfaları artık 404** (/products/... kapandı); diğer ülke siteleri çalışıyor →
    og:image = /files/<ülke>/product_images/imNNNN.png (400 px, K14): IonitFinish (baumit.cz), Protect 2K Elastic + Protect 2K
    (baumit.hr, baumit.it — Baumacol adıyla), PremiumFuge (baumit.hu), StarTex (baumit.pl) + KantenSchutz fileli köşe profili
    (baumit.at). All in Beton: baumit.com.tr/files/tr/image-web/all-in-beton.png (1080, 30 kg torba).
  - Yapılan (oturum 25): yerden ısıtma aksesuarları (Fırat klipsli lama + katman çizimi, K14), Marshall Akrikor (boyabayi.com),
    Marshall sentetik tiner (fiyatdeposu.com — /image/catalog/URUNGRUPLARI/<ad>.png orijinal; alttaki çizgi kırpıldı), BTM BTR 200
    (globalyapimarket.com), BTM Ekobit (argesanas.com.tr dağıtıcı — EC 3000 ruloları), patent dirsek (orfa.com.tr Sch40 siyah 90°),
    kombi/radyatör aksesuarları (KAS PPRC kombi bağlantı seti, kas.com.tr resmi). btm.co hâlâ kapalı. Sonuçsuz: Samir duşakabin
    (samirbanyo.com.tr bundle'ında duşakabin yok), bahçe teli (Tellioğlu görseli Watermark=true → alınmadı), Güral Quare.
    Kalan 7: bahçe teli, BTM Elasto DryRoof, çatı-yalıtım yardımcıları, Güral aksesuar, MBT P 303, Ondulikit, Samir duşakabin.
  - Yapılan (oturum 26): MBT MasterTile P 303 (islekyapi.com, 450 px K14), BTM Elasto DryRoof ← BTM Seal Dry Roof (eski adı;
    suyalitimcozumleri.com, K14 — ilk büyütme yarım kaldı, tek başına yeniden yapıldı), bahçe teli (omurtelorgu.com.tr üretici, K14;
    Pometal görselleri yazı bindirmeli), çatı-yalıtım (kozas.com.tr geotekstil keçe + Onduline Bituline rulo), Samir duşakabin ←
    stina.com.tr (duşakabin üreticisi) kare sürgülü + oval köşe (aynı tür). **Kalan 2: Güral Quare aksesuar, Onduline Ondulikit** —
    internette uygun görsel yok → mağaza fotoğrafı.
  - 2026-11-18 (kullanıcı): "güralı iptal et" → gural-banyo-aksesuarlari `yayinda: false` (silinmedi, gizlendi). Ondulikit OLB2K
    fotoğrafını kullanıcı verdi (ana klasöre ondulikit-olb2k.jpg → .gorsel-orijinal/'e taşındı; kaynak_url yok, kullanıcı fotoğrafı).
  - Sıradaki adaylar (gevşek kural): Sika (başka ülke sika.com sayfaları), Onduline (başka ülke siteleri), Bosch, Weber (başka
    ülke weber siteleri), rögar, dübel, fırça/rulo (Rulomas/Akyüzler), halat, yer süzgeci/duş kanalı (mesateknik.com), seviye
    sistemi, köşe profilleri, trapez saç, yangın tüpü, Mesa/Dömark/Samir duşakabin, Güral (tarayıcıdan kaydetme gerekli).
  - **DURUM (oturum 13 sonu):** İnternetten bulunabilecekler büyük ölçüde tükendi. Kalan 91 kart: Paket 001'in 11'i (kullanıcıda),
    siteleri engelli/görselsiz markalar (Sika 10, Onduline 5, Güral 3+1, BTM 3, Weber 2, Bosch 2, Fırat 3, ECA/KAS birkaç,
    Mesa 2, Dömark 2, Samir duşakabin, UKS, Genç tiner, Hazal, Foma...) ve markasız tesisat/nalbur kalemleri (galvaniz, siyah boru,
    patent dirsek/flanş, rögar, PE depo, drenaj kanalı, yer süzgeci, conta/teflon, batarya yedek, dübel, hortum, fırça/rulo,
    sprey boya, halat, menteşe, kalıp yağı, keski, seviye sistemi, profil, trapez saç, yangın tüpü...). Commons'ta bunlara
    uygun temiz CC0/PD ürün fotoğrafı yok. Öneri: kalanlar mağazada toplu çekilsin (liste: `npm run gorsel:rapor`).
  - Dikkat: akyuzler.tsv'de ürün ADLARI çift kodlanmış (Ã‡ gibi) → Türkçe büyük harfli kelimeler (ÇİROZ) regex'le bulunmaz;
    ASCII parçayla ara (ör. "IROZ") ya da dosya adıyla çalış.
    Akyüzler'de kalan uygun adaylar az: KBS çiroz kartı için Master kollu çiroz anahtarı (07_04_2017_10_08_1491548918.jpg),
    anahtarlar/kaynak kartı için Master kaynak pensesi. Uygun karşılığı YOK: bahçe hortumu, Master sprey boya, Dekor fırça/rulo,
    iskota halat/iskele kelepçesi, Master kalıp yağı, kümes teli (Fermo), menteşe/kapı hidroliği.
  - **K15 (2026-11-17): kaynaklar genişletildi** — dağıtıcı/resmi sosyal medya, ücretsiz lisanslı (Commons/Pexels/Unsplash),
    son çare pazaryerleri. Pazaryerinden / başka satıcıdan alınan "geçici görseller": polietilen-su-depolari (idefix), drenaj-kanallari-ve-izgaralar (bosta.com), master-panc-delik-testereleri (Bosch seti — Master görseli bulununca değiştir); başka model/marka (tür aynı): sika-antisol (Antisol-3E), sikabond-181 (Everbuild Mitre Fast), sika-plastocrete (Tayland ambalajı). Satıcı sitelerinden: weber-dress-ince-siva (umityapimarket), weber-yuzey-sertlestirici (birlikcati, itcyapi), gural-klozetler + gural-lavabolar (sozerisi), gural-seramik-karolar (itcyapi, dushome), mesa-banyo-aksesuarlari (banyomega), mesa-dus-setleri (tesisatmarketi), marshall-akrikor (boyabayi), marshall-sentetik-tiner (fiyatdeposu), btm-bitumer (globalyapimarket), btm-ekobit (argesanas), patent-dirsek (orfa); mbt-seramik-astari (islekyapi), btm-elasto-dry-roof (suyalitimcozumleri, eski Dry Roof ambalajı), cati-ve-yalitim (kozas); domark-banyo-aksesuarlari (Deniz yerine başka Dömark serisi). F6.9 ile eklenenler: sifonlar-ve-kadalar (4, al.com.tr), kombi-ve-radyator-aksesuarlari 2. görsel pürjör (al.com.tr), musluklar-diger-markalar (al.com.tr, yalnız taharet çubuğu), dus-tekneleri (yapimanya, Stina Avino), sika-monoplug (masterhaus.bg).
  - **Kullanıcı (2026-11-17, oturum 14): "resmi sitelerde takılı kalma"** — marka/renk birebir tutmasa da ürün türü doğruysa kullan (KARARLAR K15 eki).
  - Yapılan (oturum 9): Poelsan kaplin (poelsan.com), Sumak dalgıç (2, sumakpompa.com), Selsil yapıştırıcılar (2, selsil.com),
    KL Eco KE75115 + Hitachi G12SR4 (kalemakina.com), Samir Zümrüt 45 dolap ve oval duş teknesi (samirbanyo.com.tr).
  - Oturum 9 bulguları: küçük markaların resmi siteleri: poelsan.com, sumakpompa.com, selsil.com (/<ürün>/ → og:image),
    kalemakina.com (KL Pro/KL Eco/Hitachi; static.ticimax.cloud/…/UrunResimleri/buyuk/…), samirbanyo.com.tr (React; görseller
    /assets/index-*.js içinde: `main-medium-<seri>`, teknik-<seri> ardından gelen product1..n), stina.com.tr (duşakabin; Avino/Luna yok),
    mesateknik.com (Mesa: süzgeç/duş kanalı; Dicle/Point aksesuar sayfası yok). YANLIŞ alan adları: kbs.com.tr (mobilya),
    hazal.com.tr (restoran), sarayli.com.tr (holding), gezer.com.tr (endüstri), dekor.com.tr (yapım aşamasında).
    Koçtaş 403 (bot koruması) → pazaryeri olarak kullanılamıyor; n11/Trendyol denenmedi. Commons görselleri çoğu CC BY-SA
    (atıf ister) ve sahne fotoğrafı → katalogda zayıf; kullanılmadı.
  - Yapılan (oturum 8): Baymak JET hidrofor, Kale pirinç asma kilit, Orka Moonlight (2). Fırat yerden ısıtma montaj
    fotoğrafları 223 px + numara bindirmeli → kullanılmadı. Beybi: sitede Zebra yalnız kırmızı-siyah (mağazadaki mavi-siyah) → kullanılmadı.
    Fırat kombi seti / sifon: sitede ürün sayfası yok (sadece katalog PDF).
  - **DURUM (2026-11-17):** Kaynaklı kartlar büyük ölçüde bitti. Kalan 53 kaynaklı kartın hepsi zor: Paket 001'in 11 kartı (kullanıcıda),
    Sika 10, Onduline 5, Güral 3, BTM 3, Weber 2, Bosch 2, Fırat 3, ECA/KAS birkaç (flatör, Blaze, Berilyum, su sayacı), Marshall
    Akrikor/tiner, Filli dübel, İzocam XPS/Terrawool. 70 kaynaksız kart: çoğu Master (17) ve markasız hırdavat/İSG kalemleri
    (çivi, halat, eldiven, yelek...) → mağaza fotoğrafı. Sıradaki seçenekler: küçük markalar (Samir, Mesa, KL Pro, Domark, Dekor,
    Yapar...) resmi sitelerde aranabilir; ya da ~50 logosuz marka için logo toplanabilir (`npm run gorsel:rapor`).
  - Yurtbay yöntemi: seri sayfası yurtbayseramik.com/en/products/<seri> (bulmak için /en/search-results?q=<seri>) →
    image.yurtbayseramik.com/mekan/mekan_1140/<SERİ>_n.jpg; mekan_1920 klasörü 1920×1080 verir. Tek karo görseli yok.
    İzeltaş: kategori sayfasındaki wp-content/uploads PNG'ler (1000–1500 px); dosya adında ş varsa ayrışık yaz (s%CC%A7).
  - **Erişilemeyenler:** tr.weber "Verifying your browser" (bot koruması) → indirilemedi. btm.co yanıt vermiyor.
    Bosch: matkap ucu görseli 60×900 (ince çubuk), dekupaj bıçağı kartın ana ürünü değil (kart çoğunlukla Master disk) → kullanılmadı.
  - İzocam yöntemi: izocam.com.tr/en/products/<grup>/<ürün> → src="/images/product/product-slider/…" (en büyük 690×405).
    Onduline yöntemi: sayfadaki /styles/620x620/public/externals/<hash>.jpg → /sites/onduline_tr/files/externals/<hash>.jpg (620 px).
    Onduline TR sitesinde sadece membran sayfaları var (astar, bant, Ondulikit, mahya, Fondaline sayfası YOK).
  - **Güral (guralvit.com.tr):** /Uploads/Images/*.jpg dışarıdan 404 veriyor (tarayıcı oturumu istiyor) → indirilemedi.
    Kullanıcı tarayıcıdan sağ tık → kaydet ile verebilir. İzocam Maxibord XPS: sitedeki pembe "Foamboard" ile aynı ürün
    mü belirsiz → kullanılmadı. Terrawool (His Yalıtım) ayrı marka → İzocam görseli kullanılmadı.
  - Marshall yöntemi: ürün sayfasında msp.images.akzonobel.com/.../packshots/.../packshot_medium.(png|jpg) (3500 px). Akrikor
    sayfalarında sadece 160 px var. Fawori yöntemi: sayfadaki ilk res.cloudinary.com/.../FAWORI/<ad>.jpg (1024 px);
    `*_4x.webp` olanlar simge şeridi, ürün değil.
  - Filli yöntemi: filliboya.com/urun/<ad> → og:image (cloudinary) içindeki asıl adres www.filliboya.com/uploads/<DOSYA>.png (1000–1920 px).
  - **Sika sorunu:** tur.sika.com ürün sayfalarının çoğunda ürün görseli YOK (Sika Boom 141/180/541, SikaSwell; AnchorFix'te
    sadece 280 px kullanım çizimi). Sika-1, Plastocrete N, Separol W3 için TR ürün sayfası bulunamadı (sadece PDF). Sika
    kartları büyük olasılıkla mağaza fotoğrafı ister; ya da başka ülke sika.com sitesi (ambalaj TR ile aynıysa) denenebilir.
  - KAS yöntemi: ürün sayfasının og:image'ı = tam boy görsel (genelde 1024 px). Kategori sayfalarında ürün linkleri tam adres.
  - ECA ipucu: altın/siyah varyant yerine krom sürümü seç (`urun/...-1` çoğu zaman kromdur). Bazı ECA sayfaları (ör.
    basınç düşürücü) sadece liste sayfası, büyük görsel yok; ilk `urun/` linki ALAKASIZ ürün olabilir → görselle mutlaka kontrol et.
  - **ECA yöntemi:** eca.com.tr ürün sayfası (`/urun/...`) HTML'inde `data-src="https://eca.com.tr/image/webp?file=/uploads/images/big/…"`
    → bu adres 1200×1200 WebP verir (doğrudan /uploads/... yolu görsel değil). og:image sadece logo. Kategori sayfalarında
    ürün linkleri göreli (`href="urun/…"`). Tip 22/Tip 10 radyatör sayfalarında ürün-tek görsel yok (oda sahnesi kullanıldı).
  - Sıradaki (kaynaklı, ~55): firat 3, diğer tekil markalar (rapordan bak); zor olanlar: btm 3, weber 2, bosch 2,
    Marshall sentetik tiner (sayfa yok), yerden ısıtma aksesuarları, Filli Dalmaçyalı dübel (PDF), Sika 10, Güral 3, Onduline 5.
  - Kaynaksız 70 kart (çoğu "çeşitli" hırdavat/tesisat kalemi) → büyük olasılıkla mağaza fotoğrafı; sona bırak, kullanıcıya listele.
## Sıradaki
- **F6.8 ve F6.9 bitti** (61/91 grup kartında birleşik resim; görselsiz yayında kart yok). Kalan 30 kartın nedeni docs/KOLAJ-LISTESI.md'de `[-]`; çoğu mağaza
  fotoğrafı bekliyor ('Kullanıcıdan beklenenler > KOLAJ İÇİN'). Fotoğraf gelince karta eklenip `kolaj: true` yapılır.
- Sonra kullanıcı kararı bekleyenler: F4.5 çözüm sayfaları, F4.1 sihirbaz, F4.4 WhatsApp, F5.1 alan adı, mağaza fotoğrafları.

## Kullanıcıdan beklenenler
- [ ] Baumit Flex Uni sınıfı: kartta C2TE (Baumit sitesi), ürün kataloğunda C2T S1 yazıyor. Mağazadaki torbada hangisi yazıyor? (F6.4s2)
- [x] Logo: büyük logo ve koyu zemin sürümü geldi (2026-12, `kaynaklar/logo/`, depoya eklenmedi) → site, footer, PDF ve paylaşım görseli yenilendi (F6.9).
- [x] Paket 001'in 11 kartı (2026-11-18 kullanıcı Claude'a bıraktı) internetten görsellendi (oturum 24). Mağazada çekilirse
  daha iyi olacaklar: Fırat Gediz (görsel Fırat dublex), Fırat PE kangal (kangal hâli yok), Baumit All in Beton (30 kg torba,
  mağazadaki 20 kg), Baumit mantolama dübeli (görselde yok), Baumit Flexo (bilgiler de torbadan).
- [ ] Daha büyük ürün görselleri. Şu an yapay zekâ ile büyütülmüş (K14), gerçeği gelince değiştirilecek:
  Fırat PPRC (2), PVC atık su ek parçaları, Triplex (2) — asıl 710 px · Baumit Basic, Flexo, Flex Uni — asıl 400 px.
  ECA çekvalfler (2) — asıl ~400 px · KAS Safir duş seti — 440 px · Serel gömme rezervuar — 683 px (kırpılmış).
  Fırat logosu 360 px (logo, büyütülmedi).
  Mağazada çekilebilir ya da üreticiden yüksek çözünürlüklü görsel istenebilir. Güncel liste: `npm run gorsel:rapor`.
- [ ] Şu ürünlerin fotoğrafı gerekli — mağazada çekilebilir ya da üreticiden istenebilir (resmi sitede görsel yok):
  Flatörler (ECA sayfası liste, görsel yok), Basınç düşürücü ECA modeli (KAS görseli kullanıldı), Serel Klozet Kapakları
  (Blaze Slim sayfası yok), KAS Eviye Bataryaları (Berilyum sayfası yok),
  İzocam Maxibord XPS ve Terrawool (doğru ambalaj
  belirsiz),
  Weber Dress ince sıva (bayi görseli 768 px, küçük), BTM Elasto DryRoof (görsel eski "Dry Roof" ambalajı), Beybi/AKY iş eldivenleri (resmi
  görsel renk uyuşmuyor).
  KOLAJ İÇİN (F6.8b–c): Drenaj kanalları — plastik kanal, plastik ızgara, paslanmaz ızgara, körtapa fotoğrafları (internette yazısız yok). Diğer marka banyo aksesuarları (tutunma barı, süngerlik, çöp kovası, sabunluk),
  Mesa banyo aksesuar serileri, Master ısıya dayanıklı ve altın yaldız sprey.
  F6.9 (2026-12-28): yayındaki tüm kartların görseli var. Mağaza fotoğrafı en çok işe yarayacaklar: Hazal musluklar ve bahçe musluğu
  (kartta yalnız taharet çubuğu var), Fırat kombi seti (kutu görseli 272 px, küçük), genleşme deposu, hermetik baca kiti,
  Genç selülozik/sentetik tiner tenekeleri (görsel genel teneke), Stina kare ve Luna tekneler, tüpgaz hortumu, menfez.
  Fırat PPRC küresel vana (plastik gövde) görseli yok (kartta pirinç vana + radyatör vanası var).
- [ ] (İsteğe bağlı) 7 markanın logosu yok (sitede ad yazısı): Çukurova, Hazal, KBS, MBT, Samtel, Saraylı, Weber.
  Tedarikçiden/katalogdan logo dosyası gelirse eklenir. (Weber sitesi otomatik erişimi engelliyor; diğerlerinin resmi sitesi bulunamadı.)
- [ ] docs/FIRMA.md'deki ⚠ işaretli bilgilerin teyidi (özellikle Güneysu Depo telefonu, e-posta)
- [x] Şubelerin kesin Google Haritalar linkleri (2026-11-15 kullanıcı verdi, ayarlar/genel.yaml)
- [x] Marka ve ürün listesi: paketler 001–007 sitede (214 kart, 52 marka, 68 kategori). KATALOG-YAPISI siteden üretildi.
- [ ] Beyin takımından: seramik yapıştırıcı sihirbazı kuralları (format: docs/ICERIK-SEMASI.md §9) → F4.1

## Netleşenler (2026-11-14)
- Panel: sadece kullanıcı → token ile giriş (K8)
- GitHub: kullanıcının hesabından organizasyon, yeni hesap yok (K9)
- Kapsam: sadece katalog; alan adı ileride (K3)
- Görseller zorunlu; internetten resmi kaynaklardan `/gorsel` ile toplanacak (K10)
- Katalog yapısı: 11 ana kategori, 213 kart, 3 kart tipi (K11, docs/KATALOG-YAPISI.md)
- Ana sayfa dengeli, marka şeridinde Fırat Boru öne çıkar (K12); çözüm sayfaları planda (K13)

## Notlar
- Ortam (F0.1, 2026-11-14, Windows 11): Node v24.14.1 (LTS) · npm 11.11.0 · git 2.53.0.windows.2 · `gh` CLI YOK
  (F0.2'de tarayıcıdan yapılacak ya da `winget install GitHub.cli` ile kurulabilir).
- Git kimliği: bu depoda user.name = `Burak Efe` (yerel ayar). E-posta kişisel Gmail; kullanıcı gizlemeye gerek
  görmedi (2026-11-14). Depo herkese açılınca commit'lerde bu adres görünür.
- Depo kökü: `SELAM-UYGULAMALAR/selam-katalog/` (iç içe klasörler 2026-11-14'te düzeltildi; içeride kalan boş
  `selam-katalog/selam-katalog/` klasörü kilitli olduğu için silinemedi, boş, git'e girmez — silinebilir).
- Site `base` = `/selam-katalog` (K9 güncellemesi). İç linklerde `src/lib/url.ts` → `url()` kullan.
- F1.1 sürümleri: Astro 7.4.12, Tailwind 4.3.5 (@tailwindcss/vite), sharp 0.35.5, TypeScript 6.0.3 (TS 7 değil —
  @astrojs/check TS 5/6 istiyor), @astrojs/check 0.9.12. `npm run build` = astro check + astro build.
- Yayın: `.github/workflows/deploy.yml` (withastro/action@v6 + deploy-pages@v5), her main push'unda; ~1–2 dk.
  Settings › Pages › Source = GitHub Actions (2026-11-14 kullanıcı açtı). Elle: Actions › "Yayınla" › Run workflow.
  withastro/action Astro görsel önbelleğini zaten tutuyor (F2.9'daki önbellek maddesi büyük ölçüde hazır).

- F1.3 şema: `src/content.config.ts`, kılavuz `docs/ICERIK-SEMASI.md`. Plandan farklar: ürünlerde `marka` → `markalar[]`
  (44 kart çok markalı, 43 kart markasız), marka `logo` opsiyonel, `ozellik_tanimlari`'nda `slug` var.
  Astro 7 eksik referansta derlemeyi DURDURMUYOR → `src/lib/katalog.ts > icerigiDogrula()` (BaseLayout) durduruyor.
  Görsel klasörleri: `src/assets/{urunler,markalar,kategoriler}/`, içerikte `../../assets/urunler/x.webp`.
  `ayarlar/genel.yaml`'daki ana sayfa başlık/alt başlık metinlerini ben yazdım; kullanıcı/beyin takımı değiştirebilir.

- F1.4 örnek veri: 11 ana + 4 alt kategori, Fırat + Baumit, 6 TASLAK ürün (teknik alanlar boş). Sayfalar: `/urunler`
  (basit liste) ve `/urunler/<slug>` (basit detay); tasarım F2.3/F2.4'te. Marka `web_sitesi` boş (uydurmadım).

- F1.5a: `scripts/gorsel-hazirla.ts`, `scripts/gorsel-rapor.ts` (+ `scripts/ortak.ts`), bileşenler `UrunGorseli` /
  `GorselYerTutucu`. Test edildi: EXIF/GPS silme, yön düzeltme, şeffaflık korunuyor, 500 KB için kalite→boyut düşürme,
  üzerine yazma koruması, eşleşmeyen ad hatası, kayıp görselde derleme durması. Test görselleri silindi.

- F1.5b görsel kaynakları: Fırat → firat.com Türkçe ürün sayfaları (`/cmsfiles/products/<id>/large/*.jpg`, en büyük 710×320;
  `/large/` olmadan 500 döner). Fırat logosu: `/Assets/Img/logo_firat-boru.png` (360×96, SVG yok).
  Baumit → `baumit.com.tr/products/karo-uygulama-urunleri/karo-yapistirma-harclari/baumit-baumacol-<ad>` (ürün adları
  "Baumacol Basic/Flexo/FlexUni"), görseller `/files/tr/product_images/imXXXX.png` 333×400; logo `/images/Baumit_logo.svg`.
  Eski `/islak-hacim-bilesenleri/yapistiricilar/` adresleri 404. Diğer ülke Baumit sitelerinde büyük sürüm yok.
- `UrunGorseli` kutusu görsel varken beyaz + ince kenarlık (üretici görselleri beyaz zeminli); yer tutucu gri.
- Ekran görüntüsü almak için: `npx astro preview --port 4400` + Edge headless
  (`msedge.exe --headless=new --user-data-dir=<geçici> --screenshot=<yol> <url>`; user-data-dir olmadan dosya yazmıyor).

- F1.5c: Real-ESRGAN `%LOCALAPPDATA%\selam-araclar\realesrgan\` (kullanıcı çalıştırma izni verdi, 2026-11-14).
  Intel Graphics'te varsayılan parça boyutunda `vkQueueSubmit failed -4` → `-t 128` ile çalışıyor. Araç kendi
  klasöründe (cwd) çalıştırılıyor, bu yüzden giriş/çıkış yolları mutlak. rembg denendi, reddedildi (K14).
  `gorsel:rapor` büyütülmüş görselleri artık "küçük" saymıyor → hangilerinin büyütüldüğü yukarıdaki listede.

- F1.6 panel: https://burakefesismann.github.io/selam-katalog/admin/ — sadece token girişi (kullanıcı 2026-11-15 oluşturdu,
  süresi ~1 yıl → yenilemek gerekecek). Canlı test: 1. denemede stok fotoğraf (picsum) seçildi + boş alanlar `''`
  → yayın başarısız (site etkilenmedi) → düzeltildi: `stock_assets.providers: []`, `choose_url: false`,
  `output.omit_empty_optional_fields`, `slugify_filename`, şemada `ops()`. 2. deneme: cihazdan yükleme → WebP 1600 px,
  EXIF yok, yayın başarılı. Test değişiklikleri geri alındı. Kılavuzda (F1.7) anlatılacak tuzaklar: "Ekle" ile yeni
  satır aç (mevcut görselin üstüne seçme = değiştirir), slug'ı oluştururken kontrol et (ü→u), stok yok.
- Ürün sayfası şimdilik sadece ilk görseli gösteriyor; diğerleri F2.4 galerisinde.
- F1.7: `docs/PANEL-KULLANIMI.md` kullanıcı onayladı (2026-11-15). Panel buton adları (Yeni/Kaydet/Ekle) görülmeden
  yazıldı; kullanıcı farklı görürse düzelt. Panel alanları değişirse kılavuzu da güncelle.

- F2.1: kullanıcı /stil-rehberi'ni onayladı (2026-11-15). "Ürün Ara" butonları F2.7'ye kadar /urunler'e gidiyor
  (SiteHeader + MobilAltCubuk → `aramaAdresi`). Ana sayfa ve /urunler henüz eski basit tasarımda (F2.2, F2.3).

- F2.2 ana sayfa: kategori kartı görseli = kategori `gorsel` → yoksa kategorideki ilk ürün görseli → yoksa büyük ikon
  (`ikonlar.ts > kategoriIkonu`). Kategori kartları ŞİMDİLİK `/urunler#<kategori>`ye gidiyor; F2.3'te
  `index.astro > adres` kategori sayfasına çevrilecek. Ürünü olmayan kategoride link yok, "Hazırlanıyor" yazar.
  Öne çıkanlar: `one_cikan: true` → yoksa ana kategorilerden sırayla (`getOneCikanUrunler`). Hero arama formu
  F2.7'ye kadar /urunler'e gidiyor (q parametresi işlenmiyor). Marka şeridinde link yok (marka sayfaları F2.5).
- Büyük harf tuzağı: lang="tr" + `uppercase` → "Baumit" = "BAUMİT". Marka adlarında uppercase kullanılmıyor (CLAUDE.md).

- F2.3: `/kategoriler/<slug>/` (15 sayfa). Ana kategoride alt kategori bölümleri; bölümde 2+ ana marka varsa marka
  başlıkları (`markayaGoreGrupla`, çeşitli en sonda). Filtre: marka (ana marka) + kullanım alanı, aynı türde VEYA,
  türler arası VE; form `hidden` → JS açınca görünür, liste her zaman HTML'de. Geçici test ürünleriyle tarayıcıda
  denendi (6 senaryo ✓), test ürünleri silindi. Adresler `src/lib/url.ts > kategoriUrl/urunUrl`. Ana sayfa kartları
  ve ürün sayfası kategori yolu artık kategori sayfasına gidiyor. /urunler yeni kartlarla yenilendi.
- UrunKarti `w-full` olmalı (yoksa içerik kısa olan kart dar kalıyor — düzeltildi).

- F2.4: `UrunGalerisi` (scroll-snap şerit + küçük resimler + oklar; tam ekran PhotoSwipe 5.4.4, Türkçe başlıklar).
  Vurgu: grup→ölçüler, marka_tur→seriler, urun→teknik tablo (sağ sütun); diğer dolu bölümler altta. İlgili ürün
  yoksa aynı kategoriden 4 ürün. 3 kart tipi geçici test ürünleriyle denendi (silindi). Galeri gezintisi + tam ekran
  tarayıcıda test edildi. Parmakla yakınlaştırma PhotoSwipe'ın kendi özelliği; dokunmatik testi gerçek telefonda yapılmalı.
  Kaydırma olayı gizli tarayıcıda gelmiyor → göstergeler tıklamada doğrudan güncelleniyor. `KonumYolu` bileşeni eklendi.

- F2.5: `/markalar/` + `/markalar/<slug>/`. Marka "Uzun tanıtım" Markdown → `src/lib/markdown.ts` (marked 18).
  Ürünler ana kategoriye göre (`anaKategoriyeGoreGrupla`); çok markalı ürün her markasının sayfasında görünür, kartta o
  marka yazar. Menüye "Markalar" eklendi; ana sayfa marka şeridi ve ürün sayfası marka rozetleri marka sayfasına gidiyor.

- F2.6: `KarsilastirmaTablosu` + `getKarsilastirma`/`kategoriKarsilastirmasi`. Sadece AYNI kategorinin doğrudan
  ürünleri karşılaştırılır (alt kategoriler ayrı). Üst kategori sayfasında alt bölüm başlığında "Karşılaştır" linki;
  ürün sayfasında "Benzer ürünlerle karşılaştır" (ürün tabloda ise). Mobilde özellik sütunu sabit, tablo kendi
  kutusunda kayar (sayfa taşmaz, ölçüldü). Farklı değerli satırlar hafif turuncu. Geçici test ürünleri silindi.

- F2.7: `/ara` (?q= destekli, adres çubuğu güncellenir). Dizin 23 sayfa (6 ürün, 15 kategori, 2 marka), dil tr.
  Türkçe test: fırat/firat/FIRAT, yapıştırıcı/yapistirici, boru/borular ✓. "firat"/"baumit" aramasında ilgili kategoriler
  de çıkıyor (kategori görselinin dosya adı aranabilir oluyor; sonuç yine ilgili, bırakıldı). Pagefind Default UI
  denendi, gizli tarayıcıda sonuç vermedi → kendi arayüzümüz. Header, mobil alt çubuk, ana sayfa formu → /ara.

- F2.8: `/iletisim` — şube kartları (adres, saat, tel linki, "Ara", "Yol tarifi"), büyük arama kutusu,
  HardwareStore JSON-LD (sadece bilinen alanlar; `<slot name="head">` BaseLayout'a eklendi). `haritaLinki()`:
  `harita_url` yoksa Google Maps resmi arama linki (firma adı + adres). Menü "İletişim" → /iletisim; footer adresleri
  de harita linki.

- F2.9: Lighthouse (mobil, yerel önizleme) 6 sayfa: Hız 98–100, Erişilebilirlik/En iyi uygulamalar/SEO 100.
  Düzeltmeler: `turuncu-koyu` #b85a0e → #a8520c (açık turuncu zeminde 4.2 → 4.9), hero rozeti zemini kaldırıldı,
  header logosu densities [1,2,3]. Favicon (turuncu kare + S, SVG/32px/apple 180), OG varsayılan 1200×630
  (`public/og-varsayilan.png`), ürün sayfasında ürün görseli JPG. Kanonik adres, og/twitter etiketleri BaseLayout'ta.
  @astrojs/sitemap (27 adres; ara/stil-rehberi/admin hariç). robots.txt alan adı köküne konmadıkça etkisiz
  (site /selam-katalog/ altında) → F5.1'de kök alan adıyla etkin olur; sitemap Search Console'a elle verilebilir.
  404.astro. 13 sayfa × 360/768 px yatay taşma yok. Actions görsel önbelleği withastro/action ile zaten açık.

- F3.1: `npm run icerik:aktar -- <paket>` (önizleme) / `--uygula` (yazar). Hata varsa hiç yazmaz. Birleştirme: paket alanları
  günceller, mevcutta olup pakette olmayanlar korunur; KORUNAN: markalar.logo/logo_kaynak_url, kategoriler.gorsel,
  urunler.gorseller; BİRLEŞEN: urunler.kaynak_sayfalar. Aynı ad + farklı slug → uyarı. Paket `gorseller/` → hazirla --buyut.
- Paket 001 klasörü kullanıcıda `icerik-paketleri/paket-001-firat-baumit-v2/001-firat-baumit/` idi → `icerik-paketleri/
  001-firat-baumit/`e taşındı (boş eski klasör kilitliydi, silinemedi; git'e girmez).
- Beyin takımına bilgi: Baumit Flexo'nun resmi sayfası VAR → baumit.com.tr/products/karo-uygulama-urunleri/
  karo-yapistirma-harclari/baumit-baumacol-flexo (sayfada "C2T" geçiyor; değer karta eklenmedi, kullanıcı torbadan teyit
  edecek). NOTLAR'daki Baumit `/islak-hacim-bilesenleri/...` adreslerinin bir kısmı 404 dönüyor.
- Git CRLF uyarıları çok uzun → commit'te `2>/dev/null`.

- `gorsel:hazirla --buyut` artık büyütmeden önce saydamlığı beyaza düzleştiriyor (Real-ESRGAN -t 128 alfa kanalını
  parça parça bozdu: ProContact torbasının alt yarısı görünmezdi — düzeltildi, diğer görseller tarandı, sağlam).

- F4.2: `/qr/` (kategori seçimi) + `/qr/<kategori>/` ve `/qr/tumu/` (A4, 2×5 etiket 90×50 mm, @page + print CSS).
  QR derlemede SVG (`qrcode`, hata düzeltme M), mutlak adres + sonda "/". jsQR ile çözüldü ✓, Edge PDF baskısı 2 sayfa A4 ✓.
  noindex + sitemap dışı. ⚠ Alan adı değişince (F5.1) basılı etiketler eski adrese gider → toplu basım F5.1 sonrası
  (kullanıcıya PANEL-KULLANIMI §9'da yazıldı). GitHub Pages alan adı yönlendirmesi base yolu (/selam-katalog) taşımayabilir.

- F4.3: `/katalog-yazdir/` (kapak, içindekiler [tıklanabilir], ana kategori bölümleri 2 sütun kart, arka kapak şubeler +
  site QR) + `scripts/katalog-pdf.ts`. Yerelde 16 sayfa / 3,1 MB (35 ürün). Deploy workflow artık açık adımlar:
  checkout → setup-node (npm cache) → npm ci → actions/cache (node_modules/.astro) → build → katalog:pdf
  (CHROME_PATH=/usr/bin/google-chrome) → upload-pages-artifact → deploy. "Kataloğu indir" linki: footer + /urunler.
  Kart sayısı arttıkça PDF büyür (görseller 420 px); 213 kartta ~15–20 MB olabilir → gerekirse görsel boyutu düşür.

- Paketler 002–006 (2026-11-17): kullanıcı v2/v3 klasörleri verdi → `icerik-paketleri/00X-…/`e kopyalandı, dış klasörler
  silindi. Sıra 002→006, her biri önizleme + --uygula, hepsi 0 hata/0 uyarı. Sadece 002'de 2 kart birleşti (PEX, kollektör →
  ECA/KAS markaları). Build 0 hata, 294 sayfa dizinde. Görseller: 24/189 ürün, 43 marka logosuz → büyük iş (`/gorsel`).
- Paket 007 (2026-11-17): 25 kart, 7 marka, 8 alt kategori; NOTLAR "elle eklenecek" 3 düzeltme yapıldı (ölçüm aletleri gönye,
  PE100 200-125 redüksiyon, sifon adaptör contası). KATALOG-YAPISI.md `scripts/katalog-yapisi.ts` ile siteden yeniden üretildi
  (eski el notları "· çeşitli", "(doğalgaz kelepçeleri)" düştü — sitede tutulmuyor). Görseller: ~24/214 ürün görselli.

## Katalog çıkarma notları (F6.3)
- `npm run katalog:cikar` 23 kataloğu işledi (eski sürümler atlandı: Ar Yak 2026-1, ECA Armatür 2026-1, Teknik Ürünler 2026-1,
  Sumak 2025-1). Fiyat kontrolü: metinlerde fiyat/TL/KDV kelimesi 0; kalan ondalıklı sayılar teknik değer (L, kW, kg, bar, mm).
  Düzeltme (F6.4a): binlik ayracı olmayan küçük fiyatlar ("545") metinde kalıyordu → artık fiyat sütun başlığının
  (LİSTE, FİYATI, B. FİYATI, TL/Ad. …) altındaki sütun konumdan atılıyor.
- Araç: PyMuPDF yerelde `%LOCALAPPDATA%\selam-araclar\pymupdf` (K14 Real-ESRGAN gibi depoda yok). npm `mupdf` paketi
  AGPL olduğu ve çok yeni sürüm olduğu için eklenmedi.
- **Tesay Bu** kataloğu dilimlenmiş/taranmış: metin yok, görseller parça parça → F6.4'te liste sayfa görüntüsünden elle,
  görseller resmi siteden ya da kullanıcıdan. **Serel banyo aksesuarları** kataloğunda gömülü görsel 1 (çizim vektör).
- Bozuk font eşlemesi (Sumak: "f ඈyat") görülebilir → filtre `f.yat` desenini de atıyor.

## ECA notları (F6.4a)
- Ayrıştırıcılar (scratchpad, depoda değil — F6.4a2/a3'te yeniden yazılabilir): ECA Armatür = ürün adı kalın, kodlar solda,
  renk kodun altında (C1 mat siyah, C5 mat antrasit, A1 altın görünümlü, 1025… paslanmaz); fiyat sütunu x>470 OKUNMAZ.
  ECA Teknik = "Kod" başlıklı tablolar; "Liste/Fiyatı" sütunu ve sağı OKUNMAZ. Çıktı `.katalog-calisma/eca/*/modeller.json`.
- Life sayfalarında font "İ" harfini düşürüyor (EV YE, T P, DEL KL, Ç FT) → düzeltildi. Yabancı seri adları İngilizce küçültülür (Life, Tiera; "Lıfe" değil).
- Katalog görselleri küçük (300–500 px) → `--buyut` ile 4×; Nita-1'de siyah blok çıktı, tek başına yeniden büyütülünce düzeldi. Görsel kaynak_url = https://www.eca.com.tr (katalog: ECA Armatür 2026-2).
- Eski `eca-lavabo-bataryalari`, `eca-banyo-bataryalari` silindi → /kategoriler/batarya-serileri'ne yönlenir; ilgili ürün bağlantıları eca-tiera-serisi oldu.
- `rezervuar-ic-takimlari-ve-klozet-kapaklari`: ECA çıktı (kullanıcı: iç takım Serel/Elginkan markası olabilir). Kartın görseli eca.com.tr'den (Serel iç takım) → F6.4b'de Serel kartına taşınacak, Visam kartına Visam görseli.

- F6.4a2: 4 eski kart (eviye, ankastre→Termostatik, duş, ara musluk) adresleri korunarak seri tipine çevrildi; "Mağazamızdaki modeller" listeleri docs/taslaklar/eca-eski-magaza-listeleri.md'de (Aryak satırları F6.4c; Icon ve Royal kullanıcı isteğiyle eklendi).

- F6.4a3: teknik tablolar "Kod" başlıklı; birleşik hücreler (dikey ortalı T, çıkış sayısı) komşu satırlara dağıtıldı. Ortak kartlar
  (ECA+KAS) henüz eca'lı: ECA marka sayfasında hem yeni ECA kartı hem ortak kart görünür — F6.4d'de temizlenecek.

## Serel notları (F6.4b)
- Katalog sayfaları açılım (1190 px): iki sütun → sutun-parse.py (scratchpad, depoda değil) "kx0,kx1,ax0,ax1;…" sütun aralıklarıyla.
  Seramik: "120,205,200,420;715,800,795,1010". Aynı ürün birkaç sayfada tekrar ediyor → koda göre tekilleştirildi (107 kod).
- Gömme rezervuar kataloğunda "İ" harfleri ayrı span → set/panel adları elle (katalog metninden). "Minimum 25 adet sipariş" gibi
  sipariş koşulları ve "…fiyattır", "montaj fiyata dahildir", "N adet paletli/kolili" ifadeleri ATILDI.
- Banyo aksesuarları ECA → Serel (kullanıcı); slug serel-banyo-aksesuarlari, eski adres yönlenir. Katalogda gömülü görsel yok → mevcut görsel.
  Lale 140101009 ve 140101010 ikisi de "Lale Tuvalet Kağıtlığı" (fark sadece çizimde); Diagonal uzun havluluk iki kod, ölçü eşlemesi belirsiz → ölçü yazılmadı.
- Visam iç takım kartındaki eca.com.tr (Serel) görseli Serel Rezervuar İç Takımları kartına taşındı → Visam kartı görselsiz (F6.4q).

## Aryak / Borel notları (F6.4c)
- Aryak kataloğunda İ/Ş/Ğ ayrı span → aryak-parse.py (scratchpad) aynı satırdaki parçaları x sırasıyla birleştiriyor; kalan bozuklar elle (AD haritası).
- Aryak kod kuralları: 1035… = mat siyah; -BM = blister ambalaj (rozetli); el duşu çiftlerinde 1. kod 150 cm spiral, 2. kod 175 cm PVC
  spiral (sayfa konumundan doğrulandı); duş kolonu çiftlerinin farkı katalogda yazmıyor → iki kod tek satırda.
- Aryak uzatma/rozet sayfası (s.38) kod-ad eşlemesi belirsiz → alınmadı. Armoni, Alnus, Ark, Sole 2026-2 listesinde yok.
- Aryak logosu yok (yazıyla görünür); kapak fotoğrafı dikey → marka büyük görseli konmadı. Borel logo + büyük görsel katalog kapağından.

## KAS notları (F6.4d1)
- Tesisat kataloğu "KOD | AÇIKLAMA | K. AD. | B. FİYATI" tabloları → kas-tablo.py (scratchpad; KOD deseni 00.00.000). Harfleri bölünmüş metin
  ("S ensör") düzeltildi; izolasyon paneli satırlarında "Fiyat" sızıyordu → elle satır + fiyat geçen değerler atılıyor.
- 18–19. sayfa görselleri küçük (225–294 px) → 4× büyütüldü (musluk, çekvalf, flatör).
- Kaldırılan ortak kartlar (yönlenir): radyator-ve-termostatik-vanalar, basinc-dusuruculer, emniyet-ventilleri, cekvalfler,
  filtreler-pislik-tutucu-y-filtre, prujorler-otomatik-hava-atici, siber-vanalar. Eski mağaza listeleri docs/taslaklar/kas-eski-magaza-listeleri.md.
- Sadeleşenler: su-kuresel-vanalari → Türkoğlu büyük çap & yangın; dogalgaz-flex-… → Baykara kelepçe & tüpgaz; ara-kesme-valfleri → KAS + Visam;
  yerden-isitma ×2 ve pex → yalnız Fırat (F6.4e). Görselsiz: ara-kesme (F6.4d2), Türkoğlu, kelepçe, Visam (F6.4q).

- F6.4d2: armatür broşürü "▶ Ad + kod" düzeni → kas-arm.py (scratchpad); U/L = batarya çıkış borusu biçimi; kodun yanındaki ölçü/ek (3/8”, Çift Çıkışlı) alındı.
  Musluk/ara musluk/yedek parça sayfalarının görselleri küçük (≈200–290 px) → 4× büyütüldü. Eski kas-lavabo/banyo/eviye kartları kalktı (Batarya Serileri'ne yönlenir).
  ara-kesme-valfleri artık yalnız Visam (görselsiz, F6.4q). Raflesya'da aynı adlı birden çok lavabo/evye kodu var (fark katalog metninde yok).

## Fırat notları (F6.4e)
- "KODU | ÇAP | Et Kalınlığı | AMBALAJ | F‹YAT TL/METRE" tabloları → firat-tablo.py (scratchpad). Fontta ı=›, İ=‹; "K›l››"=Kılıflı.
  Çift cidarlı korigatör satırlarında fiyat "ÜRÜN" sütununda ("…/Metre", "…/Adet") → kesildi; fiyat biçimli her değer atılıyor.
- Katalog küçük resimleri ~90 px → yeni kartların görselleri firat.com'dan (hortumlar, küresel vanalar). Mevcut kartların firat.com görselleri korundu.
- PE kangal kartının adı "PE100" (paket 002), katalogda "6/10 atü yüksek/alçak yoğunluklu polietilen" — satır adları katalogdaki gibi.

## Poelsan notları (F6.4f)
- Katalogda ürün adları, başlıklar ve tablo satırlarının çoğu ÇİZİM (metin değil) → sayfalar 400 dpi görüntüye çevrilip (yalnız yerel)
  Windows'un yerleşik OCR'ı (Windows.Media.Ocr, scratchpad ocr.ps1) ile okundu. Başlıklar elle (OCR alt başlıkları düşürüyor).
  OCR'ın atladığı 5 satır metin katmanından eklendi; metin katmanındaki 253 kodun hepsi çıktıda. Tablonun ölçü biçimine uymayan
  173 satırda ölçü boş bırakıldı (OCR kesir düşürmüş olabilir). FİYAT sütunu konumdan, fiyat biçimli sayılar desenle atıldı.
- katalog:cikar fiyat filtresi 3 ondalıklı EUR fiyatları (44,581 · 1.094,276) da atıyor (Poelsan'da sızıyordu; yalnız yerel dosyalarda).
- Katalog ürün fotoğrafları parça parça ve ~150 px → görseller poelsan.com'dan (mavi/yeşil seri, priz kolye, EF manşon, spigot).

## Sumak notları (F6.4g)
- Tablolar "TİP | KW HP | V Hz A | d/d | ÇIKIŞ | Hm | Q-H noktaları | ₺" → sumak-parse.py (scratchpad); ₺ sütunu ve sağı okunmaz.
  Kod yok → model adı kod olarak. Santrifüj sayfalarında sütun başlıkları çizim → yalnız model adları. 32–33 (EN 733) alınmadı.
- Ortak Hidroforlar kartı Baymak + Teknopomp'a kaldı; Sumak mağaza satırları Sumak Hidroforlar kartına taşındı.

## Orka notları (F6.4h)
- Takım listesi sağ sütunda, fiyatla aynı satırda (metin dosyasına girmemişti) → orka-parse.py (scratchpad) fiyatı ayıklayarak alıyor.
  Dolaplarda kod yok: satır = takım adı + içeriği; seri renkleri kart gövdesinde. Aynalarda kod var (ORK 1001 A…).
- Görseller: dolap sayfalarındaki 220 px ortam fotoğrafları 4× büyütüldü; ayna görselleri orkabanyo.com'dan. orka-banyo-dolaplari → Rate koleksiyonu (Moonlight).

## Samir notları (F6.4i)
- Katalog sayfa iki yarı, her yarıda bir seri → samir-parse.py (bloklar), aynalar samir-ayna.py (s.45–46; fiyat aynı satırda, ayıklanıyor). Kod yok.
  Dolap satırı = seri + genişlikler; takım yüksekliği/derinlik, boy dolabı ölçüsü ve özellikler (lavabo, gövde, kapak, ayna) açıklamada.
- samir-banyo-dolaplari → Elit serisi (Zümrüt, Tempo burada). Yeni: Gold, Klasik/Boy Dolapları & Aynalar, Duş Tekneleri, Küvetler.
- Ortak dus-tekneleri kartı → Stina Duş Tekneleri (görselsiz, F6.4q); Samir oval tekne görseli samir-dus-tekneleri-1 oldu.
  samir-dusakabinler eski görselleri Stina sitesindendi → katalog görselleriyle değiştirildi.
- Alınmadı: özel küvetler (s.98, isimler yalnız görselde), menfezler (s.102), cam desenleri (s.89–91).

## Görsel yenileme notları (F6.5)
- Kaynak taraması: kartın ilk markasının web_sitesi alan adı ↔ görsel kaynak_url alan adı (95 uyuşmazlık; çoğu dağıtıcı = kabul).
- Mesa (mesateknik.com): kategori sayfası → ürün sayfaları /tr/urunler/mts-...; görseller panel.mesateknik.com/images/uploads/F241/*
  (yalnız http) — ürün KARTI biçiminde (drainer/ARTE başlığı, Mesateknik logosu) → piksel profiliyle ürün bölgesi kırpıldı.
- UKS (uksyapi.com): şıngıl = Winroof Petek/Yonca (K/Y/GR); görseller /storage/app/media/*.jpg (600 px → K14).
- Master panç: Akyüzler dizini (First Master > Pançlar).
- F6.5b: Güral (guralvit.com.tr/Uploads/Images/<KOD>.jpg, 2000 px; Carmina/Mare/Uno dosyaları 404), Marshall packshot_medium
  (1256 px; Akrikor yalnız 160 px → Protect resmi görseli başa, Akrikor satıcı görseli 2.), BTM (btm.co/uploads/urun-foto/…, 1920 px).
  Resmi kaynakta uygun görsel YOK (satıcı görseli kaldı): Mesa aksesuar + duş seti (Karlim sitesinde yalnız logolu ürün kartları
  930 px / yazılı afişler), MBT P 303 (mbcc.sika.com'da görsel yok), Weber ×2 (bot koruması), Güral Seramik, tinerler (Genç),
  polietilen depo, drenaj kanalları (markasız).
- F6.5c: eski kataloglardan yalnız Serel klozet kapakları (2026-1 listesi s.27: Irmak Slim = x423, Pelin Slim = x425; görsel ↔ başlık
  eşleşmesi pymupdf get_image_rects ile konumdan). Baumit katalog görselleri ≤350 px; ECA teknik s.2 ve KAS görselleri grup kolajı;
  Fırat 2022 koruge görseli mavi iç yüzeyli (bizimki turuncu) → kullanılmadı. Ondulikit kaynak_url boş = kullanıcı fotoğrafı (doğru).
- F6.5d: Gediz = firat/genel-urun-katalogu s.65 (333×144, mavi çizgili, K14). SikaBond-181 = Sika TR "ABC katalog 2026"
  (tur.sika.com …/abc_katalog_2026.pdf s.16, 254×426, K14). Toplu kontrol: kontakt.cjs ile marka kartlarının 1. görselleri tek
  sayfada → Fırat + Sika bitti (Sikafloor-2 SynTop görseli doğru: kartta model var). Diğer markalar F6.5e.
- F6.5e: kalan 281 kartın 1. görseli (marka sırasıyla, 28'li 10 kontakt sayfası) gözden geçirildi. Tek hata: Sprey Boyalar (Master)
  kartında Napron kutusu → Akyüz kataloğu s.66 gömülü Master akrilik sprey boya (243×756, K14). Bilerek bırakılanlar: KAS su sayacı
  kartında "ista" sayaç (ürünün kaynağı ista, mağaza listesinde marka yok), polietilen depoda "ERA" (markasız kart).
- F6.7a (2026-11-30): markalar > `belgeler[] {ad, url, gecerlilik?}`; marka sayfasında web sitesinin altında "Belgeler" listesi
  (PDF → belge ikonu, sayfa → dış link ikonu). Yöntem: üreticinin belge sayfası → PDF'leri indir → tarihleri oku (metinli PDF'de
  pymupdf, taranmışta gözle) → `gecerlilik`e yaz. Belgeler kopyalanmaz, üreticinin adresine link verilir.
  - Süresi geçmiş belgeler de eklendi (kullanıcı 2026-11-30, K19): Fırat PPRC boru, perde rayı (2016); ECA'nın 12 belgesi; Serel
    TS EN 997 klozet, rezervuarlar; Baumit alçı sıvalar; İzocam taşyünü TSE; Sika ISO 14001/45001. İlk sürüm bunları gizliyordu, kaldırıldı.
  - Bulunamadı: KAS (kas.com.tr Cloudflare ile otomatik erişimi engelliyor — kullanıcı tarayıcıdan belge sayfası adresini verebilir),
    Filli Boya ve Fawori (Betek; sitede yalnız "ISO 9001, 10002, 14001… belgelerine sahiptir" yazısı var, belge dosyası yok).
  - TSE'nin e-imzalı PDF'leri (başında imza zarfı var, %PDF 72. baytta) Chrome/Edge ve MuPDF'te açılıyor; üretici sitesindeki dosyanın aynısı.
- F6.7b (2026-11-30): 10 markaya 87 belge — Onduline 13, UKS 10, BTM 5, MBT 2 (Sika sitesindeki MBCC ISO'ları), Poelsan 13,
  Sumak 12 (belgeler sitede JPG resim; büyük boy adresi = küçük resim adındaki "-212x300" atılmış hali), Teknopomp 12, Türkoğlu 18
  (üretici Şensoylar Klape), Tesay ve Candan 1'er ("Sertifikalar" sayfası — belgeler başlıksız resim). UKS'de aynı dosya birkaç
  adla konmuş (Winroof/Winroof Cold, Massimo Extra/Titanium/Dynamic) → tek linkte birleştirildi. PDF ve JPG belge → belge ikonu.
  - Bulunamadı: Aryak (armusluk.com.tr/medya/urun-sertifikalari kendi sitesinde "Server Error" veriyor), Weber (tr.weber Cloudflare
    ile otomatik erişimi engelliyor), Baymak ve Selsil (sitede belge yok — kullanıcı 2026-11-30: "boşver", ARANMAZ).
  - Kullanıcı adresleri verdi: Weber https://www.tr.weber/search-document, KAS https://kas.com.tr/category/belgeler/ — ikisi de
    curl'e ve web okuma aracına 403 (Cloudflare). Tarayıcıyı taklit ederek aşmak YASAK (izin verilmedi). Kullanıcı: "o sitelere
    yönlendirsin yeterli" → ikisine tek "Tüm belgeler" linki kondu (tek tek belge yok).
- F6.7c (2026-11-30): 10 markaya 38 belge — Orka 8, Yurtbay 10 (karo + ISO; yapı kimyasalı TSE'leri mağazada yok, alınmadı),
  Kale Kilit 12, Knipex 2 (ISO 9001/14001); Güral, Visam, Yuma, Yaparlar, Beybi, Samir 1'er (belge sayfası — belgeler sitede resim).
  - Bulunamadı: Stina, Mesa, Dömark, İzeltaş, Bosch, KL Pro, Wonder (sitede belge sayfası yok).
  - istanbulfirca.com.tr ana sayfasında gizli casino linkleri var (site ele geçirilmiş olabilir); kullanıcı 2026-12-03 "boşver" →
    web sitesi linki kalıyor.
- F6.7 düzeltme (2026-12-03): marka sayfasında tek "Belgeler ve sertifikalar (N)" linki → `/markalar/<slug>/belgeler` (gruplar).
- F6.7d (2026-12-03): belgesizler yeniden tarandı → İzeltaş 6 (izeltas.com.tr/kurumsal/kalite-kontrol, JPG; MSB belgesi bitişi
  dosya adında 16.10, belgede 16.12.2026), Bosch 4 (bosch-pt.com/ww/en/company/certificates — grup/çok tesisli ISO PDF'leri),
  Filli Boya 4 EPD (filliboya.com/uploads/<Ürün>EPD.pdf; environdec kaydı da var).
  - Yine bulunamadı: Aryak (belge sayfası hâlâ 500), Fawori, Dömark, Stina, Mesa, Wonder, KL Pro, Güral Seramik (sitede
    "Sertifikalarımız" başlığı var ama belge yüklenmiyor). Resmi sitesi olmayan/bulunamayan: AKY, Baykara, Borel, Çukurova, Dekor,
    Foma, Genç, Gezer, Hazal, KBS, Master, Samtel, Saraylı, Yakar. Baymak, Selsil: kullanıcı aranmasın dedi.

## PDF katalog notları (F6.6)
- Üç sayfa: /katalog-yazdir/ (tam), /kisa/, /vitrin/ → aynı bileşen `src/components/katalog/Katalog.astro` (mod prop) + UrunBlok.astro.
  Kaynak bloklar #kaynak'ta (ekran dışı); `src/scripts/katalog-sayfala.ts` bunları #kitap'a A4 sayfa olarak dizer: tek no = sağ,
  çift = sol; marka açılışı sol sayfada (gerekirse önce "Notlar"), arka kapak çift sayfa; .pg-govde taşma = scrollHeight >
  clientHeight; kod tabloları satır satır bölünür (en az 3 satır yoksa blok yeni sayfaya), iki sütun: kalan satırlar sığıyorsa dengeli.
  Sayfa no'lar [data-sayfa-of] (b-<marka>, u-<ürün>) en sonda doldurulur. Tüm satırlarda model adı aynıysa "Model" sütunu gizlenir.
- Görseller JPEG (format="jpeg" background="#fff"), yoksa Chrome PNG gömüyor (98 MB → 25 MB). F6.6b: ürün görseli 400 px,
  blok görseli 48×36 mm → tam 272 s / 23 MB, kısa 176 s / 15 MB, vitrin 130 s / 11 MB. Kapak: logo + "Ürün Kataloğu {yıl}",
  8 ürün mozaiği, 10 marka logosu; arka kapak: ürün grupları, mağazalar (saatler), QR. Sitede üç bağlantı: url.ts > KATALOG_SURUMLERI.
- K18: 4+ ürünlü 20 marka açılışlı; küçükler "Diğer Markalarımız" (logo duvarı açılışı, her markanın ilk ürününde marka şeridi,
  üst şeritte bloğun kendi markası: data-baglam-ad/logo); markasızlar "Genel Ürünler" en sonda.

## Mesa notları (F6.4r)
- MESA.pdf yazı tipi kaydırılmış: DINBold +0x20 (á=boşluk, Þ=İ, a=Ç…), DIN-Light +0x1D (=boşluk, ù=ş, Ö=ı, o=ç, ÷=ğ, ú=İ,
  =ü, =Ø). mesa-coz.py (scratchpad) → .katalog-calisma/mesa/mesa-cozulmus.txt; fiyat sütunu x≥500 OKUNMAZ.
  mesa-tablo.py → aksesuar.tsv. Kod sonu -K = kutulu sevkiyat (-P diğer ambalaj, alınmadı); önek rengi verir (Dİ krom, DİG gold,
  DİT titan, PH/PHG/PHT/PHK, ML/MLS mat siyah/ML.AG antik altın/ML.AB antik bakır, NA/NAS).
- Mesa Banyo Aksesuarları: 66 satır (Dicle, Phaselis, Kaçkar, Truva, Milet, Name + Dicle titan 3'lü set). Galya ve Dicle mat siyah
  katalogda yok. "Millet" → "Milet" düzeltildi. Duş setleri (Point, Soft Black, Neta Point) katalogda yok.
- Kullanıcı: yalnız Yer Süzgeçleri & Duş Kanalları Mesa → marka eklendi + Arte MTS 515/517; drenaj kanalları ve rögar markasız.
  MESA TEKNİK fiyat listesi taranmış, okunmadı (gerek kalmadı).

## Görselsiz kartlar notu (F6.4q)
- Visam: ürün listesi JS'siz HTML'de: /urunler/<id>/<ad>.htm; görsel /Dosyalar/Urun/<ad>_<no>.jpg (_thumb'sız = 1600 px veya ~470 px).
  Ankastre stop valf = ara kesme valfi (yuvarlak/yıldız/kare volanlı). Teos (roket flotörlü) iç takım, Leylak kapak (469 px → K14).
- Türkoğlu: ürün sayfası og:image yanlış olabilir; asıl görsel files/products/<grup>/<ad>_vys.jpg (800 px, çok beyaz boşluk →
  sharp trim + 20 px kenar + K14). PN16 büyük çap küresel vanada hangi tip (ekonomik/endüstriyel) olduğu belli değil → görsel alınmadı.

## Candan notları (F6.4x)
- Yeni marka candan (logo candanmakina.com/images/logo.gif). Görseller panel.candanmakina.com/uploads/?folder=products&width=1024&resize=0&file=<hash>.jpg
  (width olmadan veya 1600 ile BOŞ döner; 1024 isteğinde orijinal boyut geliyor). Ürün sayfası: /tr/products/candan-makina/<grup>/<model>/.
- 2020 listesi + güncel site karşılaştırıldı (CM 05 TEK bugün "CM-05 ONLY Biggest"). CM PPC 42 aralığı katalogda çelişkili (16–42 / 16–40) → yazılmadı.

## Akyüz notları (F6.4w)
- Kullanıcı: yalnız kartların "Mağazamızdakiler" listesindeki ürünler. aky-parse.py (scratchpad) → .katalog-calisma/aky/satirlar.tsv
  (sayfa, başlık, ad, Art. No, ebat; ebat sütunu bazen Birim'e kayıyor → elle kontrol). Sayısal Art. No = toptancı stok no → ALINMAZ;
  Master harfli kodları (2002-S2, PS20, BS-500) alınır. Özellikler sayfadaki "*" maddelerinden.
- w1 (f64w1.cjs): eldiven, ayakkabı/çizme, emniyet kemeri/yağmurluk/alan perdesi, ölçüm aletleri, pas sökücü/MDF/silikon, sprey boya →
  yalnız AÇIK eşleşenler tabloya; "Mağazamızdakiler" listesi olduğu gibi kaldı. Vida, dübel, çivi, bant, tabanca, baret: katalogda
  mağaza ürünü için yeni bilgi yok → dokunulmadı.
- w2 (f64w2.cjs): 13 kart — Master çanak fırça, tekne/kova, SDS-max keski, somun adaptörü, elmas/seramik kesiciler, flap/cırt/sünger
  zımpara, Fermo kümes teli (0,57 mm), Master çekiç, ProCut maket bıçağı, paspayları (demir çapı aralıkları), tie-rot 17 mm + somun/ayna,
  Master asma kilitler, Yakar etriye kolları, Master Class 60 seramik kesme. s.200 sonrası farklı düzen (Kodu|Ürün Adı|Birim|Ebat,
  sütun sütun) → elle okundu. Markası mağaza listesinde yazmayan ürünler (elektrod, takım çantası, karabina, halat…) eşlenmedi.

## Yurtbay notları (F6.4v)
- yurtbay-parse.py (scratchpad): seri adı OZET.md başlığından; tür satırı (SIRLI GRANİT / DUVAR / DEKOR / BORDÜR) + ebat + kalınlık
  eşlenir, yüzey ve "Renk | Color" satırları → .katalog-calisma/yurtbay/seriler.json. f64v.cjs → 5 kartın `modeller` + `seriler`.
- Kullanıcı: hepsi tablo. Seriler yurtbayseramik.com/en/products/<seri> ile denendi (olmayan adres gerçekten 404 veriyor);
  404 olan Little Wood, Meltdown, Rainstone, Armada, Firewood, Samatya alınmadı. Kart seçimi: kartın seriler listesinde varsa o
  kart; duvar karosu/dekor içeriyorsa duvar fayansı; yalnız 6x25/20x20 ise metro-küçük format; yoksa katalog bölümüne göre
  (s.21–34 ahşap, 35–70 mermer, diğerleri taş & beton). Mega/Peron/Stage/Spatula düz/beton dokulu → taş & beton.
- Serawood sayfasında Samatya da var (s.112): Serawood = 30x60 parlak multi/olive. Görsel eklenmedi (kartlarda resmi mekân foto).

## Onduline notları (F6.4u)
- 3 broşür TARANMIŞ → ocr-sayfa.py (scratchpad, Windows OCR, 200 dpi) → .katalog-calisma/onduline/ocr/*.tsv. Kullanıcı: Ondulikit, Bituline, HR var.
- Ondulikit kartı 7 satırlı seri (OLB, OLB 2K, OLC 520/720/1025 2K, OLC Crystal, OLA 600); Ondufix tamir harçları alınmadı.
- Bituline kartı 25 kodlu seri (Prima/Extra/Maxima 2–4 mm, mineralli, alüminyumlu, Antiracine, EP410). Ağırlıklar OCR'da hangi koda
  ait belirsiz → yazılmadı. Mahya/aksesuar kartı 6 satır (çivi boyları/adetleri belirsiz → yazılmadı).
- Yeni kart onduline-hr-cati-levhasi (3 görsel, tr.onduline.com HR sayfası).

## Marshall notları (F6.4t)
- marshall-parse.py (scratchpad): kalın 10 pt ürün adı + "-" özellikler + "Net Dolum" sütunu; fiyat sütunu okunmaz.
- 2018 listesi → her ürün marshallboya.com/tr/products-listing/<slug> ile denendi (HTTP 200 = güncel). Alınmayanlar (404): Fashion,
  Export Mat, Pastel Mat, Enamel Parlak, Panel Kapı, Akrikor Elastomerik/Akrilik Flat, Doğal Taş Verniği, Marshallite, As Brüt Beton
  Astarı, Dış Cephe Macun, Fit Plastik Mat. 7 mağaza kartı tabloya döndü (iç cephe kartı adı "Marshall İç Cephe Boyaları", dış cephe
  "Akrikor & Protect"). Kardeş markalar (Herbol, Cuprinol, Hammerite, Thermo's) mağazada yok; Fit var.

## Tesay Bu notları (F6.4p)
- Liste TARANMIŞ. tesay-ocr.py (scratchpad): sayfa 220 dpi; ilk OCR yalnız "KOD" satırındaki "FİYAT" başlığının x'ini bulmak için,
  sonra görüntü o x'in SOLUNDAN kırpılıp yeniden OCR'lanır → fiyatlar okunan metne hiç girmez (tek sayfalarda kenar şeridi solda;
  "fiyat listesi" yazısı yanlış eşleşmesin diye KOD satırı şartı). PowerShell çıktısı UTF-8'e zorlanır, OCR'a tam yol verilir.
- tesay-satir.cjs: kod sütunundaki kodlar → satır bandı → sütunlara dağıtım (satır içi kelimeler satırlara gruplanıp x'e göre).
  f64p-satir.cjs temizleyici: kodda O/0, I/1 düzeltmesi (kardeş kodlara göre), renk ara başlıkları bölüm sayılmaz, koddaki rakamla
  çelişen ölçü silinir (OCR satır kayması). 3 kart: fayans & bordür (320), merdiven-geçiş-süpürgelik (102), alçı/sıva köşe (55).
  Kartlarda "OCR ile okunmuştur, kodu teyit edin" notu. Işık alınmadı (kullanıcı). Yeni marka tesay.yaml (web tesay.com.tr).
- Görseller tesay.com.tr/images/original — üretici filigranlı ("TESAY BU") olanlar alınmadı; filigransız uygulama/ürün görselleri.

## Dekor / İstanbul Fırça notları (F6.4o)
- kodlu-tablo.py (scratchpad, genel): "Kod/KODU/ÜRÜN" başlıklı tablolar; "Fiyat/FIYATI" başlığının sağı okunmaz. Birleşik "Malzeme" hücresi
  alt alta parçalar birleştirilip en yakın satırlara dağıtılır (yoksa "Paslanmaz / Çelik" bölünüyordu).
- Dekor 4 kart: ıspatula & macun küreği (114), malalar & fayans tarakları (322), şerit metre & su terazisi (36), iş ayakkabıları (89, numara
  başına kod; S1/S1P/S2/S3). s.49–53 "dkr" alt markası → alınmadı. Şerit metre görseli katalogda yok (kart görseli su terazisi).
- İstanbul Fırça yeni marka (markalar/istanbul-firca.yaml, logosuz): boya fırçaları (90), temizlik ürünleri (129, kategori diger-nalburiye).
  Rulolar alınmadı (kullanıcı: mağazada yok). Ortak Fırça & Rulo, Mala-Ispatula, Ölçüm kartları yerinde, yeni kartlara bağlandı.

## İzeltaş notları (F6.4n)
- izeltas-parse.py (scratchpad): sayfa iki yarı; başlık = BarlowCondensed-Medium ≥11.5 pt, altında İngilizce ad; tablo "KOD/CODE" +
  başlıklı sütunlar (mm L, inch L, g, a…). "TL/Ad." sütunu ve başlıksız sütunlar alınmaz (değer düşmediği doğrulandı).
- Kullanıcı: mağazada pense, yan keski, kargaburun, kontrol kalemi, kurbağacık; 006 paketinden keser/çekiç de eklendi → 4 kart
  (izeltas-pense-yan-keski-ve-kargaburun 67, kontrol-kalemleri 5, kurbagacik-anahtarlar 6, cekic-keser-ve-keskiler 49).
  Setler alınmadı (satırda setin değil parçanın kodu var). s.237–254 "Elta Tools" alt markası → alınmadı.
  Ortak pense ve çekiç kartları yerinde (izeltas markası ve görselleriyle), yeni kartlara bağlandı. Görseller katalogdan (~500 px, 4×).

## İzocam notları (F6.4m)
- izocam-parse.py (scratchpad): ürün sayfasında "Ürün Kodu" başlıklı tablolar; "Fiyat" başlığının sağı okunmaz; tablo alt sınırı =
  sonraki başlık (yoksa kodlar sonraki tabloya karışıyordu). Tip başlıkları (Tip 300…) ve λD değerleri tabloya bağlanır.
- 3 kart dönüştü (çatı şiltesi, ara bölme, manto taşyünü) — kodlu levha tabloları (kalınlık × genişlik × uzunluk, m²/palet, λD).
  Yangın sınıfı yalnız sayfa tek aileyse yazıldı. Boru ve Foamboard XPS tabloları yan çevrili + aynı tabloda USD fiyat → alınmadı;
  boru kılıfı, Maxibord XPS, Terrawool kartları aynı. ÜRÜN KATALOGLARI/İZOCAM.pdf 2021 sürümü (yalnız görsel kaynağı).

## Fawori notları (F6.4l)
- fawori-parse.py (scratchpad): başlık (Semibold 10–12.5 pt, x<80) + açıklama (x 100–240, 7 pt) + Ambalaj sütunu + Boyanabilir Alan
  (aynı satır) + inceltme; MIX-1/2/3 (fiyat) okunmaz. Silikonlu Mat → İç Cephe, Extra Tavan → Tavan, Astarlar → Astar & Macunlar;
  yeni: Dış Cephe, Sentetik-Vernik-Yol Çizgi; Optimix tabloya döndü (s.18–22 elle, paket hesabıyla).
- ALINMADI: 3 antibakteriyel ürün (Sağlık Bakanlığı kararı, sadece 31.07.2025 öncesi stok), Premium Silikonlu Dış Cephe ve Beyaz EPS
  ("siparişe açılma tarihi duyurulacak"), yıldızlı (siparişe bağlı) kalınlık/boylar, s.26 satıştan kaldırılanlar, sprey ve fırça/rulo.
- Görseller fawori.com (cloudinary FAWORI/ — sayfadaki ortak "yol çizgi boyası" görseli ürünün kendisi DEĞİL, adla seç).

## Baumit notları (F6.4s)
- Ürün kataloğu FİYATSIZ; metin dosyasında fiyat filtresi teknik değerleri silmişti (0,08 N/mm², λ 0,031…) → baumit-parse.py (scratchpad)
  doğrudan PDF'ten okur (TL/₺ satırları yine atılır). Ad = büyük punto (≥25), alt başlık = hemen üstteki 12 punto. Çıktı
  .katalog-calisma/baumit/urunler.json (70 ürün: ad, alt, tanım, avantaj, teknik{anahtar: değer}).
- s1: 13 aile kartı (baumit-*-...): satır = ürün + ambalaj (palet bilgisi atıldı) + alt başlık + tanımın ilk cümlesi + tüketim/λ.
  Aksesuar kartı s.41–42 tablolarından elle yazıldı. Görseller: katalogdaki ~300 px kova/torba görselleri (4× büyütüldü) +
  baumit.com.tr/files/tr/product_images (Klima, PlanoFix, B20); levha, aksesuar, iç astar ve su yalıtımı kartlarında mağaza kartının görseli kullanıldı.
- s2: 18 mağaza kartı → ilgili_urunler'in başına aile kartı; katalogda karşılığı olan 13 karta "## Baumit kataloğundaki teknik
  değerler" bölümü (sınıf, renk, tüketim, su oranı, kap ömrü, ambalaj…) ve eksikse sarfiyat / ısıl iletkenlik / yangın sınıfı anahtarı.
  Mevcut değerlere dokunulmadı. Katalogda yok: Flexo, Ionit Finish, All in Beton, Nivello Uno (katalogdaki Nivello Quattro farklı ürün), aksesuar.
  **Fark:** Flex Uni kartında C2TE (baumit.com.tr), katalogda C2T S1 → mağazadaki torbadan kontrol edilmeli.
  Katalogda DuoContact/DuoFix/ProContact sayfalarındaki değerler birebir aynı (katalog şablonu); kaynağa sadık kalındı.

## Filli notları (F6.4k)
- Liste broşür düzeninde, ürün kodu yok → filli-parse.py (scratchpad): büyük başlık (+ 2. satır) + alt başlık + "·" özellikler + *inceltme/sarfiyat
  notları + "Ambalaj" sütunu (TL/RG sütunları okunmaz). Çıktı .katalog-calisma/filli-boya/bloklar.json. Satır = ürün + ambalajlar + açıklama.
- k1: Momento Max → İç Cephe Boyaları, Betakril Tavan → Tavan Boyaları, Nucleus → Nucleus serisi, Aqusto Silan → Aqusto & Betakril
  (teknik_ozellikler/olculer silindi; "Üreticinin belirttikleri (ürün)" başlığı). Yeni: iç cephe astar & macun, Filox, Woodmaxx, sentetik & metal.
  Kapatan, Panzer Astar, Yol Çizgi tek satırla. Görseller filliboya.com/uploads (ürün sayfası: urunler.xml site haritası).
- k2: filli-parse'a paragraf (açıklama) + renk notu eklendi; Dalmaçyalı levha/dübel/file/profil tablolarında başlık satırı ürün adının
  üstünde → dalm-tablo.py ile okundu, satırlar paket hesabıyla doğrulanarak elle yazıldı (ör. köşe profili 50 × 2,5 m = 125 m).
  Levhalarda yıldızlı (siparişe bağlı) kalınlıklar alınmadı. Sutut kartı → Su Yalıtım Ürünleri (kategori su-yalitimi-kimyasal'a taşındı);
  dübel kartı → Dalmaçyalı Dübel, File & Profiller. Yeni: fayans yapıştırıcı & derz, hazır harç & katkılar, Dalmaçyalı levhalar,
  Dalmaçyalı yapıştırıcı-sıva-kaplama. Görseller filliboya.com/uploads + dalmacyali.com.tr (cloudinary). Dübel görseli üretici
  etiketi bindirmeli → alınmadı. Expert, Fil-Fix, rulo/fırça ALINMAZ (kullanıcı: mağazada yok).

## Yeni ürün katalogları (F6.3b, 2026-11-28)
- kataloglar/ÜRÜN KATALOGLARI/ (27 PDF) → `npm run katalog:cikar -- urun-kataloglari` (3,5 dk). Çıktı .katalog-calisma/<marka>/<katalog>/.
- Eski sürümler (yalnız görsel kaynağı, içerik güncel listeden): eca/aksesuar-2021, armatur-2021, teknik-2021; aryak/armatur-2021;
  serel/seramik-saglik-2021; kas/fiyat-listesi-2021; poelsan/katalog-2021; samir/samir-banyo.
- İlk kataloglar: baumit/urun-katalogu, marshall/fiyat-listesi-2018, mesa/mesa + teknik (taranmış), onduline/onduline-1..3 (taranmış),
  yurtbay/katalog-2018, izocam/urun-katalogu, istanbul-firca/katalog-2019, aky/urun-katalogu, firat/genel-urun-katalogu,
  p100-ek-parca (taranmış), ust-yapi-2022, tunel-tipi, eca/banyo-dolabi (taranmış).
- Candan (yeni marka, kullanıcı): mağazada boru makası, kaynak makinesi paftaları ve CM serisi (CM 01/02/03 set/tek) PPRC boru
  kaynak makineleri var → F6.4x. candan/fiyat-listesi-2020: kaynak makineleri, boru makasları, test pompası, tesisat, flatör, regülatör.
- Nesil Vana, Tellioğlu, ECA banyo dolabı (F6.4z, kullanıcı 2026-12-03): EKLENMEZ. Nesil Vana = şebeke/sanayi döküm vanaları, satılmıyor.
  Tellioğlu marka olarak açılmaz, Trapez Saç + Trapez Aksesuarları kartları markasız kalır. "ECA BANYO DOL" = Serel Banyo Mobilyaları 2021
  (Rita, Moon, Diana, Purity, Hera…); güncel eca.com.tr/yapi altında banyo mobilyası yok.
- aky/urun-katalogu s.1'de çalışanların kişisel telefon/e-postası var → .katalog-calisma'da kalır, depoya/siteye ASLA girmez.

## Sika notları (F6.4j)
- Kaynak fiyat listesi (Şubat 2026): sika-tablo.py (scratchpad) sütun konumuyla okur; "Birim" (€/kg) ve sağı okunmaz. Kod 8–9 hane.
- 10 mevcut kart kod tablosuyla seri kartına döndü (adresler aynı; eski tek ürünlük `olculer` silindi, "Üreticinin belirttikleri" başlığına ürün adı eklendi).
  sika-floor-3 (SynTop görseli) ve sika-anchorfix-s1 (AnchorFix-1 görseli) artık kartın kapsamında → geçici listeden çıktı. SikaBond 181 listede yok, değişmedi.
- 6 yeni kart: çimento esaslı (SikaTop Seal), likit çatı & teras, bitüm esaslı, ıslak hacim bantları, SikaCeram yapıştırıcı, SikaCeram derz.
  Görseller tur.sika.com ürün sayfalarındaki resmi TR ambalaj fotoğrafları (tur.sika.com/tr/products.sitemap.xml + yapi.sitemap.xml ürün listesi).
  **sika-islak-hacim-su-yalitim-bantlari görselsiz** (SealTape/Sealing Membrane için resmi görsel yok) → F6.4q/F6.5.
- Alınmadı: IBC/varil katkılar, püskürtme beton, enjeksiyon, sıcak PUA, epoksi/PU zemin, proof örtüler, PVC bantlar, koruyucu kaplama, tamir harcı/grout, SikaWall.

## Logo notları (F3.10)
- Logolar `src/assets/markalar/<slug>.svg|webp`, marka yaml'ında `logo` + `logo_kaynak_url`. SVG olduğu gibi kopyalanır →
  indirmeden önce `<script|onload|javascript:|foreignObject` kontrolü yap. Kontrol aracı (kontakt.cjs) SVG'yi atlıyor → sharp ile
  density:200 render edip bak.
- F3.10a: ECA+Serel ortak SVG'si (eca.com.tr/storage/logo/eca-kurumsal-logo-2026.svg) ikiye bölünüp PNG→WebP yapıldı. Güral Vit
  logosu sayfaya gömülü SVG (renk CSS'ten: .cls-3 → #c32126 işlendi). Güral Seramik sadece beyaz logo veriyor → negate ile koyu.
  Sika: sika.scene7.com/is/image/sika/Sika_NoClaim_pos_rgb_mobile?wid=800&fmt=png-alpha. Marshall resmi logosu kare (küçük görünür).
  KAS: kas.com.tr artık Cloudflare doğrulaması ("Just a moment") → atlanmadı. Weber: tüm siteler bot doğrulamalı.

- F3.10b: İzeltaş (svg), Mesa (panel.mesateknik.com — sadece http), Dömark (edomark.com/image/catalog/logo-colored.png), Samir
  (/logo.png), Stina, UKS (uksyapi.com /storage/app/media/uks_153-52%20black.png — küçük), Selsil, KL Pro (kalemakina.com
  ticimax /Uploads/Marka/kl-pro-2.png), Beybi (logo-black.svg), Sumak (SUMAK-LOGO.pdf → pymupdf 300 dpi → alt yarı "Suyun kalbi"),
  Poelsan (sadece beyaz logo → beyaz pikseller antrasite, turuncu artı korundu). Bulunamayan: Knipex (Commons'ta PD SVG var:
  File:Knipex-Logo.svg — upload.wikimedia "Too many requests"), BTM/MBT (ceytes.com.tr bayi logoları 120 px — çok küçük),
  Gezer ve Çukurova (resmi site bulunamadı), KAS (Cloudflare), Weber (bot doğrulaması), Master (resmi site yok).

- F3.10c: Visam (/images/Logo.png), Teknopomp (cropped-tekno-logo2-1.png; "pomp" beyazdı → lacivert 40,49,109 boyandı),
  Yuma (yumakilit.com, 125 px), Yapar → Yaparlar'ın YPR ürün logosu (ypr_logo.svg), Wonder (wondertools.com.tr), Türkoğlu
  (turkogluvana.com). Akyüzler ana sayfasında AKY, Yuma, YKR, Yaparlar, Knipex, Gezer, Master logoları var ama 25–43 px → kullanılmadı.
- F6.9b: 14 logo daha. Knipex (Commons SVG), Genç (gencboya.com.tr SVG), KAS, Aryak (armusluk.com.tr), BTM (btm.co), Gezer (gezer.com),
  Foma (katalog PDF; sitedeki SVG beyaz), Baykara (katalog PDF), Dekor + İstanbul Fırça + Tesay (kendi katalog PDF'leri), AKY/Master/Yakar
  (Akyüzler). Resmi siteler: foma.com.tr, baykarakelepce.com, gencboya.com.tr, gezer.com (gezer.com.tr BAŞKA firma), dekortools.com.
  kbs.com.tr, sarayli.com.tr, yakar.com.tr başka firmalar. MBT için bulunan logonun aynı firma olduğu doğrulanamadı → eklenmedi.
  Logosuz kalan 7: Çukurova, Hazal, KBS, MBT, Samtel, Saraylı, Weber.
- Selam logosu (F6.9a): `src/assets/marka/selam-logo.png` (açık zemin) ve `selam-logo-acik.png` (koyu zemin: footer, PDF arka kapak).

## Öneriler
- (Plana eklenmesi önerilen fikirler. Kullanıcı onaylarsa PLAN.md'ye taşınır.)
- PDF katalogda bazı sayfaların altı boş (kart satırı sığmayınca yeni sayfaya geçiyor; 35 ürün = 16 sayfa).
  inline-block denemesi daha kötü oldu (18 sayfa) → grid kaldı. İleride: kart görselini küçült (16:9 → 2:1), teknik tabloyu
  4 satıra indir ya da kategori başına 3 sütun dene.

## Oturum günlüğü
| Tarih | Görev | Sonuç | Commit |
|---|---|---|---|
| 2026-11-14 | Başlangıç dosyaları | Beyin takımı hazırladı | — |
| 2026-11-14 | F0.1 Ortam kontrolü | Node/npm/git var; gh yok | F0.2 ile birlikte |
| 2026-11-14 | F0.2 Depo | Kişisel hesapta depo (K9 güncellendi), klasörler düzeltildi, ilk commit | F0.2 |
| 2026-11-14 | F1.1 Astro + Tailwind | Kurulum, "Yakında" sayfası; dev + build çalışıyor | F1.1 |
| 2026-11-14 | F1.2 GitHub Pages | Actions ile otomatik yayın; site açılıyor, kırık link yok | F1.2 |
| 2026-11-14 | F1.3 İçerik şeması | 6 koleksiyon, referans/slug doğrulaması, yayinda gizleme, ICERIK-SEMASI.md | F1.3 |
| 2026-11-14 | F1.4 Örnek veri | 15 kategori, 2 marka, 6 TASLAK ürün; liste + detay sayfası; 0 kırık link | F1.4 |
| 2026-11-14 | F1.5a Görsel araçları | gorsel:hazirla, gorsel:rapor, yer tutucu bileşen | F1.5a |
| 2026-11-14 | F1.5b Görseller | 6 ürün (8 görsel) + 2 logo, resmi siteler; küçük ama kullanıcı onayladı | F1.5b |
| 2026-11-14 | F1.5c Büyütme/arka plan | Real-ESRGAN kabul (8 görsel büyütüldü, `--buyut`), rembg red; K14 | F1.5c |
| 2026-11-15 | F1.6 Panel | Sveltia /admin, token girişi, 2 canlı test; stok/URL kapatıldı | F1.6 |
| 2026-11-15 | F1.7 Panel kılavuzu | docs/PANEL-KULLANIMI.md yazıldı, kullanıcı onayladı | F1.7 |
| 2026-11-15 | F2.1 Tasarım sistemi | Renkler logodan, Barlow, Lucide ikonlar, 10 bileşen, /stil-rehberi; kullanıcı onayladı | F2.1 |
| 2026-11-15 | F2.2 Ana sayfa | K12 sırası; kategori kartları (görsel/ikon), marka şeridi, öne çıkanlar, mağazalar; 360 px taşma yok, 104 link kırıksız | F2.2 |
| 2026-11-15 | F2.3 Kategori sayfası | 15 sayfa, alt kategoriler, marka grupları, JS filtre (6 senaryo test), 259 link kırıksız | F2.3 |
| 2026-11-15 | F2.4 Ürün detay | Galeri + tam ekran (PhotoSwipe), kart tipine göre vurgu, 3 tip test edildi, 360 px taşma yok | F2.4 |
| 2026-11-15 | F2.5 Marka sayfaları | Liste + detay, Markdown tanıtım, kategoriye göre gruplu; menü/şerit/rozet linkleri; 397 link kırıksız | F2.5 |
| 2026-11-15 | F2.6 Karşılaştırma | Otomatik tablo (2+ teknikli ürün), sabit özellik sütunu, kategori/ürün linkleri; test edildi | F2.6 |
| 2026-11-15 | F2.7 Arama | Pagefind + kendi arayüz, görselli sonuçlar, Türkçe karakter testi ✓, tüm arama linkleri /ara | F2.7 |
| 2026-11-15 | F2.8 İletişim | /iletisim, şube kartları, yol tarifi, tel linkleri, JSON-LD; 360 px taşma yok | F2.8 |
| 2026-11-15 | F2.9 Kalite turu | Lighthouse 98–100/100/100/100, favicon, OG, sitemap, 404, kontrast; taşma yok | F2.9 |
| 2026-11-16 | F3.1 + F3.2 (yarım) | İçe aktarıcı; Paket 001 içeride (35 kart); 8 ürün + 4 kategori görseli; 21 ürün görselsiz | WIP F3.2 |
| 2026-11-16 | F3.2 (yarım) | 10 Baumit görseli; 8 kart mağaza fotoğrafı bekliyor; --buyut alfa hatası düzeltildi | WIP F3.2 |
| 2026-11-16 | F3.2 kapandı | 24/35 ürün görselli; kalan 11 görsel kullanıcıya bırakıldı | F3.2 |
| 2026-11-16 | F4.2 QR etiketleri | /qr, kategori bazlı A4 etiket sayfaları; QR okuma + PDF baskı testi ✓ | F4.2 |
| 2026-11-16 | F4.3 PDF katalog | /katalog-yazdir + katalog:pdf + Actions'ta otomatik PDF; indir linkleri | F4.3 |
| 2026-11-16 | F4.4 atlandı | Kullanıcı kararı: WhatsApp şimdilik yok | — |
| 2026-11-17 | Paketler 002–006 | 5 paket içe aktarıldı (154 yeni kart), build 0 hata; görseller bekliyor | F3.3–F3.7 |
| 2026-11-17 | F3.8 Paket 007 | Hırdavat 25 kart + 3 elle düzeltme; KATALOG-YAPISI siteden üretildi; 214 kart | F3.8 |
| 2026-11-17 | /gorsel eksikler (1) | 10 ECA/Serel ürün görseli; 34/214 görselli | gorsel |
| 2026-11-17 | /gorsel eksikler (2) | 10 ürün görseli (ECA 9 + KAS basınç düşürücü); 44/214 görselli | gorsel |
| 2026-11-17 | /gorsel eksikler (3) | 9 ürün (KAS 7 + Serel 2); 53/214 görselli; 4 kart resmi görselsiz | gorsel |
| 2026-11-17 | /gorsel eksikler (4) | 11 ürün (Filli 9 + KAS 2); 64/214 görselli; Sika sitesinde ürün görseli yok | gorsel |
| 2026-11-17 | /gorsel eksikler (5) | 10 ürün (Fawori 5 + Marshall 5); 74/214 görselli; Akrikor görseli çok küçük | gorsel |
| 2026-11-17 | /gorsel eksikler (6) | 6 ürün (İzocam 4 + Onduline membran + Fawori Optimix), çoğu K14 büyütme; 80/214; Güral indirilemedi | gorsel |
| 2026-11-17 | /gorsel eksikler (7) | 8 ürün (Yurtbay 5 mekân + İzeltaş 3); 88/214; Weber/BTM erişilemedi | gorsel |
| 2026-11-17 | /gorsel eksikler (8) | 3 ürün (Baymak hidrofor, Kale asma kilit, Orka dolap); 91/214; kaynaklı kartlar bitti, kalanlar zor/kaynaksız | gorsel |
| 2026-11-17 | /gorsel eksikler (9) | K15 kaynak genişletme kararı; 6 ürün küçük marka sitelerinden (Poelsan, Sumak, Selsil, KL, Samir 2); 97/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (10) | Akyüzler Nalburiye dizini (961 ürün) çıkarıldı; 8 hırdavat kartı; 105/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (11) | Akyüzler dizininden 8 hırdavat kartı daha; 113/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (12) | Akyüzler dizininden 8 kart (Master ürünleri ağırlıklı); 121/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (13) | Pakkens manometre + pirinç ek parça; 123/214; internet kaynakları büyük ölçüde tükendi | gorsel |
| 2026-11-17 | /gorsel eksikler (14) | Kurallar gevşetildi; Trakya Döküm + Akyüzler + satıcı siteleri: 9 kart; 132/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (15) | Gevşek kuralla 9 kart (kesici disk, matkap, flatör, XPS, Terrawool, KAS eviye, iç takım, klozet kapağı, karıştırıcı); 141/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (16) | Sika Boom + SikaSwell + rögar (kırpılarak); 144/214; Sika siteleri ambalaj fotoğrafı vermiyor | gorsel |
| 2026-11-17 | /gorsel eksikler (17) | Akyüzler 4 kart + dübel (Commons) + kalıp yağı görseli Master ile değişti; 149/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (18) | 7 kart (sifon, batarya yedek, diğer marka aksesuar/musluk/duş/batarya, boru anahtarı); 156/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (19) | 6 kart (seviye sistemi, köşe profili, iskele kelepçesi, Onduline mahya/bant/astar); 162/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (20) | 3 kart (panç, Çukurova/Fondaline, UKS şıngıl); 165/214 | gorsel |
| 2026-11-17 | /gorsel eksikler (21) | 9 kart (Sika 6, yangın tüpü/dolap, trapez saç, tiner); 174/214 | gorsel |
| 2026-11-18 | /gorsel eksikler (22) | 8 kart (Sika 3, Weber 2, Güral klozet/lavabo/seramik); 182/214 | gorsel |
| 2026-11-18 | /gorsel eksikler (23) | 7 kart (Dömark 2, yer süzgeci, Mesa 2, Dalmaçyalı dübel, su sayacı); 189/214 | gorsel |
| 2026-11-18 | /gorsel eksikler (24) | Paket 001'in 11 kartı (Fırat 6, Baumit 5); 200/214 | gorsel |
| 2026-11-18 | /gorsel eksikler (25) | 7 kart (yerden ısıtma aks., Marshall 2, BTM 2, patent dirsek, kombi seti); 207/214 | gorsel |
| 2026-11-18 | /gorsel eksikler (26) | 5 kart (MBT P303, BTM DryRoof, bahçe teli, çatı-yalıtım, Samir duşakabin); 212/214 | gorsel |
| 2026-11-19 | F6.1 | Katalog incelemesi (KATALOG-INCELEME.md), K16/K17, yeni yapı tasarımı onaylandı (YENI-YAPI.md); Faz 6 planı | F6.1 |
| 2026-11-19 | F6.2a | 17 ana ürün grubu (Banyo dağıtıldı, Vanalar/Bağlantı ayrıldı, Fırça-Rulo yeni); 46 kart taşındı; 9 eski kategori adresi yönlendirildi | F6.2a |
| 2026-11-19 | F6.2b | Şema: `modeller` (kod/ad/ölçü/açıklama/görsel), kart_tipi `seri`, marka `one_cikan_gorsel`; panel (Sveltia şemasına göre geçerli); 52 markaya K17 sırası | F6.2b |
| 2026-11-19 | F6.2c | Menü: Markalar → Ürün Grupları (/urunler); ana sayfada marka vitrini üstte; Ürün Grupları ve marka sayfasında grup kısayolları; marka büyük görseli; seri sayfasında model tablosu (mobilde ölçü ad altında) | F6.2c |
| 2026-11-19 | F6.3 | Katalog çıkarma aracı `npm run katalog:cikar` (PyMuPDF yerel): 23 katalog → `.katalog-calisma/` fiyatsız metin + gömülü görseller + OZET; fiyat kontrolü temiz | F6.3 |
| 2026-11-19 | F6.4a1 | ECA: Armatür › Batarya Serileri grubu + 9 seri kartı (Life, Tiera, Luna, Nita, Dalia, Dream, Lia, Niobe, Spylos; 238 model satırı, kodlu, renk kodları), katalog görselleri (24, 4× büyütülmüş); eski lavabo/banyo kartları yönlendirildi; katalog:cikar fiyat sütunu konumdan atılıyor | F6.4a1 |
| 2026-11-19 | F6.4a2 | ECA diğer armatür: 9 kart (özel mutfak, termostatik, fotoselli+zaman ayarlı, küvet, el duşu, duş kolonu/tepe duşu, ara musluk, musluk+klozet bataryası, sifon+uzatma; 180 model satırı), 19 katalog görseli | F6.4a2 |
| 2026-11-19 | F6.4a1 ek | Icon ve Royal seri kartları eklendi (kullanıcı: mağazada var); 40 model satırı, 6 katalog görseli | F6.4a1 |
| 2026-11-19 | F6.4a3 | ECA teknik: 13 kart (termostatik/radyatör vanaları, hava atıcı, emniyet, yerden ısıtma kollektör + kontrol, doğalgaz/su küresel, şiber-stop-kosva, çekvalf, flatör, filtre, basınç düşürücü; 337 model satırı), 27 katalog görseli | F6.4a3 |
| 2026-11-20 | F6.4b | Serel tür bazında 11 kart: asma / BTW klozet, tezgah üstü / duvar-tezgah altı lavabo, kapak, pisuvar, engelli-çocuk, gömme rezervuar, kumanda paneli, iç takım, banyo aksesuarı (ECA→Serel, 4 seri); 188 model satırı, 24 katalog görseli | F6.4b |
| 2026-11-20 | F6.4c | Yeni markalar: Aryak (7 seri kartı + el duşu, duş kolonu/başlık, musluk/ara kesme, sifon; 114 model) ve Borel (yerden ısıtma boruları, 8 kod, logo + büyük görsel); 34 katalog görseli | F6.4c |
| 2026-11-20 | F6.4d1 | KAS tesisat 11 kart (gaz/su küresel, radyatör-termostatik, filtreli-bahçe musluk, çekvalf-flatör-basınç düşürücü, şiber-stop-filtre, rakor-nipel, yerden ısıtma kollektör + kontrol, doğalgaz flex, su-fancoil flex; 497 model), 27 görsel; 7 ortak kart kaldırıldı/yönlendirildi, 6 ortak kart sadeleşti | F6.4d1 |
| 2026-11-20 | F6.4d2 | KAS armatür 9 kart: Antoryum, Raflesya, Lilyum, Arnika serileri; ankastre duş setleri; duş setleri & tepe duşları; musluklar & taharet; ankastre ara musluklar; armatür yedek parçaları (213 model), 26 görsel; eski 3 tür kartı yönlendirildi | F6.4d2 |
| 2026-11-20 | F6.4e | Fırat: 18 kart kodlu tabloya döndü (1210+ satır: kod, çap, et kalınlığı, diş, ambalaj) + yeni Fırat Hortumlar ve Fırat Metal Küresel Vanalar (firat.com görselleri) | F6.4e |
| 2026-11-20 | F6.4f | Poelsan tesisat: kaplin kartı (mavi+yeşil seri, 647 satır) kodlu tabloya döndü; yeni Priz Kolyeler (504) ve Elektrofüzyon & Spigot (183); OCR ile okundu, metin katmanıyla doğrulandı; poelsan.com görselleri | F6.4f |
| 2026-11-20 | F6.4g | Sumak 6 kart: drenaj, foseptik, temiz su & derin kuyu dalgıç (dalgic-pompalar dönüştü), santrifüj, hidrofor (ortak karttan ayrıldı), genleşme tankı; 628 model, 16 katalog görseli | F6.4g |
| 2026-11-20 | F6.4h | Orka: 5 banyo dolabı koleksiyon kartı (Amorf, Rate, Only, Karma, Thermold; 224 takım), Boy & Çamaşır Makinesi Dolapları (17), Aynalar (62, kodlu); 12 görsel | F6.4h |
| 2026-11-28 | F6.4i | Samir 6 kart: Gold (38) ve Elit (34) banyo dolapları, Klasik seri + boy dolapları + 31 LED ayna, Duşakabinler (73 model, 19 seri), Duş Tekneleri (15), Küvetler (6); ortak duş teknesi kartı Stina'ya kaldı; 13 katalog görseli | F6.4i |
| 2026-11-28 | F6.4j | Sika: 10 kart kod tablosuyla (Separol, Antisol, AnchorFix, hızlı priz, SikaSwell, Sikafloor, mastik…) + 6 yeni kart (çimento esaslı, likit çatı, bitüm, ıslak hacim bant, SikaCeram yapıştırıcı ve derz); 195 satır; tur.sika.com görselleri. Kullanıcı ÜRÜN KATALOGLARI klasörü ekledi → F6.3b | F6.4j |
| 2026-11-28 | F6.3b | ÜRÜN KATALOGLARI (27 PDF) çıkarıldı; katalog-cikar alt klasör + 27 desen; eski sürümler görsel kaynağı (F6.5); yeni alt görevler: Baumit, Marshall, Onduline, Yurtbay, Akyüz, Candan, sorulacaklar (Nesil, Tellioğlu) | F6.3b |
| 2026-11-28 | F6.4k1 | Filli boyaları 9 kart: iç cephe (16), tavan (2), iç cephe astar & macun (7), Nucleus (3), Aqusto & Betakril (12), Filox (5), Woodmaxx (13), sentetik & metal (12), yol çizgi; ambalajlar + üretici açıklamaları; 9 filliboya.com görseli | F6.4k1 |
| 2026-11-28 | F6.4k2 | Filli yapı kimyasalları: fayans yapıştırıcı & derz (5), su yalıtımı (8, Sutut kartı), hazır harç & katkı (5), Bepermo; Dalmaçyalı levhalar (5), yapıştırıcı-sıva-kaplama (22), dübel-file-profil (17); 12 resmi görsel | F6.4k2 |
| 2026-11-28 | F6.4s1 | Baumit 13 aile kartı: mantolama harçları (8), levhalar (4), file-dübel-profil (27), cephe astarı (3), dekoratif kaplama (10), cephe boyası (4), Klima (4), sıva & alçı (11), sıva-zemin astarı (5), karo yapıştırıcı (7), su yalıtımı (3), şap (3), örgü-tamir-beton (5); 16 görsel | F6.4s1 |
| 2026-11-28 | F6.4s2 | Baumit 18 mağaza kartı aile kartlarına bağlandı; 13 karta katalog teknik değerleri bölümü + eksik sarfiyat/λ/yangın anahtarları; Flex Uni sınıf farkı kullanıcıya soruldu | F6.4s2 |
| 2026-11-28 | F6.4l | Fawori 6 kart: iç cephe (7), tavan (2), astar & macun (8), dış cephe (7), sentetik-vernik-yol çizgi (8), Optimix (17); Antipas, Panel Kapı tek satır; satıştan kalkan/henüz açılmayanlar alınmadı; 4 fawori.com görseli | F6.4l |
| 2026-11-28 | F6.4m | İzocam 3 kart kodlu tabloya döndü: camyünü çatı şilteleri (25), taşyünü ara bölme & bina levhaları (60), dış cephe & mantolama levhaları (60) | F6.4m |
| 2026-11-28 | F6.4n | İzeltaş 4 kart (kodlu): pense-yan keski-kargaburun-kerpeten (67), kontrol kalemleri (5), kurbağacık (6), çekiç-keser-keskiler (49); 10 katalog görseli | F6.4n |
| 2026-11-28 | F6.4o | Dekor 4 kart (ıspatula 114, mala-tarak 322, metre-terazi 36, iş ayakkabısı 89) + İstanbul Fırça yeni marka 2 kart (boya fırçası 90, temizlik 129); 12 katalog görseli | F6.4o |
| 2026-11-28 | F6.4p | Tesay Bu yeni marka 3 kart (OCR, fiyat sütunu kırpılarak): fayans & bordür (320), merdiven-geçiş-süpürgelik (102), alçı/sıva köşe (55); 5 tesay.com.tr görseli; Işık yok | F6.4p |
| 2026-11-28 | F6.4t | Marshall 7 kart: 2018 listesinden güncel sitede de olan 22 ürün (iç cephe 7, dış cephe 4, astar 4, enamel 3, tavan, tiner, Fit 2); 12 eski ürün alınmadı | F6.4t |
| 2026-11-28 | F6.4u | Onduline: Ondulikit 7 satır, Bituline 25 kod, mahya/aksesuar 6 satır tabloları; yeni Onduline HR çatı levhası kartı (3 görsel) | F6.4u |
| 2026-11-30 | F6.4v | Yurtbay 2018 kataloğu: güncel sitede olan 91 seri 5 marka-türü kartına tablo (ahşap 12, mermer 15, taş & beton 30, duvar 27, metro/küçük format 7); 6 eski seri alınmadı | F6.4v |
| 2026-11-30 | F6.4w1 | Akyüz kataloğu: 6 hırdavat kartına mağazadaki ürünlerin tablosu (eldiven 5, ayakkabı/çizme 6, kemer/yağmurluk/perde 4, ölçüm 4, sprey/yapıştırıcı 4, sprey boya 1); F6.4w iki alt göreve bölündü | F6.4w1 |
| 2026-11-30 | F6.4w2 | Akyüz kataloğu: 13 hırdavat kartına mağazadaki ürünlerin tablosu (paspayı 5, kesiciler 4, zımpara 3, tie-rot 3…); F6.4w tamam | F6.4w2 |
| 2026-11-30 | F6.4x | Candan yeni marka + logo; 3 kart (PPRC kaynak makineleri 13 model, kaynak paftaları 14, plastik boru makası 2), 6 resmi görsel | F6.4x |
| 2026-11-30 | F6.4q | Görselsiz 6 karttan 3'ü resmi sitelerden görsellendi (Visam ara kesme 3, Visam iç takım+kapak 2, Türkoğlu yangın 2); Stina tekne, Sika bant, Baykara kelepçe → mağaza fotoğrafı | F6.4q |
| 2026-11-30 | F6.4r | Mesa: şifreli katalog yazı tipi çözüldü; banyo aksesuarlarına 66 satır kod tablosu (6 seri + titan set); yer süzgeçleri kartı Mesa markasına (Arte MTS 515/517) | F6.4r |
| 2026-11-30 | F6.6a | PDF yeni düzen: kendi sayfalayıcı, marka açılışları sol sayfada, üst şerit/sekme/sayfa no, bölünen kod tabloları; üç sürüm (tam/kısa/vitrin, K18), küçük markalar "Diğer Markalarımız" | F6.6a |
| 2026-11-30 | F6.6b | PDF cila: yeni kapak (mozaik + marka logoları) ve arka kapak (ürün grupları, mağazalar, QR); daha sıkı ürün blokları (tam 272 / kısa 176 / vitrin 130 s); footer ve Ürünler sayfasında üç PDF bağlantısı | F6.6b |
| 2026-11-30 | F6.5a | Yanlış marka görselleri: Mesa Arte süzgeç (2, kırpıldı), UKS Winroof şıngıl (3), Master panç (3); Foma, Hazal, Fırat kombi, sifon kartlarından başka marka görselleri kaldırıldı (mağaza fotoğrafı bekliyor) | F6.5a |
| 2026-11-30 | F6.5b | Satıcı görselleri → resmi: Güral Jade klozet (2) + Arya lavabo, Marshall tiner + Protect, BTM BTR 200 / Ekobit / Elasto Dry Roof | F6.5b |
| 2026-11-30 | F6.5c | Eski kataloglar tarandı: Serel klozet kapakları → resmi Irmak Slim / Pelin Slim (K14); diğerlerinde daha iyi görsel yok (mağaza fotoğrafı listesi); F6.5 tamam | F6.5c |
| 2026-11-30 | F6.5d | Kullanıcı turu: Gediz mavi çizgili, SikaBond-181 Sika TR ambalajı; MonoPlug ve Tinerler yanlış ürün görselleri kaldırıldı; Fırat + Sika tüm kartlar kontrol | F6.5d |
| 2026-11-30 | F6.5e | Görsel turu: 281 kartın ana görseli kontrol edildi; Sprey Boyalar Napron → Master (Akyüz kataloğu) | F6.5e |
| 2026-11-30 | F6.7a | Marka belgeleri: şema + panel + marka sayfası; 7 markaya 75 belge (süresi geçmiş 17 belge konmadı) | F6.7a |
| 2026-11-30 | F6.7a düzeltme | Kullanıcı: süresi geçmişler de olsun (K19) → 20 belge eklendi, toplam 95; gizleme kaldırıldı | F6.7a |
| 2026-11-30 | F6.7b | Yapı/tesisat markaları: 10 markaya 87 belge (Onduline, UKS, BTM, MBT, Poelsan, Sumak, Teknopomp, Türkoğlu, Tesay, Candan) | F6.7b |
| 2026-11-30 | F6.7c | Banyo/hırdavat: 10 markaya 38 belge (Orka, Yurtbay, Kale Kilit, Knipex + 6 belge sayfası); Weber ve KAS'a belge sayfası linki | F6.7c |
| 2026-12-03 | F6.4z | Askıdaki 3 katalog incelendi, kullanıcı kararıyla hiçbiri eklenmedi (Nesil Vana satılmıyor; Tellioğlu marka açılmaz; banyo dolabı = Serel 2021, satıştan kalkmış). F6.4 tamam | F6.4z |
| 2026-12-03 | F6.7 düzeltme | Kullanıcı: belge listesi marka sayfasında kötü görünüyordu → tek "Belgeler ve sertifikalar (N)" linki + ayrı /markalar/<slug>/belgeler sayfası (yönetim sistemi / ürün / garanti / diğer grupları); yalnız belge sayfası linki olan markada link doğrudan üreticiye | F6.7 |
| 2026-12-03 | F6.7d | Belgesiz markalar yeniden tarandı: İzeltaş 6 (yeni Kalite Kontrol sayfası, JPG), Bosch 4 ISO (bosch-pt.com), Filli Boya 4 EPD (filliboya.com/uploads); belge sayfasına EPD grubu | F6.7d |
| 2026-12-03 | F6.8a | Grup kartlarına birleşik resim (K20): kolaj alanı + UrunGorseli 2/3/4'lü düzen; 4 deneme kartı; 91 kart 10 oturuma bölündü (KOLAJ-LISTESI.md) | F6.8a |
| 2026-12-03 | F6.8b | 7 karta kolaj (cıvata/klemens, çivi, dübel, vida, bahçe aletleri, el arabası, hortum; 12 yeni görsel, Akyüzler; <800 px K14). Drenaj: Mesa görselleri yazılı → mağaza fotoğrafı; rögar ve bahçe teli kolaja uygun değil | F6.8b |
| 2026-12-03 | F6.8c | 3 karta kolaj (bantlar +ikaz +folyolu, boya yardımcıları +soba boyası, çatı yardımcı — mevcut 2 görsel). 5 kart kaynak yok (banyo aks. diğer, Mesa banyo aks., Foma, sprey, tiner); Mesa drenaj ürün görselleri de yazılı | F6.8c |
| 2026-12-03 | F6.8d | 4 karta kolaj (KBS çiroz +çiroz kilidi, çekiç-keser +Master çekiç, anahtarlar-kaynak +İzeltaş perçin tabancası, diğer nalburiye mevcut 2). Mano takım çantası (marka belirsiz) alınmadı; 6 kart kaynak yok/uygun değil | F6.8d |
| 2026-12-03 | F6.8e | 7 karta kolaj (ölçüm +çırpı +gönye +şakül, pense +Knipex kerpeten +lokma tornavida, kalıp yağı +derz dolgu; ayakkabı, eldiven, fırça-rulo, emniyet kemeri mevcut görsellerle). Merdiven (yazılı), gözlük (katalog ızgarası), yağmurluk (renk farklı) görselleri alınmadı | F6.8e |
| 2026-12-03 | F6.8f | 8 karta kolaj (paspayı, tie-rot, halat-makara, asma kilit, menteşe-sürgü yeni görsellerle; sıva profilleri, kelepçe-karabina, teller mevcutla). Aktel kümes teli (marka farklı) alınmadı; Güral Mare/Uno görselleri 404 | F6.8f |
| 2026-12-03 | F6.8g | 7 karta kolaj (+Türkoğlu PN16 küresel vana, +Master vinç, +ıspatula ve derz malası, +köpük tabancası; seramik kesme, Selsil yapıştırıcı, elektrikli aletler mevcutla). Güral lavabo ve patent dirsek kaynak yok; galvaniz F6.8a'da yapılmıştı | F6.8g |
| 2026-12-03 | F6.8h | 4 karta kolaj (+ECA krom havlupan, +Teknopomp hidrofor grubu; siyah boru ve Visam rezervuar mevcutla). KAS sitesi 403; 6 kart kaynak yok/uygun değil | F6.8h |
| 2026-12-03 | F6.8i | 6 karta kolaj: 5 Yurtbay seramik kartı (+12 seri mekân fotoğrafı, image.yurtbayseramik.com/mekan/mekan_1920/<SERI>_N.jpg) + su sayaçları. Yeni alan kolaj_doldur (mekân fotoğrafı hücreyi doldurur; şema, panel, ICERIK-SEMASI) | F6.8i |
| 2026-12-03 | F6.8j | 7 karta kolaj (ara kesme valfi, tesisatçı aletleri +İzeltaş boru makası, kesici diskler +Master sunta testeresi, Master panç +mermer pançı, seramik seviye, yangın +sprinkler (dalgicyangin), Dömark süzgeç). Zımpara ve batarya yedek parça tek görsel → yapılmadı. Toplam 57/91 | F6.8j |
| 2026-12-03 | F6.8k | Yer süzgeçleri & duş kanalları kartına kolaj: Mesa katalog kartlarından ürün kırpıldı (MTS 7100F fileli süzgeç, 9600 duş kanalı 50 cm; yazılar dışarıda, zemin beyazlatıldı). F6.8 tamamlandı: 58/91 | F6.8k |
| 2026-12-28 | F6.9 | Yeni Selam logosu (site, koyu footer, PDF arka kapak, paylaşım görseli); 14 marka logosu (kalan 7); görselsiz 9 kart görsellendi (Foma, Baykara, Genç, Sika SealTape/MonoPlug, Fırat kombi, sifon-kada, Stina, musluk) — görselsiz yayında kart kalmadı | F6.9 |
| 2026-11-18 | Ondulikit (kullanıcı fotoğrafı) + Güral aksesuar gizlendi | yayındaki tüm ürünler görselli | gorsel |
| 2026-11-18 | F3.9 | 7 ana kategoriye ürün görseli (Orka, Yurtbay, Filli Nucleus, İzeltaş pense, Baymak hidrofor, Fırat vanalar, İzocam); DURUM fotoğraf listesi temizlendi | F3.9 |
| 2026-11-18 | F3.10a | 15 marka logosu (ECA, Serel, Güral, Orka, Baymak, Filli, Kale Kilit, Sika, Yurtbay, Güral Seramik, Marshall, Bosch, Fawori, İzocam, Onduline); logosuz 35 | F3.10a |
| 2026-11-18 | F3.10b | 11 marka logosu (İzeltaş, Mesa, Dömark, Samir, Stina, UKS, Selsil, KL Pro, Beybi, Sumak, Poelsan); logosuz 24 | F3.10b |
| 2026-11-18 | F3.10c | 6 marka logosu (Visam, Teknopomp, Yuma, Yapar, Wonder, Türkoğlu); F3.10 kapandı, logosuz 18 | F3.10c |
