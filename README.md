# matematik-dersi-kaynaklar

## Yağız'ın Matematik Macerası

Yedinci sınıf matematik, 1. dönem için çalışma oyunu. `yagiz-matematik-7.html` dosyasını indirip tarayıcıda açmak yeterli, internet gerekmez.

Sorular MEB 7. sınıf matematik kazanımlarına göre bu oyun için yazıldı. MEB yayını değildir.

### Geliştirme

Kaynak dosyalar `kaynak/` klasöründedir: konular ve sorular `c1.js`, `c2.js`, `c3.js`; oyun ekranları `engine.js`; görünüm `style.css`.

- `npm install`: yazı tiplerini indirir (SIL Open Font License 1.1)
- `npm run build`: tek dosyalık oyunu yeniden üretir (Python 3)
- `npm test`: soru üreticilerini denetler
- `node kaynak/play.js`: oyunu tarayıcıda oynatarak dener (Playwright gerekir)
