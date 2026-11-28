"""
Üretici kataloglarından çalışma malzemesi çıkarır (F6.3, K16).

    npm run katalog:cikar                 # tüm kataloglar
    npm run katalog:cikar -- eca serel    # sadece bu markalar
    npm run katalog:cikar -- urun-kataloglari   # sadece kataloglar/ÜRÜN KATALOGLARI/ (F6.3b)

Girdi : kataloglar/*.pdf            (gitignore — FİYAT İÇERİR, depoya girmez)
Çıktı : .katalog-calisma/<marka>/<katalog>/   (gitignore)
    metin/s-NNN.txt   sayfa metni — fiyat/TL/KDV/iskonto içeren satırlar ve fiyat biçimli sayılar ATILIR
    gorseller/        PDF'e gömülü görseller (sayfa görüntüsü değil → fiyat tablosu girmez), uzun kenar ≥ 300 px
    OZET.md           sayfa başlıkları, görsel listesi
Kullanım: F6.4'te marka marka seri listesi taslağı ve görsel seçimi için. Siteye/depoya FİYAT GİRMEZ.

Gereken araç (depoda yok, K14'teki Real-ESRGAN gibi kullanıcının bilgisayarında):
    %LOCALAPPDATA%\\selam-araclar\\pymupdf\\   ← PyMuPDF paketi (pip install --target <klasör> pymupdf)
Python 3.10+.
"""

import os
import re
import sys
import unicodedata

sys.stdout.reconfigure(encoding='utf-8')
ARAC = os.path.join(os.environ.get('LOCALAPPDATA', ''), 'selam-araclar', 'pymupdf')
sys.path.insert(0, ARAC)
try:
    import pymupdf
except ImportError:
    sys.exit(f'PyMuPDF bulunamadı: {ARAC}\nKurulum: pip install --target "{ARAC}" pymupdf')

KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GIRDI = os.path.join(KOK, 'kataloglar')
CIKTI = os.path.join(KOK, '.katalog-calisma')
MIN_GORSEL = 300  # px, uzun kenar

# (dosya adı deseni — sadeleştirilmiş: küçük harf, Türkçe harfsiz) → (marka slug'ı, katalog kısa adı)
# Aynı kataloğun eski sürümleri ATLA listesinde.
KATALOGLAR = [
    # kataloglar/ÜRÜN KATALOGLARI/ (F6.3b) — önce bunlar (genel desenler alt klasördekileri yakalamasın)
    # Eski fiyat listeleri (2021 vb.) yalnız görsel kaynağı; içerik güncel listeden gelir.
    (r'^urun kataloglari/akyuz', 'aky', 'urun-katalogu'),
    (r'^urun kataloglari/baumit', 'baumit', 'urun-katalogu'),
    (r'^urun kataloglari/candan', 'candan', 'fiyat-listesi-2020'),
    (r'^urun kataloglari/eca aksesuar', 'eca', 'aksesuar-2021'),
    (r'^urun kataloglari/eca armatur', 'eca', 'armatur-2021'),
    (r'^urun kataloglari/eca aryak', 'aryak', 'armatur-2021'),
    (r'^urun kataloglari/eca banyo dol', 'eca', 'banyo-dolabi'),
    (r'^urun kataloglari/eca serel', 'serel', 'seramik-saglik-2021'),
    (r'^urun kataloglari/eca teknik', 'eca', 'teknik-2021'),
    (r'^urun kataloglari/firat genel', 'firat', 'genel-urun-katalogu'),
    (r'^urun kataloglari/firat p 100', 'firat', 'p100-ek-parca'),
    (r'^urun kataloglari/firat tunel', 'firat', 'tunel-tipi'),
    (r'^urun kataloglari/firat ust yap', 'firat', 'ust-yapi-2022'),
    (r'^urun kataloglari/istanbul firca', 'istanbul-firca', 'katalog-2019'),
    (r'^urun kataloglari/kas fat', 'kas', 'fiyat-listesi-2021'),
    (r'^urun kataloglari/marshal', 'marshall', 'fiyat-listesi-2018'),
    (r'^urun kataloglari/mesa teknik', 'mesa', 'teknik'),
    (r'^urun kataloglari/mesa\.pdf', 'mesa', 'mesa'),
    (r'^urun kataloglari/nesil vana', 'nesil-vana', 'katalog'),
    (r'^urun kataloglari/onduline 1', 'onduline', 'onduline-1'),
    (r'^urun kataloglari/onduline 2', 'onduline', 'onduline-2'),
    (r'^urun kataloglari/onduline 3', 'onduline', 'onduline-3'),
    (r'^urun kataloglari/poelsan', 'poelsan', 'katalog-2021'),
    (r'^urun kataloglari/samir banyo', 'samir', 'samir-banyo'),
    (r'^urun kataloglari/tellioglu', 'tellioglu', 'katalog'),
    (r'^urun kataloglari/yurtbay', 'yurtbay', 'katalog-2018'),
    (r'^urun kataloglari/izocam', 'izocam', 'urun-katalogu'),
    # kataloglar/ (güncel fiyat listeleri)
    (r'firatboru', 'firat', 'firat'),
    (r'^15 aralik 2025', 'dekor', 'dekor'),
    (r'poelsan', 'poelsan', 'poelsan'),
    (r'^2026-1 serel fiyat', 'serel', 'seramik-saglik'),
    (r'serel banyo aksesuar', 'serel', 'banyo-aksesuarlari'),
    (r'serel gomme rezervuar', 'serel', 'gomme-rezervuar'),
    (r'^2026-2 aryak', 'aryak', 'armatur'),
    (r'^2026-2 eca armatur', 'eca', 'armatur'),
    (r'^eca teknik urunler', 'eca', 'teknik-urunler'),
    (r'^borel', 'borel', 'yerden-isitma'),
    (r'^2026-2 fiyat listesi 07042026', 'orka', 'orka'),
    (r'istanbul firca', 'istanbul-firca', 'istanbul-firca'),
    (r'^fawori', 'fawori', 'fawori'),
    (r'^filli boya', 'filli-boya', 'filli-boya'),
    (r'^izeltas', 'izeltas', 'izeltas'),
    (r'^izocam', 'izocam', 'izocam'),
    (r'^kas armatur', 'kas', 'armatur'),
    (r'^kas 2026', 'kas', 'tesisat'),
    (r'^katalog-2025', 'samir', 'samir'),
    (r'^sumak pompa 2026', 'sumak', 'sumak'),
    (r'yapi sistemleri', 'sika', 'sika'),
    (r'^yapi fiyat listesi 2026', 'tesay', 'tesay'),
    (r'^isik-urun', 'isik', 'isik'),
]
ATLA = [r'^ar yak 2026-1', r'^eca armatur 2026-1', r'^teknik urunler 2026-1', r'^sumak 2025-1']

