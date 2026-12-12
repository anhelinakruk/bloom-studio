/**
 * Classes offered at the studio: one list for the home page cards and the
 * full descriptions on /zajecia.
 *
 * The descriptions are Dayana's own texts from "wsad do strony.docx"
 * (12.12.2026), kept as she wrote them; only typos are fixed. `text` is the
 * short line on the home page cards, `details` the rest shown on /zajecia.
 *
 * Times follow the booking app as of 9.11.2026. The Instagram schedule
 * differs and Dayana still has to confirm which one is current.
 */
import matPhoto from "../images/dayana-cwiczy.jpg";
import barrePhoto from "../images/dayana-basia-barre.jpg";
import reformerPhoto from "../images/dayana-na-reformerze.jpg";
import stretchingPhoto from "../images/basia-cwiczy-na-macie.jpg";
import eveningPhoto from "../images/reformery-przy-lampkach.jpg";
import ballPhoto from "../images/pilka-przy-drazku.jpg";

/** A benefit line: an optional bold lead, then the rest of the sentence */
export interface Benefit {
  lead?: string;
  text: string;
}

/**
 * `who` is the instructor line; `format` is a short label shown as a badge.
 * A class shows either a real photo or a placeholder naming the one missing.
 */
export type ClassItem = {
  id?: string;
  name: string;
  when?: string;
  duration?: string;
  who?: string;
  format?: string;
  text: string;
  /** The three parts of the full description, each a fold on /zajecia */
  details?: {
    about: readonly string[];
    /** Plain text, or a list of benefits with bold leads */
    benefits: string | readonly Benefit[];
    forWhom: string;
  };
} & (
  | { photo: ImageMetadata; alt: string; position?: string }
  | { pending: string }
);

/** Offer confirmed in the Facebook post supplied by the client on 12.11.2026. */
export const pregnancyPilates = {
  id: "pilates-w-ciazy",
  name: "Pilates dla kobiet w ciąży",
  who: "Treningi indywidualne",
  text: "Indywidualne treningi pilatesu dla przyszłych mam, które chcą zadbać o ruch i dobre samopoczucie w czasie ciąży.",
  // Our draft, not Dayana's: waiting for her approval
  details: {
    about: [
      "Trening jeden na jeden, dopasowany do etapu ciąży i do tego, jak się czujesz danego dnia. Skupiamy się na oddechu, łagodnym wzmacnianiu mięśni i ustawieniu ciała.",
    ],
    benefits:
      "Silniejsze plecy i lepsza postawa, gdy brzuch rośnie, spokojniejszy oddech i ruch, po którym czujesz się lepiej.",
    forWhom:
      "Dla przyszłych mam, które chcą ćwiczyć bezpiecznie, pod okiem instruktorki. Przed rozpoczęciem treningów skonsultuj się z lekarzem prowadzącym ciążę.",
  },
  photo: ballPhoto,
  alt: "Stopa w skarpetce opiera się na różowej piłce do pilatesu, obok mata i drążek.",
} satisfies ClassItem;

export const reformerClass = {
  id: "reformer",
  name: "Trening indywidualny lub w duecie na sprzętach",
  format: "Studio sprzętowe",
  when: "termin ustalamy SMS-em lub telefonicznie",
  duration: "50 minut",
  text: "Praca 1:1 lub 2:1 na profesjonalnych maszynach do klasycznego pilatesu: Reformer, Krzesło (Wunda Chair), Spine Corrector oraz Cadillac.",
  details: {
    about: [
      "Trening szyty dokładnie na miarę Twojej anatomii, celów lub zaleceń fizjoterapeutycznych. Specjalistyczne sprężyny i konstrukcje maszyn pomagają zrozumieć ruch – tam, gdzie trzeba, wspierają i odciążają kręgosłup, a w innych momentach stawiają precyzyjny opór.",
    ],
    benefits:
      "Najszybsze i najbardziej precyzyjne efekty w pracy z ciałem, bezpieczny powrót do sprawności po urazach czy ciąży, możliwość przepracowania indywidualnych ograniczeń ruchowych.",
    forWhom:
      "Dla osób z konkretnymi dolegliwościami bólowymi, wracających po kontuzjach, ceniących pełną prywatność lub chcących nauczyć się perfekcyjnej techniki pod okiem certyfikowanego instruktora.",
  },
  photo: reformerPhoto,
  alt: "Instruktorka ćwiczy na reformerze, opierając dłonie na drążku.",
} satisfies ClassItem;

