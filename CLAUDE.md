# Bloom Studio by Dayana – strona internetowa

Kontekst projektu przeniesiony z rozmowy w claude.ai (9–10.11.2026). Czytaj ten plik przed każdą pracą nad stroną.

## Jak pracujemy

- Strona dla Bloom Studio by Dayana (Dayana Radzimowska).
- Komunikacja: po polsku, prosto, bez żargonu.

## Najważniejsza zasada: strona ma brzmieć i wyglądać naturalnie

Szablonowe, przesłodzone strony wyglądają tanio. Dlatego:

- Proste bloki i sekcje: jedna myśl, jeden nagłówek, krótki tekst, jeden przycisk.
- Konkrety zamiast haseł („najwyżej sześć osób”, „pierwszy budynek, sala na pierwszym piętrze”, „termin ustalamy SMS-em”).
- Zakazane: emoji w treści, kafelki z ikonkami, małe napisy WIELKIMI LITERAMI nad każdym nagłówkiem, słowa typu „odkryj”, „wyjątkowy”, „przestrzeń”, „harmonia”, „podróż”, myślniki zamiast przecinków, zmyślone liczby i opinie.
- Nie wymyślaj faktów. Czego nie wiemy, oznacz jako [DO UZUPEŁNIENIA].
- Teksty o Dayanie i Basi na stronie są zaakceptowane (17.12.2026).
- Teksty Dayany w pierwszej osobie, tak jak pisze na Instagramie. Zwracamy się do klientki na „Ty”.
- Ograniczamy wezwania do kontaktu (uwaga użytkowniczki z 12.11.2026): opisy mają informować, bez dopisków „napisz do nas”, „zadzwoń”, „skontaktuj się z nami”. Zapowiedzi odsyłają do szczegółów oferty. Bezpośredni kontakt zostaje przy umawianiu zajęć indywidualnych, zapisach na wydarzenia, formularzu i danych kontaktowych. Na stronie głównej usunięto końcowe zaproszenie do zapisów, żeby nie powtarzać informacji z „Jak zacząć”; newsletter pozostaje osobno.
- Wzory, które klientce się podobają: pilatesflow.pl (jasno, przestrzennie, bloki zdjęcie + tekst, zaokrąglone przyciski, wyśrodkowane nagłówki) i pilangopilates.com/zajecia-grupowe (proste karty zajęć, kroki „jak zacząć”, FAQ, zwykły język). Nie kopiujemy ich tekstów.

## Teksty od Dayany (plik „wsad do strony.docx”, 12.12.2026)

- Decyzja użytkowniczki z 12.12.2026: teksty od Dayany wstawiamy prawie dosłownie („tak jak chciała”), poprawiamy tylko literówki. Dotyczy to też słów i pauz, których w naszych tekstach unikamy. Nasze własne teksty nadal piszemy według zasad powyżej.
- Gdzie są: opisy zajęć w `src/data/classes.ts`, cennik i „Dobrze wiedzieć” w `src/pages/zajecia.astro`, „O Dayanie” i kwalifikacje w `src/pages/instruktorki.astro`, „O studiu”, historia, sprzęt i wydarzenia w `src/pages/o-studiu.astro`, „Co zabrać” i odwoływanie w `src/data/faq.ts`.
- Nowe fakty: sprzęt to także cadillac, krzesło (Wunda Chair) i spine corrector; reformer trwa 50 min; odwołanie do 3 h przed zajęciami, odrobienie w ciągu 2 tygodni; okres wypowiedzenia 2 tygodnie; co zabrać: wygodny strój; Dayana pracowała jako instruktorka w Egurrola Dance Studio i Setenta, kwalifikacje: MyPilates Method, Pilango (reformer, krzesło, spine corrector), biomechanika u Dagmary Czeran; wydarzenia: także Halloween Barre dla rodziny, Mama+Dziecko Barre.

## Fakty o studiu (sprawdzone na Instagramie i w KRS)

