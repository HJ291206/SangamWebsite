export type Category = "Flagship" | "Club Events" | "Collaborations" | "Vibrance '26" | "Campus Support";

export interface EventItem {
  name: string;
  date: string; // ISO yyyy-mm-dd
  participants: string;
  category: Category;
  summary: string;
  writeup?: string;
  image?: string;
}

export const base = import.meta.env.BASE_URL;
export const img = (n: string) => `${base}img/${n}`;

export const club = {
  name: "Sangam",
  hindi: "संगम",
  tagline: "The Uttar Pradesh Culture Club of VIT Chennai",
  // Add real handles here and they will appear on the Contact page and footer automatically.
  contact: {
    email: "",
    instagram: "",
    phone: "",
  },
};

export const stats = [
  { value: "22", label: "Events in 2025-26", note: "10 internal, 12 external" },
  { value: "3,251", label: "Participants", note: "across general events" },
  { value: "330", label: "Students supported", note: "at VIT-wide events" },
  { value: "20", label: "Event write-ups", note: "full reports for each event" },
];

export const pillars = [
  { title: "Music, dance and folklore", text: "Rasleela, Shiv Tandav and Ramayan skits keep the regional performing arts on the stage, taught and performed by our own members." },
  { title: "Literature and language", text: "Sanskrit shloka recitation in Ved Vani and conversations on Kabir and Premchand in Hindi Sahitya Samvad." },
  { title: "Festivals and community", text: "Holi as Rang Manch, a North Indian wedding as Band Baja Baraat, and a Raksha Bandhan with the campus security staff." },
  { title: "Play with a purpose", text: "Treasure hunts, doodle games and a murder mystery that quietly teach students about the food, places and history of UP." },
];