export const classes: readonly ClassItem[] = [
  {
    id: "pilates-na-macie",
    name: "Klasyczny Pilates",
    format: "Mata + drobny sprzęt",
    when: "pon., wt., śr., czw.",
    duration: "[DO UZUPEŁNIENIA]",
    who: "Prowadzą: Dayana i Basia",
    text: "Mądry ruch u podstaw. Zbuduj silne centrum, odciąż kręgosłup i odzyskaj lekkość w codziennym funkcjonowaniu.",
    details: {
      about: [
        "Klasyczny pilates to znacznie więcej niż spokojne rozciąganie na macie. To precyzyjny system ćwiczeń stworzony po to, by wzmacniać mięśnie głębokie (tzw. centrum / core), które na co dzień podtrzymują nasz kręgosłup i narządy wewnętrzne.",
        "W Bloom Studio pracujemy zgodnie z założeniami klasycznej metody – liczy się tu kontrola, płynność, oddech i dokładność, a nie liczba powtórzeń czy pośpiech. Zajęcia urozmaicamy drobnym sprzętem (takim jak piłki, obręcze magic circle, taśmy czy wałki), który pomaga lepiej poczuć pracę konkretnych partii mięśniowych i ułatwia wykonanie ruchu osobom początkującym.",
      ],
      benefits: [
        {
          lead: "Ulgę dla kręgosłupa:",
          text: "Wzmocnisz gorset mięśniowy, co realnie zmniejsza bóle pleców i karku wynikające z siedzącego trybu życia lub pracy fizycznej.",
        },
        {
          lead: "Lepszą postawę i równowagę:",
          text: "Otworzysz klatkę piersiową, wycofasz zaokrąglone barki i nauczysz ciało poruszać się z większą lekkością.",
        },
        {
          lead: "Głęboką siłę bez obciążania stawów:",
          text: "Wzmacniasz całe ciało w sposób bezpieczny, bez podskoków i gwałtownych szarpnięć.",
        },
        {
          lead: "Wyciszenie głowy:",
          text: "Koncentracja na oddechu i precyzji sprawia, że przez godzinę myślisz wyłącznie o swoim ciele – to najlepszy reset po stresującym dniu.",
        },
      ],
      forWhom:
        "Dla każdego – niezależnie od wieku i aktualnej formy. Dzięki temu, że ćwiczymy w maksymalnie 6-osobowych grupach, instruktor na bieżąco koryguje ustawienie Twojego ciała i dopasowuje poziom trudności ćwiczeń do Twoich możliwości (również jeśli wracasz do ruchu po przerwie lub kontuzji).",
    },
    photo: matPhoto,
    alt: "Instruktorka leży na macie i unosi jedną nogę w górę.",
  },
  {
    id: "barre",
    name: "Barre",
    format: "Trening przy drążku baletowym",
    when: "pon. 19:00, śr. 18:00 i 19:00",
    duration: "[DO UZUPEŁNIENIA]",
    who: "Prowadzi: Dayana",
    text: "Siła, stabilizacja i smukła sylwetka. Trening inspirowany baletem, stworzony dla każdego – bez konieczności posiadania doświadczenia tanecznego.",
    details: {
      about: [
        "Barre to niezwykle skuteczny trening łączący elementy klasycznego pilatesu, treningu siłowego oraz ćwiczeń przy drążku baletowym. Niech nie zmyli Cię nazwa – na tych zajęciach nie uczymy się choreografii ani skomplikowanych kroków tanecznych. Drążek służy nam jako stabilne podparcie, które pozwala bezpiecznie ustawić ciało i precyzyjnie zaangażować mięśnie, o których istnieniu często nie wiemy.",
        "Pracujemy na małych zakresach ruchu i z niewielkim obciążeniem (ciężarki, piłki, gumy oporowe), co pozwala głęboko wzmocnić i wyrzeźbić mięśnie bez nadmiernego rozbudowywania masy i bez obciążania kręgosłupa.",
      ],
      benefits: [
        {
          lead: "Silne nogi, pośladki i brzuch:",
          text: "Precyzyjna praca w izolacji błyskawicznie ujędrnia dolne partie ciała i wzmacnia centrum.",
        },
        {
          lead: "Stabilizację stawów i lepszy balans:",
          text: "Ćwiczenia przy drążku doskonale wzmacniają stawy skokowe, kolana i biodra, poprawiając koordynację ruchową.",
        },
        {
          lead: "Zdrową, wyprostowaną sylwetkę:",
          text: "Praca nad ustawieniem miednicy i łopatek sprawia, że ciało staje się smuklejsze, a sylwetka naturalnie się wydłuża.",
        },
        {
          lead: "Zastrzyk endorfin:",
          text: "Barre ma nieco bardziej dynamiczny rytm niż klasyczny pilates – przyjemnie rozgrzewa ciało i daje satysfakcję z solidnego treningu, ale wciąż z pełnym poszanowaniem biomechaniki.",
        },
      ],
      forWhom:
        "Dla osób, które szukają czegoś bardziej dynamicznego niż klasyczna mata, chcą wzmocnić i ujędrnić ciało, ale nie lubią hałaśliwych zajęć fitness z podskokami. Nigdy nie tańczyłaś? Żaden problem – w naszej 6-osobowej grupie wszystkiego nauczysz się krok po kroku pod czujnym okiem instruktora.",
    },
    photo: barrePhoto,
    alt: "Dayana i Basia przy drążku do barre stoją na jednej nodze i układają z rąk serce nad głowami.",
    position: "50% 40%",
  },
  reformerClass,
  pregnancyPilates,
  {
    name: "Trening Spokojnego Umysłu",
    format: "Body & Mind / Relaksacja w ruchu",
    when: "czw. 20:00",
    who: "Prowadzi: Basia",
    text: "Zwolnij tempo, rozluźnij napięcia i odzyskaj równowagę po intensywnym dniu.",
    details: {
      about: [
        "Łagodne zajęcia łączące świadomy oddech, elementy mobilizacji kręgosłupa, delikatny stretching powięziowy oraz techniki wyciszające układ nerwowy. Zero presji i wysiłku „na maksa”.",
      ],
      benefits:
        "Redukcja stresu i przebodźcowania, uwolnienie napięć zgromadzonych w karku, barkach i biodrach, lepszy sen oraz głębokie poczucie regeneracji.",
      forWhom:
        "Dla osób przemęczonych, żyjących w ciągłym biegu, zmagających się ze stresem lub szukających łagodnego, kojącego wejścia w świat ruchu.",
    },
    photo: eveningPhoto,
    alt: "Sala wieczorem, reformery w świetle girland z lampkami.",
  },
  {
    name: "Stretching",
    when: "czw., godzina [DO UZUPEŁNIENIA]",
    who: "Prowadzi: Basia",
    text: "Rozciąganie i mobilność w spokojnym tempie. Nie musisz być rozciągnięta, żeby zacząć.",
    // Our draft, not Dayana's: waiting for her approval
    details: {
      about: [
        "Spokojne rozciąganie całego ciała i ćwiczenia na ruchomość stawów. Pracujemy z oddechem, a każdą pozycję robisz w swoim zakresie ruchu, bez szarpania i bez bólu.",
      ],
      benefits:
        "Bardziej elastyczne mięśnie, swobodniejszy ruch w biodrach, barkach i kręgosłupie, mniej napięcia po dniu przy biurku i lepsza regeneracja po innych treningach.",
      forWhom:
        "Dla każdego, także dla osób, które dziś nie sięgają dłońmi do podłogi. Dobre uzupełnienie pilatesu i barre.",
    },
    photo: stretchingPhoto,
    alt: "Instruktorka rozciąga się w łuku na macie, przed zieloną ścianą z logo Bloom.",
  },
  {
    name: "High Heels",
    format: "Taniec na obcasach",
    when: "pon. 20:00",
    who: "Prowadzi: Dayana",
    text: "Kobiecość, gracja i pewność siebie w bezpiecznej, wspierającej atmosferze.",
    details: {
      about: [
        "Zajęcia taneczne prowadzone przez doświadczoną instruktorkę tańca, podczas których uczysz się świadomego poruszania się na obcasach, płynności ruchu, pracy z postawą oraz zmysłowych, muzykalnych choreografii. Wszystko z ogromnym naciskiem na technikę i ochronę stawów.",
      ],
      benefits:
        "Ogromny wzrost pewności siebie, poprawa koordynacji, płynności chodu i świadomości własnego ciała, a także świetna zabawa i oderwanie się od codziennych obowiązków.",
      forWhom:
        "Dla każdej kobiety – niezależnie od tego, czy tańczyłaś wcześniej, czy dopiero stawiasz pierwsze kroki (dosłownie i w przenośni!). Mała grupa sprawia, że nie ma tu miejsca na wstyd czy ocenianie. (Możesz zacząć w skarpetkach lub ulubionych butach ze stabilnym obcasem).",
    },
    pending: "Zdjęcie: zajęcia High Heels",
  },
  {
    name: "Zajęcia taneczne dla dzieci",
    when: "6–8 lat: wt. 17:00 (Basia), 10–13 lat: pon. 17:00 (Dayana)",
    who: "Prowadzą: Basia i Dayana",
    text: "Radość z ruchu, zdrowa postawa i rozwój koordynacji od najmłodszych lat.",
    details: {
      about: [
        "Zajęcia prowadzone w duchu mądrej edukacji ruchowej – łączymy naukę prostych układów tanecznych i zabaw ruchowych z kształtowaniem prawidłowej postawy ciała, poczucia rytmu oraz świadomości przestrzeni.",
      ],
      benefits:
        "Zapobieganie wadom postawy, rozwój koordynacji i równowagi, nauka współpracy w grupie oraz zdrowe rozładowanie dziecięcej energii bez presji rywalizacji.",
      forWhom:
        "Dla dzieci, które kochają muzykę i ruch – w kameralnych grupach każde dziecko jest zauważone, czuje się bezpiecznie i rozwija się we własnym tempie.",
    },
    pending: "Zdjęcie: taniec dzieci, za zgodą rodziców",
  },
];

/** Shown after the class list on /zajecia, Dayana's text */
export const notSureWhere = {
  title: "Nie wiesz, od\u00a0czego zacząć?",
  text: "Zarówno Klasyczny Pilates, jak i Barre w Bloom Studio są przyjazne dla osób początkujących. Jeśli masz wątpliwości, zmagasz się z konkretnym bólem pleców lub dawno nie ćwiczyłaś – napisz do nas przed pierwszymi zajęciami. Pomożemy Ci wybrać najlepszy termin na start, a na miejscu zadbamy o każdy detal Twojego ruchu.",
};