- Nazwa: Bloom Studio by Dayana. Kameralny klub sportowy Barre i Pilates (mata + reformer).
- Adres sali: ul. Nowa 22, 55-114 Szewce (gm. Wisznia Mała, pod Wrocławiem). Pierwszy budynek, pierwsze piętro. Parking przed budynkiem (z posta „Lokalizacja” na Instagramie; zdjęcie budynku: `src/images/budynek-studia.jpg`).
- Telefon i SMS: 535 223 228. E-mail: bloom.studio.bydayana@gmail.com. Instagram: @bloom_studio_bydayana.
- Prowadzi: Fundacja Bloom Studio by Dayana, ul. Ludwika Rydygiera 44/1B, 50-249 Wrocław, KRS 0001238676, REGON 544620945, NIP do potwierdzenia. Fundacja zarejestrowana 27.04.2026. Cele: popularyzacja sportu (zwłaszcza tańca i pilatesu) wśród dzieci, młodzieży i dorosłych, zajęcia, warsztaty, obozy, półkolonie, prowadzenie klubu sportowego.
- Instruktorki (dwie, równorzędne, Dayana lekko wyróżniona jako założycielka):
  - Dayana Radzimowska: założycielka; pilates mata i reformer, barre, high heels, taniec 10–13 lat; poniedziałki i środy. Certyfikaty: kurs instruktorski Barre, Pilates Reformer I i III (Dayana ma ich więcej, lista do uzupełnienia). O sobie (jej tekst, 11.11.2026): taniec od dzieciństwa, uczy tańca dzieci i kobiety; na co dzień Account Manager w branży IT; pasjonatka sportu; mama; Bloom stworzyła z myślą o kobietach, dla ciała i ducha, z chęci ciągłego rozwoju.
  - Barbara (Basia) Witkowska: pilates, Trening Spokojnego Umysłu (to są zajęcia ze stretchingiem, w aplikacji oznaczone „Stretching”; osobnych zajęć Stretching nie ma, potwierdzenie użytkowniczki z 17.12.2026), taniec 6–8 lat; wtorki i czwartki. O niej (post „Dołączyła do nas Basia”): zaczynała od tańca, do dziś tańczy high heels, inspiracje z tańca przenosi na zajęcia; pilates pokochała, szukając ruchu łączącego pracę z ciałem i uważność; regularnie bierze udział w szkoleniach.
