import type { SacramentMeeting } from "./types";

export const meetings: SacramentMeeting[] = [
  {
    id: 1,
    date: "2026-05-03",
    meetingType: "testimony",
    presiding: "Bishop Henry Udeh",
    conducting: "Brother Daniel Okafor",
    announcements: [
      "Ward temple trip is scheduled for Saturday morning.",
      "Youth activity will be held Wednesday at 6:30 PM.",
    ],
    openingHymn: { number: 2, title: "The Spirit of God" },
    openingPrayer: "Sister Amaka Obi",
    wardBusiness: [
      { description: "Release Brother James Mensah as assistant clerk." },
      { description: "Sustain Sister Grace Bello as Primary teacher." },
    ],
    stakeBusiness: false,
    sacramentHymn: { number: 173, title: "While of These Emblems We Partake" },
    speakers: [
      { name: "Open Congregation", topic: "Testimonies of Jesus Christ", type: "speaker" },
    ],
    closingHymn: { number: 220, title: "Lord, I Would Follow Thee" },
    closingPrayer: "Brother Chinedu Eze",
  },
  {
    id: 2,
    date: "2026-06-14",
    meetingType: "regular",
    presiding: "Bishop Henry Udeh",
    conducting: "Brother Peter Mensah",
    announcements: ["Ministering interviews continue this week.", "Choir practice follows the block."],
    openingHymn: { number: 85, title: "How Firm a Foundation" },
    openingPrayer: "Sister Mary Johnson",
    wardBusiness: [{ description: "Welcome new move-ins to the ward." }],
    stakeBusiness: true,
    sacramentHymn: { number: 169, title: "As Now We Take the Sacrament" },
    speakers: [
      { name: "Sister Ada Nwosu", topic: "Keeping Covenants", type: "speaker" },
      { name: "Ward Choir", topic: "I Stand All Amazed", type: "musical-number" },
      { name: "Brother Michael Brown", topic: "The Doctrine of Christ", type: "speaker" },
    ],
    closingHymn: { number: 308, title: "Love One Another" },
    closingPrayer: "Brother Samuel Lee",
  },
  {
    id: 3,
    date: "2026-06-21",
    meetingType: "regular",
    presiding: "Bishop Henry Udeh",
    conducting: "Brother Daniel Okafor",
    announcements: ["Relief Society service project donations are due Friday."],
    openingHymn: { number: 100, title: "Nearer, My God, to Thee" },
    openingPrayer: "Brother David Smith",
    wardBusiness: [{ description: "Sustain youth class presidencies." }],
    stakeBusiness: false,
    sacramentHymn: { number: 172, title: "In Humility, Our Savior" },
    speakers: [
      { name: "Sister Blessing Adeyemi", topic: "Faith in Daily Decisions", type: "speaker" },
      { name: "Brother Joseph Clark", topic: "Serving in the Lord's Way", type: "speaker" },
    ],
    closingHymn: { number: 241, title: "Count Your Blessings" },
    closingPrayer: "Sister Linda Carter",
  },
  {
    id: 4,
    date: "2026-06-28",
    meetingType: "stake",
    presiding: "President Williams",
    conducting: "Bishop Henry Udeh",
    announcements: ["Stake conference broadcast begins at 10:00 AM."],
    openingHymn: { number: 6, title: "Redeemer of Israel" },
    openingPrayer: "Brother Mark Evans",
    wardBusiness: [],
    stakeBusiness: true,
    sacramentHymn: { number: 170, title: "God, Our Father, Hear Us Pray" },
    speakers: [
      { name: "President Williams", topic: "Stake Conference Instruction", type: "speaker" },
    ],
    closingHymn: { number: 3, title: "Now Let Us Rejoice" },
    closingPrayer: "Sister Helen Wilson",
  },
  {
    id: 5,
    date: "2026-07-05",
    meetingType: "testimony",
    presiding: "Bishop Henry Udeh",
    conducting: "Brother Peter Mensah",
    announcements: ["Fast offering collection will begin after the meeting.", "Ward council meets at 1:30 PM."],
    openingHymn: { number: 136, title: "I Know That My Redeemer Lives" },
    openingPrayer: "Sister Naomi Reed",
    wardBusiness: [{ description: "Sustain Brother Caleb Young as elders quorum instructor." }],
    stakeBusiness: false,
    sacramentHymn: { number: 181, title: "Jesus of Nazareth, Savior and King" },
    speakers: [
      { name: "Open Congregation", topic: "Fast and testimony meeting", type: "speaker" },
    ],
    closingHymn: { number: 124, title: "Be Still, My Soul" },
    closingPrayer: "Brother Anthony Davis",
  },
];

export function getMeetings(date?: string): SacramentMeeting[] {
  const sortedMeetings = [...meetings].sort((a, b) => a.date.localeCompare(b.date));
  return date ? sortedMeetings.filter((meeting) => meeting.date === date) : sortedMeetings;
}

export function getMeetingById(id: number): SacramentMeeting | undefined {
  return meetings.find((meeting) => meeting.id === id);
}

export function getCurrentSundayMeeting(today = new Date()): SacramentMeeting {
  const currentSunday = new Date(today);
  currentSunday.setDate(today.getDate() - today.getDay());
  const currentSundayString = currentSunday.toISOString().slice(0, 10);

  const exactMeeting = meetings.find((meeting) => meeting.date === currentSundayString);
  if (exactMeeting) {
    return exactMeeting;
  }

  const pastMeetings = getMeetings().filter((meeting) => meeting.date <= currentSundayString);
  return pastMeetings.at(-1) ?? getMeetings()[0];
}
