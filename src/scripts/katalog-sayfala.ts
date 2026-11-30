/**
 * Basılı katalog sayfalayıcısı (F6.6). Katalog.astro'nun #kaynak içine ürettiği sabit sayfaları ve ürün bloklarını
 * A4 sayfalara (#kitap) dizer:
 *  - Sayfa 1 kapak (sağ). Tek numara = sağ sayfa, çift = sol sayfa.
 *  - Her marka bölümü SOL sayfada açılımla başlar; gerekirse önüne "Notlar" sayfası girer (bölüm çift sayfaya tamamlanır).
 *  - Ürün blokları sayfaya sığmazsa sonraki sayfaya geçer; kod tabloları satır satır bölünür ("— devam").
 *  - Arka kapak çift (sol) sayfaya denk gelir.
 *  - İçindekiler ve "Bu bölümde" listelerindeki sayfa numaraları en sonda doldurulur.
 * Ölçüm: .pg-govde sabit yükseklikte; scrollHeight > clientHeight ise taşmış demektir.
 */

interface Baglam {
  ad: string;
  logo?: string;
  sekme: number;
}

const kaynak = document.getElementById('kaynak');
const kitap = document.getElementById('kitap');

function div(sinif: string, metin?: string): HTMLDivElement {
  const d = document.createElement('div');
  d.className = sinif;
  if (metin !== undefined) d.textContent = metin;
  return d;
}

