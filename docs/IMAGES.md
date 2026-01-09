Platzieren von Produktbildern (einfaches Vorgehen)

Ordner: public/images/products/

Namen (Optionen):
- Verwende die Produkt-ID (z. B. `1.jpg`, `2.png`) — ProductCard versucht zuerst `product.id`.
- Verwende einen sprechenden Slug (z. B. `golden-apple.jpg`) — ProductCard generiert automatisch einen Slug aus `product.name`.
- Alternativ: setze `product.image = "apple.jpg"` oder `product.image = "/images/products/apple.jpg"` in deinen Produktdaten.

Unterstützte Dateiendungen (in dieser Reihenfolge): webp, jpg, png

Beispiel (8 Produkte):
- public/images/products/1.jpg
- public/images/products/2.jpg
- public/images/products/3.jpg
- public/images/products/4.jpg
- public/images/products/5.jpg
- public/images/products/6.jpg
- public/images/products/7.jpg
- public/images/products/8.jpg

Hinweis: Die Komponente versucht die Kandidaten in der Reihenfolge (falls eine Datei fehlt, wird die nächste probiert). Wenn keine Datei gefunden wird, erscheint ein Platzhalter-Emoji. Viel Spaß beim Testen!