- Cennik na /zajecia: dwie grupy (Zajęcia grupowe z High Heels i tańcem dzieci jako osobnymi kartami, Reformer i sprzęty), nazwy jak w opisach zajęć, skrócone etykiety, bez dopisków „za osobę”, przy karnetach przekreślona suma wejść jednorazowych (4 tygodnie w miesiącu). Ceny Dayany bez zmian (17.12.2026).
- Karnet za 545 zł: co tydzień 1× barre, 1× pilates i 1× spokojny umysł (użytkowniczka, 17.12.2026).
- Karnety z reformerem: pilates i barre po 1× w tygodniu, reformer 2× w miesiącu (użytkowniczka, 17.12.2026). „Pilates 1× + reformer 1× w tygodniu” pokazany jako 786 zł/miesiąc = 190 zł karnet na pilates + 4 × 149 zł za reformer (założenie, do potwierdzenia przez Dayanę).
- Reformer jednorazowo: 180 zł za osobę, także w duecie (17.12.2026).
- Dziecko taniec + mama sprzęt: 230 zł miesięczny karnet dziecka + 149 zł za godzinę mamy na reformerze (wersja użytkowniczki z 17.12.2026, do potwierdzenia przez Dayanę).
- Wszystkie zajęcia grupowe (także taniec dzieci) trwają 55 minut (potwierdzenie użytkowniczki z 17.12.2026), trening na sprzętach 50 minut.
- Grupy do 6 osób (taniec dzieci do 5). Grupa rusza od 4 zapisanych osób. Bezpłatny jest wyłącznie pierwszy udział w zajęciach grupowych (także taniec dzieci). Oferta nie obejmuje reformera (indywidualnie ani w duecie) ani treningów pilatesu dla kobiet w ciąży, zgodnie z potwierdzeniem użytkowniczki z 12.11.2026. Każde hasło o bezpłatnych pierwszych zajęciach musi jasno wskazywać zajęcia grupowe.
- Dwa reformery: zajęcia indywidualne albo we dwoje, termin ustalany SMS-em lub telefonicznie (potwierdzenie użytkowniczki z 12.11.2026). Grafik online służy do zapisów na zajęcia grupowe.
- Pod cennikiem na /zajecia zaproszenie do zapisów jest minimalistycznym wierszem na tle sekcji cennika, z niewielkim nagłówkiem i jednym przyciskiem „Grafik zajęć grupowych”. Reformer ma dyskretny dopisek z linkiem SMS i numerem telefonu. Bez osobnej sekcji, dużego zielonego banera ani dodatkowych dużych przycisków.
- Treningi pilatesu dla kobiet w ciąży (to nie są zajęcia indywidualne, poprawka użytkowniczki z 17.12.2026): nowa oferta z posta na Facebooku przesłanego przez użytkowniczkę 12.11.2026. Szczegóły przez kontakt ze studiem. Cena, terminy, prowadząca i sprzęt (mata/reformer) nie zostały podane, nie dopisujemy ich. Informacja jest na stronie głównej, w ofercie zajęć i w aktualnościach.
- Rodzice mogą ćwiczyć na sprzęcie, gdy dziecko ma taniec.
- Eventy: Pilates i relaksacja przy świecach, pt. 27.11.2026, 19:00–20:30, 100 zł, zapisy tel./SMS. We wrześniu był Pilates & Barre Camp (18–20.09.2026, pt.–nd.): Pałac Jugowice z widokiem na zamek Grodno; codzienny pilates, barre, stretching i mobility, relaksacja, sauna, wieczorne ognisko; pokoje 2-osobowe z klimatyzacją, śniadania, lunch, kolacja, przerwy kawowe, upominek dla uczestniczek, dojazd we własnym zakresie (z posta z 8 maja). 31.07.2026 (pt.), 16:00–19:00: Pilates i malowanie przy winie w ogrodzie studia, 150 zł. Nowość z Instagrama: zajęcia na reformerze w duecie (zapisy tel. 535 223 228). Wszystko to jest w `src/data/news.ts` (aktualności + poprzednie wydarzenia).
- Prawdziwa opinia z Google, pełny polski oryginał (poprawiona tylko spacja przed przecinkiem): „Pierwszy raz na pilatesie, więc nie do końca wiedziałam czego się spodziewać. Okazało się, że zajęcia prowadzone są w bardzo kameralnej atmosferze z bardzo miłą prowadzącą Dayną, która pomaga i tłumaczy dokładnie, aby prawidłowo wykonywać wszystkie ćwiczenia. Polecam dla ciała i ducha.” Autorka: Katarzyna P., 5 gwiazdek, ok. rok temu. Na stronie „Katarzyna P.”.
- O zgody autorek opinii nie pytamy, a informacji o weryfikacji opinii (wymóg Omnibus) pod opiniami nie ma, decyzje użytkowniczki z 17.12.2026.
- Pozostałe opinie z Google (wszystkie 5 gwiazdek, teksty w `src/data/reviews.ts`, bez emoji): Agnieszka S., Kasandra S., Magdalena S., Ola G., Marta R. Na stronie zawsze imię + inicjał, nigdy pełne nazwisko. Wizytówka Google: ocena 5,0, 29 opinii (stan 11.11.2026), link `https://www.google.com/maps?cid=12910891992771233045`.
- Styl marki: kremowo-beżowy, szałwiowa zieleń (zielona ściana z okrągłym logo BLOOM w sali), szeryfowe logo, rysunki orchidei w postach.

### Grafik (z aplikacji, stan na 9.11.2026)