export const events: EventItem[] = [
  {
    name: "UDAY 3.0", date: "2025-08-10", participants: "250", category: "Flagship",
    summary: "The opening event of the year. Energetic performances introduced the club's vision and brought new members into the community.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQDc3rk4XjZDTr1TpMEUE88LAXIkVSyAPxSXYIZ0t9iWr7Q?e=80OpOo",
    image: img("uday-1.jpg"),
  },
  {
    name: "Rang Manch", date: "2026-03-03", participants: "600", category: "Flagship",
    summary: "A Holi celebration built around skits, performances and games, with thandai and a lot of colour. The biggest crowd of the year.",
    writeup: "https://vitacin-my.sharepoint.com/:w:/g/personal/asmi_singh2023_vitstudent_ac_in/IQD9IoYiM8B1SLFZQgIifK-QAQzPcMcr2jWJb9VrLfCN2Ys?e=j0FWGr",
    image: img("holi-2.jpg"),
  },
  {
    name: "Vijay Utsav", date: "2025-09-30", participants: "400+", category: "Flagship",
    summary: "Vijayadashami marked with a Ramayan skit and performances on victory, righteousness and devotion.",
    image: img("ramleela-1.jpg"),
  },
  {
    name: "VIT's Got Latent 2.0", date: "2026-02-08", participants: "400+", category: "Flagship",
    summary: "A high-energy, interactive show with competitive rounds that got students talking, laughing and joining in.",
    writeup: "https://docs.google.com/document/d/1KKDU6TYLME96RptkGy5gw14JZXPxS6Ku/edit?usp=sharing&ouid=101469780940458061245&rtpof=true&sd=true",
  },
  {
    name: "Band Baja Baraat", date: "2025-04-05", participants: "350", category: "Collaborations",
    summary: "An immersive North Indian wedding on campus, with music, dance and interactive set pieces.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQDyUQ2hBYr8Qb3mobH_Jk2fAVekHR-je-4mHUKkjQYGSLM?e=WSeV0d",
  },
  {
    name: "PRERNA", date: "2025-10-13", participants: "285", category: "Club Events",
    summary: "A fundraiser with culturally themed activities that raised awareness and contributions for a social cause.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/ERKAPHF5VcBOh2UDpEOTiooBvExAifgOYWULafJlQYevCg?e=znLvrp",
  },
  {
    name: "Khoj-e-Sangam", date: "2025-09-04", participants: "149", category: "Club Events",
    summary: "A campus-wide treasure hunt. Solo, duo and trio teams followed UP-inspired clues and scanned QR codes across VIT.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQBJN6scETrKSaifhmHk3RwJAU0eUZZWps2uM9Q0wFNh-o4?e=k9d3e1",
  },
  {
    name: "Movie Screening: Dangal", date: "2025-04-18", participants: "150", category: "Club Events",
    summary: "A relaxed screening at the Kamaraj Auditorium that brought students together for an evening out.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQBrZsneMMZ3QIjyGwP5RqUoARms4AFMTrDCT6TTUt5r_0M?e=ZacoW7",
  },
  {
    name: "Rasleela", date: "2025-09-19", participants: "70", category: "Club Events",
    summary: "Members taught the traditional Radha-Krishna dance forms. First-time dancers were on stage by the end of the session.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/EaZ11NTFWaNFiBXj4cgfGb4BzuRNuge1keMO1IlklzazDA?e=Gefb50",
  },
  {
    name: "Tarkon Ka Tamasha", date: "2025-09-22", participants: "50", category: "Club Events",
    summary: "An internal debate on the food and famous places of Uttar Pradesh, with structured arguments and plenty of friendly rivalry.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQDp-EIctK5SRb0B03AIIhG9AePNmxcqKPsL55J_RgB_vxA?e=tzQ5aM",
  },
  {
    name: "Yoga Day Session", date: "2025-06-21", participants: "40", category: "Collaborations",
    summary: "A virtual yoga session on Google Meet with the Trekking Club, led by a club member with professional yoga experience.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQC-CcLbVvBhQq88b1ovZAi9AeboWNQ_EngQtW7rRxXBb1g?e=lQtvB0",
  },
  {
    name: "Alumni Meet", date: "2025-08-15", participants: "40", category: "Club Events",
    summary: "Past members returned to share career stories and advice with current students, and to reconnect with the club.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQARxRYv1pkVQI2AkgkODc4bAS8eaVSDpeJyKEuztB-D9hU?e=TE628p",
  },
  {
    name: "Hindi Sahitya Samvad", date: "2025-06-04", participants: "37", category: "Club Events",
    summary: "An online session with Dr. Asha Rani Singh, a retired Hindi professor, on themes from Kabir's bhakti to Premchand's realism.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQCGHxyPp5BpTZOI5qHXpXvyATno5k5YGKFGIFqLh8NxXMk?e=JszyIS",
  },
  {
    name: "Kalakriti", date: "2025-07-31", participants: "20", category: "Club Events",
    summary: "An open mic for music, poetry, dance and other art forms, open to students from across campus.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQDjxOgxNKAjSqfobynYie4bAf6iRTONqR9C3rkYAWGxtA8?e=NTxyOc",
  },
  {
    name: "Ved Vani", date: "2025-09-04", participants: "20", category: "Club Events",
    summary: "Members recited shlokas and delivered monologues in Sanskrit to practise pronunciation and confidence.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQAkYrvl96leSrDhcO8-Xv7GAWw8QNJsgWg48tZuCMHdFpI?e=fVo6H4",
  },
  {
    name: "Guess the Mess", date: "2025-08-31", participants: "20", category: "Club Events",
    summary: "An online doodle-and-guess game on Scribbl, themed on the cities, food, heritage and history of UP.",
  },
  {
    name: "Gully Warfare", date: "2025-05-25", participants: "40", category: "Club Events",
    summary: "A free-entry squad tournament on Battlegrounds Mobile India for gaming enthusiasts.",
  },
  {
    name: "Prakritik Chhavi", date: "2025-06-05", participants: "20", category: "Collaborations",
    summary: "An Environment Day photography contest run with Project Mathura to promote sustainability.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQBz21paT1wRRKO7n9Y7XqUeARJ3aK47-U9qDjY-FPItZjk?e=2Haupl",
  },
  {
    name: "Desi Arcade", date: "2026-02-18", participants: "130", category: "Vibrance '26",
    summary: "Traditional Indian street games in an arcade-style setup, played competitively at Vibrance.",
  },
  {
    name: "The Last Clue Bleeds", date: "2026-02-21", participants: "180", category: "Vibrance '26",
    summary: "A live murder-mystery treasure hunt. Teams chased cryptic clues across campus to solve the case of Detective Raghav Verma.",
  },
  {
    name: "Horizon National Cultural Parade", date: "2026-02-20", participants: "24 dancers", category: "Campus Support",
    summary: "Sangam performed Shiv Tandav on a stage shared by 350+ participants from 19 states.",
  },
  {
    name: "Uttar Utsav", date: "2026-02-18", participants: "70", category: "Campus Support",
    summary: "The northern states' cultural corner at Vibrance, with performances, music, dance and open mic.",
  },
  {
    name: "Viksit Bharat Conference", date: "2025-07-26", participants: "20", category: "Campus Support",
    summary: "A cultural performance at the MG Auditorium on the music, dance and traditions of Uttar Pradesh.",
  },
  {
    name: "Raksha Bandhan with Security Staff", date: "2025-08-09", participants: "23", category: "Campus Support",
    summary: "Students tied rakhis to the campus security guards to thank them for looking after everyone.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQD4ScAXVwWySaJo1W-EwnO_Aexv1uwMT1DogS7p9CXt5C8?e=Fg2Vyt",
  },
  {
    name: "No Fear Zone", date: "2025-08-14", participants: "100", category: "Campus Support",
    summary: "An Anti-Ragging Week activity at Clock Court with student interviews, thumb painting and mini-games.",
    writeup: "https://1drv.ms/w/c/fcf319dd7fcc899c/IQBwp759fseESrODqLRNWA0TAQrhL96ZGyx6sEgcI_yy1qU?e=j2sOpI",
  },
  {
    name: "Sardar@150 Unity March", date: "2025-11-05", participants: "12", category: "Campus Support",
    summary: "Members joined the march marking Sardar Vallabhbhai Patel's 150th birth anniversary, from Netaji Auditorium to the Main Gate.",
  },
];