# Fiyat koruması: bu kelimeleri içeren satır tamamen atılır
# (f.yat: bozuk font eşlemesinde "fiyat" → "f ඈyat" gibi çıkabiliyor)
FIYAT_SATIR = re.compile(r'f\s?\S\s?yat|\bTL\b|₺|€|\$|\bEUR\b|\bUSD\b|\bKDV\b|iskonto|indirim|brüt|liste fiy', re.I)
# Fiyat biçimli sayılar atılır: 1.234,56 · 41.300 · 12,50 · 44,581 · 1.094,276 (Poelsan 3 ondalıklı EUR)
# (ölçülerde de geçebilir — güvenlik öncelikli)
FIYAT_SAYI = re.compile(r'^\d{1,3}(\.\d{3})+(,\d{1,3})?$|^\d+,\d{2,3}$')


def sade(ad: str) -> str:
    ad = ad.replace('ı', 'i').replace('İ', 'i')
    ad = unicodedata.normalize('NFKD', ad)
    return ''.join(c for c in ad if not unicodedata.combining(c)).lower()


def temiz_satir(satir: str) -> str | None:
    if FIYAT_SATIR.search(satir):
        return None
    parcalar = [p for p in satir.split() if not FIYAT_SAYI.match(p)]
    s = ' '.join(parcalar).strip()
    return s or None


# Fiyat sütunu başlığı: altındaki sütun KOMPLE atılır (binlik ayracı olmayan "545" gibi fiyatlar da gitsin)
# Sadece KISA sütun başlıkları ("Fiyatlarımıza KDV dahildir" gibi notlar sayılmaz)
FIYAT_BASLIK = re.compile(r'(liste( fiyat[ıi]?)?|((birim|b\.|br\.|satış|liste) ?)?fiyat[ıi]?( ?\(.*)?|tl( ?/.*)?|₺|€|euro?( ?/.*)?|usd|kdv (dahil|hariç)( tl)?)', re.I)


def fiyat_sutunlari(bloklar) -> list[tuple[float, float, float]]:
    """(x0, x1, y) — fiyat başlığı olan sütunların yatay aralığı ve başlık yüksekliği"""
    sutunlar = []
    for blok in bloklar:
        for satir in blok.get('lines', []):
            for s in satir['spans']:
                if FIYAT_BASLIK.fullmatch(s['text'].strip()):
                    x0, y0, x1, _ = s['bbox']
                    sutunlar.append((x0 - 12, x1 + 12, y0 - 2))
    return sutunlar


def sutunda(s, sutunlar) -> bool:
    x0, y0, x1, _ = s['bbox']
    orta = (x0 + x1) / 2
    return any(a <= orta <= b and y0 >= y for a, b, y in sutunlar)