- Pon. (Dayana): 08:00 Pilates, 17:00 Taniec 10–13 lat, 18:00 Pilates, 19:00 Barre, 20:00 High Heels
- Wt. (Basia): 17:00 Taniec 6–8 lat, 18:00 / 19:00 / 20:00 Pilates
- Śr. (Dayana): 17:00 Pilates, 18:00 Barre, 19:00 Barre, 20:00 Pilates
- Czw. (Basia): 18:00 Pilates, 20:00 Trening Spokojnego Umysłu
- Uwaga: grafik na Instagramie (od 14.09) jest inny (np. czw. 09:00 Pilates, 17:00 Barre, 19:00 Stretching; brak High Heels w pon.). Dayana musi potwierdzić, który jest aktualny.

## Struktura serwisu

Menu: Zajęcia i cennik · O nas ▾ (O studiu, Instruktorki, Fundacja i klub) · Aktualności · Kontakt · [Grafik i zapisy]

- Strona główna (gotowy projekt: `bloom-strona-glowna.html`)
- Zajęcia i cennik
- O studiu: historia Bloom, sala i sprzęt. Usunięto powtarzające się sekcje „Pierwsza wizyta” i „Kto prowadzi studio”; odnośnik do instruktorek pozostaje przy historii (decyzja z 12.11.2026).
- Instruktorki (osobna podstrona)
- Fundacja i klub sportowy (osobna podstrona)
- Aktualności
- Kontakt (adres, „pierwszy budynek, 1. piętro”, mapa, przyciski Zadzwoń / SMS / Instagram / E-mail, dane fundacji; formularz „Zadaj pytanie” wysyłany przez Web3Forms na maila studia, decyzja z 11.11.2026, zastępuje „bez formularza”)
- Grafik i zapisy = istniejąca aplikacja: https://bloomstudiobydayana.lovable.app/
- W stopce: Regulamin, Polityka prywatności, Polityka cookies

## Strona główna – zatwierdzony układ

Plik `bloom-strona-glowna.html` to wzór 1:1. Kolejność sekcji:

1. Nagłówek: logo BLOOM / studio by Dayana, menu, przycisk „Grafik i zapisy”.
2. Hero ze zdjęciem sali w tle (ściana z logo po prawej, tekst po lewej na dole, ciemniejsze przejście od dołu): „Pilates i barre w Szewcach”, „Kameralne studio pod Wrocławiem, w którym ćwiczysz spokojnie, pod okiem instruktorki. Przyjdź na pierwsze zajęcia grupowe za darmo, nawet jeśli nigdy wcześniej nie ćwiczyłaś.” Odpowiada na pytania nowej osoby: co to za miejsce, jak się tam poczuję, czy to dla mnie, ile ryzykuję. Przyciski: grafik + zajęcia i cennik.
3. Krótko o studiu (wyśrodkowane) + 3 fakty: 6 osób / 2 reformery / 0 zł.
4. Jak zacząć: 3 kroki zapisów na zajęcia grupowe (wybierz zajęcia → wyślij zgłoszenie → przyjdź na zajęcia). Pierwszy udział w zajęciach grupowych jest bezpłatny.
5. Zajęcia w Bloom: trzy jednakowe białe karty (pilates na macie, barre, reformer) we wspólnej siatce i przycisk „Wszystkie zajęcia i cennik”. Dodatkowa karta „Pierwsze zajęcia?” została usunięta 12.11.2026, zgodnie z decyzją użytkowniczki. Reformer ma standardowy wygląd bez specjalnego tła, obramowania ani osobnej sekcji. Użytkowniczka 12.11.2026 wybrała powrót do stanu sprzed wyróżniania reformera. Na /zajecia reformer pozostaje zwykłym wierszem ze standardowym zdjęciem, opisem, jednym przyciskiem „Umów reformer” i kotwicą #reformer. Terminy ustalamy SMS-em lub telefonicznie. Pilates dla kobiet w ciąży ma osobny blok z etykietą „Nowość”. Pełna lista zajęć i ceny są na /zajecia.
6. Dziecko tańczy, Ty ćwiczysz (blok zdjęcie + tekst).
7. Dayana i Basia (dwie kolumny obok siebie, tej samej szerokości, zdjęcia tego samego rozmiaru, na równej wysokości; decyzja z 11.11.2026, zastępuje „Dayana szersza, Basia lekko niżej”; nigdy Basia „pod spodem” jako dodatek).
   Na głównej przy każdej instruktorce pozostają zdjęcie, imię i nazwisko, prowadzone zajęcia i opis złożony z dwóch zdań. Jeden wspólny odnośnik „Więcej o instruktorkach” prowadzi do pełnych historii na /instruktorki (decyzja z 12.11.2026).