export const categories: ("All" | Category)[] = ["All", "Flagship", "Club Events", "Collaborations", "Vibrance '26", "Campus Support"];

export const gallery = [
  { src: img("holi-1.jpg"), alt: "Rang Manch stage decorated for Holi", caption: "Rang Manch, Holi 2026" },
  { src: img("holi-3.jpg"), alt: "Performers dancing on the Rang Manch stage at night", caption: "Rang Manch, Holi 2026" },
  { src: img("holi-4.jpg"), alt: "Dance line on the Rang Manch stage", caption: "Rang Manch, Holi 2026" },
  { src: img("holi-5.jpg"), alt: "Games at the Rang Manch stalls", caption: "Games at Rang Manch" },
  { src: img("ramleela-1.jpg"), alt: "Sangam Rasleela stage at VIT Chennai", caption: "Ramleela, 30 Sep 2025" },
  { src: img("ramleela-3.jpg"), alt: "Cup game stall run by Sangam members", caption: "Game stalls, 30 Sep 2025" },
  { src: img("ramleela-4.jpg"), alt: "Members at the Santulan Yatra game stall", caption: "Santulan Yatra stall" },
  { src: img("uday-1.jpg"), alt: "Club members at UDAY", caption: "UDAY 3.0" },
  { src: img("uday-3.jpg"), alt: "Sangam member at UDAY", caption: "UDAY 3.0" },
  { src: img("uday-4.jpg"), alt: "Club members at UDAY", caption: "UDAY 3.0" },
  { src: img("uday-5.jpg"), alt: "Stage preparation at the auditorium", caption: "Backstage at UDAY" },
  { src: img("ramleela-5.jpg"), alt: "Event stalls on campus", caption: "On campus, 30 Sep 2025" },
];

export function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