def sayfa_metni(sayfa) -> tuple[list[str], str | None]:
    """Satırlar (fiyatsız) + sayfanın en büyük puntolu başlığı"""
    satirlar, baslik = [], None
    bloklar = sayfa.get_text('dict')['blocks']
    sutunlar = fiyat_sutunlari(bloklar)
    for blok in bloklar:
        for satir in blok.get('lines', []):
            spanlar = [s for s in satir['spans'] if not sutunda(s, sutunlar)]
            metin = ' '.join(s['text'] for s in spanlar).strip()
            boyut = max((s['size'] for s in spanlar), default=0)
            t = temiz_satir(metin) if metin else None
            if not t:
                continue
            satirlar.append(t)
            if len(t) >= 3 and not re.fullmatch(r'[\d\s.,/x×-]+', t) and (baslik is None or boyut > baslik[0]):
                baslik = (boyut, t)
    return satirlar, (baslik[1][:80] if baslik else None)


def gorsel_kaydet(doc, xref: int, smask: int, hedef: str) -> tuple[int, int] | None:
    try:
        pix = pymupdf.Pixmap(doc, xref)
        if smask:
            try:
                pix = pymupdf.Pixmap(pix, pymupdf.Pixmap(doc, smask))
            except Exception:
                pass
        if pix.n - pix.alpha >= 4:  # CMYK → RGB
            pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
        if max(pix.width, pix.height) < MIN_GORSEL:
            return None
        pix.save(hedef)
        return pix.width, pix.height
    except Exception:
        return None


def isle(dosya: str, marka: str, kisa: str) -> None:
    doc = pymupdf.open(os.path.join(GIRDI, dosya))
    kok = os.path.join(CIKTI, marka, kisa)
    os.makedirs(os.path.join(kok, 'metin'), exist_ok=True)
    os.makedirs(os.path.join(kok, 'gorseller'), exist_ok=True)
    ozet = [f'# {marka} — {kisa}', '', f'Kaynak: kataloglar/{dosya} · {len(doc)} sayfa · fiyatlar çıkarıldı', '',
            '| Sayfa | Başlık | Satır | Görseller |', '|---|---|---|---|']
    gorulen, toplam_gorsel, metinsiz = set(), 0, 0
    for i, sayfa in enumerate(doc, start=1):
        satirlar, baslik = sayfa_metni(sayfa)
        if not satirlar:
            metinsiz += 1
        with open(os.path.join(kok, 'metin', f's-{i:03d}.txt'), 'w', encoding='utf-8') as f:
            f.write('\n'.join(satirlar))
        adlar = []
        for g in sayfa.get_images(full=True):
            xref, smask = g[0], g[1]
            if xref in gorulen:
                continue
            gorulen.add(xref)
            ad = f's{i:03d}-x{xref}.png'
            boyut = gorsel_kaydet(doc, xref, smask, os.path.join(kok, 'gorseller', ad))
            if boyut:
                adlar.append(f'{ad} ({boyut[0]}×{boyut[1]})')
                toplam_gorsel += 1
        ozet.append(f'| {i} | {(baslik or "").replace("|", "/")} | {len(satirlar)} | {", ".join(adlar)} |')
    if metinsiz > len(doc) / 2:
        ozet.insert(3, '> ⚠ Sayfaların çoğunda metin yok (taranmış/dilimlenmiş katalog): görseller parça parça olabilir, '
                       'ürün listesi sayfa görüntüsünden elle çıkarılır.\n')
    with open(os.path.join(kok, 'OZET.md'), 'w', encoding='utf-8') as f:
        f.write('\n'.join(ozet) + '\n')
    print(f'✓ {marka}/{kisa}: {len(doc)} sayfa, {toplam_gorsel} görsel{" (taranmış)" if metinsiz > len(doc) / 2 else ""}')


def main() -> None:
    secili = set(sys.argv[1:])
    if not os.path.isdir(GIRDI):
        sys.exit(f'Klasör yok: {GIRDI}')
    eslesmeyen = []
    dosyalar = []
    for klasor, _, adlar in os.walk(GIRDI):
        dosyalar += [os.path.relpath(os.path.join(klasor, a), GIRDI).replace(os.sep, '/') for a in adlar]
    for dosya in sorted(dosyalar):
        if not dosya.lower().endswith('.pdf'):
            continue
        s = sade(dosya)
        if any(re.search(d, s) for d in ATLA):
            continue
        es = next(((m, k) for d, m, k in KATALOGLAR if re.search(d, s)), None)
        if not es:
            eslesmeyen.append(dosya)
            continue
        # "urun-kataloglari" argümanı: yalnız kataloglar/ÜRÜN KATALOGLARI/ altındakiler
        if secili and es[0] not in secili and not ('urun-kataloglari' in secili and s.startswith('urun kataloglari/')):
            continue
        isle(dosya, *es)
    if eslesmeyen:
        print('⚠ Eşleşmeyen katalog (scripts/katalog-cikar.py > KATALOGLAR\'a ekle):')
        for d in eslesmeyen:
            print('   -', d)


if __name__ == '__main__':
    main()