8. Opinie z Google: przewijany w bok pasek kart (strzałki na komputerze, przesuwanie palcem na telefonie) + link „Zobacz wszystkie opinie w Google”. Decyzja z 11.11.2026, zastępuje „jedna, duża, wyśrodkowana”.
9. Najbliższe wydarzenie na głównej: zdjęcie, tytuł, data, godzina i cena oraz jeden odnośnik „Szczegóły wydarzenia” do /aktualnosci#najblizsze-wydarzenie. Pełny opis, miejsce i zapisy pozostają w Aktualnościach (decyzja z 12.11.2026).
10. Fundacja na głównej: przywrócono wcześniejszą wersję z nagłówkiem „Fundacja i klub sportowy”, opisem o prowadzeniu studia oraz zachęcaniu do ruchu na zajęciach, warsztatach i wspólnych wyjazdach, linkiem „Więcej o fundacji” i standardowymi odstępami sekcji. Użytkowniczka cofnęła skrócenie tej sekcji 12.11.2026.
11. Pytania (FAQ, rozwijane).
12. Jak do nas trafić (tekst + mapa).
13. Newsletter ze zgodą RODO. Końcowe zaproszenie „Przyjdź na pierwsze zajęcia” usunięto 12.11.2026, zgodnie z decyzją użytkowniczki.
14. Stopka z danymi fundacji i dokumentami.
15. Na telefonie: przyklejony dolny pasek [Zadzwoń] [Grafik i zapisy].

### Styl

- Tło #F7F4EF, panele beżowe #EFE7DC, karty białe, tekst #2B2A27, szarości #4A463F / #5F5A53, zieleń akcentu #4D6A52, jasna zieleń #E4E9E0.
- Fonty: Bodoni Moda (nagłówki, logo, normalna waga, zwykła wielkość liter) + Karla (tekst). Pliki czcionek w `src/fonts/` (bez łączenia z Google).
- Przyciski zaokrąglone (pill), zaokrąglenie kart 6 px, dużo światła między sekcjami.
- Zdjęcia prawdziwe, jasne, bez filtrów (zdjęcia dzieci tylko za zgodą rodziców).

## Aplikacja z grafikiem – audyt (do poprawy)

1. Da się zapisać na zajęcia, które już minęły (dzisiejsze wcześniejsze i z poprzednich tygodni). Zablokować przeszłe terminy.
2. Brak zgody RODO i linku do polityki prywatności w formularzach (zajęcia i reformer).
3. Zapis dziecka pyta tylko o „imię i nazwisko”: potrzebne dane rodzica + imię i wiek dziecka.
4. Liczebniki: „2 wolnych miejsc stałych” → „2 wolne miejsca stałe” (1 miejsce, 2–4 miejsca, 5+ miejsc, 12–14 miejsc).
5. Branding: zmienić „Studio Pilates & Barre” na „Bloom Studio by Dayana”, prawdziwe logo, tytuł karty.
6. Data w okienku zapisu „2026-11-09” → „pon., 9 listopada”.
7. Etykieta „Stretching” przy Treningu Spokojnego Umysłu: zostaje, bo to te same zajęcia (17.12.2026).
8. Stopka z linkiem do strony, kontaktem i polityką prywatności. Znaczek „Edit with Lovable” znika na płatnym planie.
9. Miły dodatek na później: lista rezerwowa przy pełnych zajęciach.

## Hosting (stan na 12.11.2026)

