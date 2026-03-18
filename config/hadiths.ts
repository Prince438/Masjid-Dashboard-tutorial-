export interface Hadith {
  id: string;
  arabic?: string;
  text: string;
  source: string;
}

export const HADITHS: Hadith[] = [
  {
    id: "1",
    arabic: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ",
    text: "Actions are but by intentions.",
    source: "Reported by Bukhari & Muslim",
  },
  {
    id: "2",
    arabic: "الطُّهُورُ شَطْرُ الإِيمَانِ",
    text: "Cleanliness is half of faith.",
    source: "Reported by Muslim",
  },
  {
    id: "3",
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    text: "The best among you are those who learn the Qur'an and teach it.",
    source: "Reported by Bukhari",
  },
  {
    id: "4",
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    text: "A true Muslim is one from whose tongue and hand other Muslims are safe.",
    source: "Reported by Bukhari & Muslim",
  },
  {
    id: "5",
    arabic: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    text: "None of you truly believes until he loves for his brother what he loves for himself.",
    source: "Reported by Bukhari & Muslim",
  },
  {
    id: "6",
    arabic: "الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",
    text: "This world is a prison for the believer and a paradise for the disbeliever.",
    source: "Reported by Muslim",
  },
  {
    id: "7",
    text: "No people gather in one of the houses of Allah to recite the Book of Allah and study it together, except that tranquility descends upon them.",
    source: "Reported by Abu Dawud",
  },
];