async function sayfala(kaynak: HTMLElement, kitap: HTMLElement) {
  await document.fonts.ready;
  const firma = kaynak.dataset.firma ?? '';
  const tarih = kaynak.dataset.tarih ?? '';
  const sayfaNo = new Map<string, number>();
  let n = 0;

  const tasti = (g: HTMLElement) => g.scrollHeight > g.clientHeight + 1;

  function sayfaEkle(el: HTMLElement): HTMLElement {
    n += 1;
    el.classList.add(n % 2 ? 'sag' : 'sol');
    el.dataset.no = String(n);
    kitap.append(el);
    return el;
  }

  function sekmeEkle(pg: HTMLElement, b: Baglam) {
    const s = div('sekme');
    s.style.top = `${26 + b.sekme * 34}mm`;
    const yazi = document.createElement('span');
    yazi.textContent = b.ad;
    s.append(yazi);
    pg.append(s);
  }

  /** b: bölüm (kenar sekmesi); ustMarka: üst şeritte gösterilecek marka ("Diğer Markalarımız"da bloğun kendi markası) */
  function cerceve(pg: HTMLElement, b: Baglam | undefined, grup: string, ustMarka?: Baglam) {
    const ust = div('pg-ust');
    const marka = div('marka');
    const m = ustMarka ?? b;
    if (m?.logo) {
      const img = document.createElement('img');
      img.src = m.logo;
      img.alt = m.ad;
      marka.append(img);
    } else if (m) {
      marka.textContent = m.ad;
    }
    ust.append(marka, div('grup', grup));
    const alt = div('pg-alt');
    const no = document.createElement('span');
    no.className = 'no';
    no.textContent = String(n);
    const bilgi = document.createElement('span');
    bilgi.textContent = `${firma} · Ürün Kataloğu · ${tarih}`;
    alt.append(no, bilgi);
    pg.append(ust, alt);
    if (b) sekmeEkle(pg, b);
  }

  let ustMarka: Baglam | undefined;
  function icerikSayfasi(b: Baglam, grup: string): HTMLElement {
    const pg = sayfaEkle(div('pg icerik'));
    cerceve(pg, b, grup, ustMarka);
    const govde = div('pg-govde');
    pg.append(govde);
    return govde;
  }

  function notlarSayfasi(b: Baglam | undefined) {
    const pg = sayfaEkle(div('pg duz notlar'));
    cerceve(pg, b, 'Notlar');
    const ic = div('duz-ic');
    const h = document.createElement('h2');
    h.textContent = 'Notlar';
    ic.append(h, div('cizgiler'));
    pg.append(ic);
  }

  /** Bloğun kod tablosunu (kaynakEl) satır satır yerleştirir; son kullanılan sayfa gövdesini döndürür. */
  function tabloYerlestir(
    blok: HTMLElement,
    kaynakEl: HTMLElement,
    govdeIlk: HTMLElement,
    b: Baglam,
    kat: string,
  ): HTMLElement {
    let govde = govdeIlk;
    const tablo = kaynakEl.querySelector('table') as HTMLTableElement;
    const thead = tablo.tHead as HTMLTableSectionElement;
    const satirlar = [...tablo.tBodies[0].rows];
    const cift = kaynakEl.dataset.cift === '1';
    const not = kaynakEl.querySelector('.mt-not');
    let kap: HTMLElement = blok;
    let ilk = true;
    let zorla = false;

    const yeniTablo = () => {
      const t = document.createElement('table');
      t.className = 'mt';
      t.append(thead.cloneNode(true), document.createElement('tbody'));
      return t;
    };

    while (satirlar.length) {
      const izgara = div(`mt-izgara${cift ? ' cift' : ''}`);
      const sutunlar = (cift ? [yeniTablo(), yeniTablo()] : [yeniTablo()]) as HTMLTableElement[];
      izgara.append(...sutunlar);
      kap.append(izgara);
      const kalanOnce = satirlar.length;
      const konan: HTMLTableRowElement[] = [];

      // Çift sütun: kalan satırların hepsi sığıyorsa iki sütuna dengeli böl
      let dengeli = false;
      if (cift && kalanOnce > 1) {
        const yari = Math.ceil(kalanOnce / 2);
        sutunlar[0].tBodies[0].append(...satirlar.slice(0, yari));
        sutunlar[1].tBodies[0].append(...satirlar.slice(yari));
        if (!tasti(govde)) {
          konan.push(...satirlar.splice(0));
          dengeli = true;
        } else {
          for (const t of sutunlar) t.tBodies[0].replaceChildren();
        }
      }
      if (!dengeli) {
        for (const t of sutunlar) {
          const tb = t.tBodies[0];
          while (satirlar.length) {
            tb.append(satirlar[0]);
            if (tasti(govde) && !(zorla && konan.length === 0)) {
              satirlar[0].remove();
              break;
            }
            konan.push(satirlar.shift() as HTMLTableRowElement);
          }
        }
      }
      if (cift && sutunlar[1].tBodies[0].rows.length === 0) sutunlar[1].remove();

      const gerekli = Math.min(3, kalanOnce);
      if (konan.length < gerekli && !zorla) {
        // Yeterli yer yok: satırları geri al, bloğu/devamı yeni sayfaya taşı
        satirlar.unshift(...konan);
        for (const r of konan) r.remove();
        izgara.remove();
        if (govde.firstElementChild === kap) {
          zorla = true; // zaten sayfa başında: bu sayfaya en az bir satır zorla yerleşsin
          continue;
        }
        govde = icerikSayfasi(b, kat);
        kap.remove();
        govde.append(kap);
        if (ilk) {
          sayfaNo.set(blok.dataset.id ?? '', n);
          if (blok.dataset.markaId) sayfaNo.set(blok.dataset.markaId, n);
        }
        continue;
      }
      zorla = false;
      if (satirlar.length) {
        govde = icerikSayfasi(b, kat);
        kap = div('blok devam');
        const bas = document.createElement('p');
        bas.className = 'devam-bas';
        bas.textContent = blok.dataset.ad ?? '';
        const sp = document.createElement('span');
        sp.textContent = ' — devam';
        bas.append(sp);
        kap.append(bas);
        govde.append(kap);
        ilk = false;
      }
    }
    if (not) {
      kap.append(not);
      if (tasti(govde)) not.remove();
    }
    return govde;
  }

  let onceki: Baglam | undefined;
  for (const el of [...kaynak.children] as HTMLElement[]) {
    if (el.matches('.pg[data-sabit]')) {
      if (el.hasAttribute('data-son') && (n + 1) % 2 === 1) notlarSayfasi(onceki);
      sayfaEkle(el);
      continue;
    }
    if (!el.matches('.bolum')) continue;
    const b: Baglam = { ad: el.dataset.ad ?? '', logo: el.dataset.logo || undefined, sekme: Number(el.dataset.sekme ?? 0) };
    if ((n + 1) % 2 === 1) notlarSayfasi(onceki);
    const acilis = el.querySelector('[data-acilis]') as HTMLElement;
    sayfaEkle(acilis);
    sekmeEkle(acilis, b);
    sayfaNo.set(`b-${el.dataset.id}`, n);

    let govde: HTMLElement | null = null;
    for (const blok of [...el.querySelectorAll('.akis > .blok')] as HTMLElement[]) {
      const kat = blok.dataset.kategori ?? '';
      ustMarka = blok.dataset.baglamAd
        ? { ad: blok.dataset.baglamAd, logo: blok.dataset.baglamLogo || undefined, sekme: b.sekme }
        : undefined;
      const tabloK = blok.querySelector('.mt-kaynak') as HTMLElement | null;
      tabloK?.remove();
      if (!govde) govde = icerikSayfasi(b, kat);
      govde.append(blok);
      if (tasti(govde) && govde.firstElementChild !== blok) {
        blok.remove();
        govde = icerikSayfasi(b, kat);
        govde.append(blok);
      }
      sayfaNo.set(blok.dataset.id ?? '', n);
      if (blok.dataset.markaId) sayfaNo.set(blok.dataset.markaId, n);
      if (tabloK) govde = tabloYerlestir(blok, tabloK, govde, b, kat);
    }
    onceki = b;
  }

  for (const s of kitap.querySelectorAll<HTMLElement>('[data-sayfa-of]')) {
    s.textContent = String(sayfaNo.get(s.dataset.sayfaOf ?? '') ?? '');
  }
  for (const s of document.querySelectorAll<HTMLElement>('[data-sayfa-sayisi]')) s.textContent = String(n);
  kaynak.remove();
  document.documentElement.dataset.hazir = '1';
}

if (kaynak && kitap) {
  const baslangic = performance.now();
  sayfala(kaynak, kitap).then(() => {
    console.log(`katalog: ${kitap.children.length} sayfa, ${Math.round(performance.now() - baslangic)} ms`);
  });
}
document.querySelector('[data-yazdir]')?.addEventListener('click', () => window.print());