- Wersja robocza: GitHub Pages, repozytorium `anhelinakruk/bloom-studio`, adres https://anhelinakruk.github.io/bloom-studio/. Publikuje się sama po każdym wysłaniu na `main` (`.github/workflows/deploy.yml`).
- Strona jest pod podkatalogiem, dlatego `base: "/bloom-studio"` w `astro.config.mjs`, a wszystkie wewnętrzne linki idą przez `link()` z `src/data/link.ts`. Nowe linki też muszą przez nią iść.
- Google zablokowane (`allowSearchEngines: false` w `src/data/studio.ts`) do czasu publikacji na docelowej domenie.
- Okresy przechowywania w polityce prywatności: pytania rok od ostatniej wiadomości, zapisy przez czas uczęszczania i rok po (17.12.2026); Dayana musi co jakiś czas ręcznie usuwać stare zgłoszenia w aplikacji.
- W dniu publikacji: wpisać datę „Obowiązuje od” w `/polityka-prywatnosci`.
- Przy przejściu na własną domenę: w `astro.config.mjs` zmienić `site` na domenę i `base` na `"/"`, włączyć `allowSearchEngines`.

## Plan pracy

1. Brief i styl, menu, stopka, hero
2. Reszta strony głównej
3. Zajęcia i cennik
4. O studiu + Instruktorki
5. Fundacja i klub + Kontakt
6. Aktualności + newsletter (gotowy formularz MailerLite albo Brevo)
7. Regulamin, polityka prywatności, cookies (szkic, treść zatwierdza Dayana)
8. Poprawki aplikacji (punkty 1–6 z audytu)
9. Testy na telefonie, SEO („pilates Szewce”, „barre Wrocław”), publikacja
10. Bufor na jedną rundę poprawek

Poza zakresem: płatności online, karnety w aplikacji, panel do edycji aktualności, lista rezerwowa. Domena będzie zarejestrowana na fundację.

## Czego jeszcze brakuje od Dayany

- Cena karnetu grupowego High Heels; czy ceny zajęć indywidualnych (120 zł/h) i w duecie/trio (200 zł/h) dotyczą High Heels, tańca dzieci czy obu (w cenniku są przy High Heels)
- Potwierdzenie niejasnych pozycji cennika: „Pilates 1x + reformer 1x (190 + 149 1h)”; czy karnet reformer 4 wejścia (680 zł) jest za osobę
- Akceptacja naszego szkicu opisu pilatesu dla kobiet w ciąży (`src/data/classes.ts`, „Na czym polega / Co zyskasz / Dla kogo”), najlepiej jej własny tekst w tym układzie
- Potwierdzenie aktualnego grafiku
- Pilates dla kobiet w ciąży: czy to zajęcia grupowe, kiedy się odbywają, kto prowadzi, czy zapis przez grafik online, czy pierwsze zajęcia są bezpłatne
- Czy w ofercie i cenniku nazywać czwartkowe zajęcia wspólnie, np. „Trening Spokojnego Umysłu / Stretching”, skoro w aplikacji mają etykietę „Stretching”
- Logo w dobrej jakości, grafika orchidei
- Zdjęcia: sala (do hero), zajęcia, Dayana, Basia (ten sam dzień i światło), dzieci za zgodą rodziców, wieczór przy świecach
- Lista szkoleń Basi, jeśli chce je pokazać (tekst o niej jest zaakceptowany)
- Misja fundacji w 2–3 zdaniach, opis klubu sportowego
- NIP fundacji
- Newsletter: konto MailerLite na maila studia (grupa „Newsletter”, formularz embedded z double opt-in) i kod formularza; adres wysyłki wpisać w `newsletterFormUrl` w `src/data/studio.ts`
- Zatwierdzenie szkicu polityki prywatności (`/polityka-prywatnosci`, miejsca [DO UZUPEŁNIENIA]), najlepiej z kimś, kto zna RODO
- Klucz Web3Forms do formularza pytań (web3forms.com, wygenerowany dla bloom.studio.bydayana@gmail.com, wpisać w `contactFormKey` w `src/data/studio.ts`)
