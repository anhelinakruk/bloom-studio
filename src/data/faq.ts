/**
 * Questions asked before a first class. Plain, short answers; the last two
 * come from Dayana's "wsad do strony.docx" (12.12.2026).
 */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: readonly FaqItem[] = [
  {
    question: "Czy muszę mieć doświadczenie?",
    answer:
      "Nie. W małej grupie instruktorka pokaże każde ćwiczenie i poprawi ustawienie, zanim zrobisz kolejne powtórzenie.",
  },
  {
    question: "Ile kosztują pierwsze zajęcia?",
    answer:
      "Pierwsze zajęcia grupowe są bezpłatne, również taniec dla dzieci. Oferta nie obejmuje reformera ani indywidualnych treningów dla kobiet w ciąży.",
  },
  {
    question: "Ile osób jest na zajęciach?",
    answer:
      "Najwyżej sześć, w grupach tanecznych dla dzieci najwyżej pięć. Grupa rusza, gdy zapiszą się co najmniej cztery osoby.",
  },
  {
    question: "Jak umówić się na reformer?",
    answer:
      "Termin ustalamy SMS-em lub telefonicznie. Zajęcia odbywają się indywidualnie albo w duecie.",
  },
  {
    question: "Co zabrać na zajęcia?",
    answer:
      "Wygodny strój. Cały sprzęt znajduje się w studiu, więc nie musisz przynosić maty ani przyborów.",
  },
  {
    question: "Jak odwołać zajęcia?",
    answer:
      "Nieobecność można zgłosić maksymalnie 3 godziny przed zajęciami. Odwołane zajęcia można odrobić w ciągu dwóch tygodni na dowolnych zajęciach.",
  },
];
