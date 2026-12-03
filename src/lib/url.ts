/**
 * Site içi yol üretir; `base` ayarını (/selam-katalog) otomatik ekler.
 * Tüm iç linklerde ve public/ altındaki dosyalarda bunu kullan:
 *   url('/')                  → /selam-katalog/
 *   url('urunler/baumit-flexo') → /selam-katalog/urunler/baumit-flexo
 */
/** Sayfa adresleri tek yerden (sayfa yapısı değişirse burayı değiştir) */
export const kategoriUrl = (id: string) => url(`kategoriler/${id}`);
export const urunUrl = (id: string) => url(`urunler/${id}`);
export const markaUrl = (id: string) => url(`markalar/${id}`);
export const markaBelgelerUrl = (id: string) => url(`markalar/${id}/belgeler`);
/**
 * PDF katalog (F4.3, F6.6 üç sürüm — K18). Dosya adları scripts/katalog-pdf.ts > SURUMLER ile aynı olmalı;
 * dosyalar sadece build + katalog:pdf sonrası var.
 */
export type KatalogSurumu = 'tam' | 'kisa' | 'vitrin';
export const katalogPdfUrl = (surum: KatalogSurumu = 'tam') =>
  url(`selam-insaat-urun-katalogu${surum === 'tam' ? '' : `-${surum}`}.pdf`);
/** Sitede gösterilen PDF seçenekleri */
export const KATALOG_SURUMLERI: { surum: KatalogSurumu; ad: string; aciklama: string }[] = [
  { surum: 'tam', ad: 'Tam katalog', aciklama: 'tüm ürün kodlarıyla' },
  { surum: 'kisa', ad: 'Kısa katalog', aciklama: 'özet kod listeleri' },
  { surum: 'vitrin', ad: 'Vitrin kataloğu', aciklama: 'ürün tanıtımları' },
];

export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return `${base}/${clean}`;
}
