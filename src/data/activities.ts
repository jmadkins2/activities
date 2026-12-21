export type AppView = 'calendar' | 'schedule' | 'saved' | 'scan' | 'sync';

export interface Activity {
  id: string;
  day: number; // 1–30 in November 2026
  title: string;
  time: string;
  location: string;
  host?: string;
  notes?: string;
  isManual?: boolean;
  isFromScan?: boolean;
}

export interface ScannedEvent {
  id: string;
  day: number;
  time: string;
  title: string;
  location: string;
  sourceActivityId?: string;
}

export const PRINTED_CALENDAR_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBC_m8DeDS7JoZZmqn3825_tWngM6Xodltchen2s76FrqmQtp0K-deMzh-s9yDWHOFzdSNdSEx1jjWFh9_AlWOs-fOE6XLl19tHFyV9zP1my0DVVdawZHnTdZnMcD5HeEZPMRQ2Ghkep_Q-7dsJM0Ab36aKC7JNz5x4DD9-ptuEMxAadDK4dOCEokYi-U26hYcPhzHE84yGwg3YxifYVNExkEExe75ui0inf1Zk2oevAhoL1rOaQGZo6g';

export const DEFAULT_SAVED_IDS: string[] = ['nov-11-vet', 'nov-11-ollie', 'nov-26-mass'];

// Exact 60 November 2026 activities from Blue Palms Village at Fletcher Stitch designs (Nov 1 = Sunday)
export const BASE_ACTIVITIES: Activity[] = [
  // Week 1 (Nov 1–7)
  { id: 'nov-1-church', day: 1, title: 'Trips To Church', time: '8:45 AM', location: 'Transportation Schedule', host: 'Blue Palms Transportation', notes: 'Please check the Transportation Schedule at the front desk.' },
  { id: 'nov-1-mass', day: 1, title: 'Mass - Channel 16', time: '10:00 AM', location: 'Chapel (CH)', host: 'Chapel Broadcast', notes: 'Sunday Mass available in the Chapel or on Channel 16.' },
  { id: 'nov-1-vespers', day: 1, title: 'Vespers with Pastor Freddie Fritz', time: '5:00 PM', location: 'Chapel (CH)', host: 'Pastor Freddie Fritz', notes: 'Evening vespers service in the Chapel.' },

  { id: 'nov-2-flea', day: 2, title: 'Flea Market', time: '10:00 AM', location: '2nd Fl Btw B & C', host: 'Resident Bazaar', notes: 'Browse resident finds and treasures on the 2nd floor.' },
  { id: 'nov-2-chair', day: 2, title: 'Chair Dancing w/ Gail', time: '2:00 PM', location: 'Exercise Room (E)', host: 'Led by Gail', notes: 'Upbeat seated movement and music.' },
  { id: 'nov-2-bingo', day: 2, title: 'Penny BINGO', time: '2:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Activities Team', notes: 'Bring your pennies for friendly afternoon rounds.' },
  { id: 'nov-2-spero', day: 2, title: 'Entertainment with George Spero', time: '2:30 PM', location: 'Skylight Dining Room (SDR)', host: 'George Spero', notes: 'Live afternoon music in the Skylight Dining Room.' },
  { id: 'nov-2-water', day: 2, title: 'Water Aerobics w/ Tony', time: '5:00 PM', location: 'Pool (P)', host: 'Led by Tony', notes: 'Low-impact pool workout.' },

  { id: 'nov-3-bible', day: 3, title: 'Mission Hill Bible Study', time: '10:00 AM', location: 'Oasis (O)', host: 'Mission Hill Group', notes: 'Morning scripture study in the Oasis.' },
  { id: 'nov-3-zumba', day: 3, title: 'Fitness - Chair Zumba', time: '10:00 AM', location: 'Exercise Room (E)', host: 'Fitness Team', notes: 'Rhythmic seated cardio session.' },
  { id: 'nov-3-giftnook', day: 3, title: 'Gift Nook Open', time: '10:00 AM', location: 'Tower (T)', host: 'Volunteer Staff', notes: 'Stop by for cards, snacks, and gifts.' },
  { id: 'nov-3-bridge', day: 3, title: 'Bridge', time: '1:00 PM', location: 'Crossroads', host: 'Bridge Club', notes: 'Afternoon card tables open to all players.' },
  { id: 'nov-3-prayer', day: 3, title: 'Prayer & Support Group', time: '2:00 PM', location: 'Oasis (O)', host: 'Community Fellowship', notes: 'Quiet gathering for prayer and encouragement.' },
  { id: 'nov-3-happy', day: 3, title: 'Happy Hour', time: '5:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Hospitality Team', notes: 'Social hour with beverages and light bites.' },
  { id: 'nov-3-band', day: 3, title: 'Blue Notes Big Band', time: '7:00 PM', location: 'Skylight Dining Room (SDR)', host: 'Blue Notes Big Band', notes: 'Evening big band performance.' },

  { id: 'nov-4-mass', day: 4, title: 'Mass - Channel 16', time: '8:30 AM', location: 'Chapel (CH)', host: 'Chapel Broadcast', notes: 'Morning Mass in the Chapel or on Channel 16.' },
  { id: 'nov-4-ficare', day: 4, title: 'Ficare Bank', time: '9:30 AM', location: 'Tower (T)', host: 'Ficare Representative', notes: 'On-site banking assistance in the Tower.' },
  { id: 'nov-4-tech', day: 4, title: 'Tech Classes with Aiden', time: '10:00 AM', location: 'Crystal Dining Room (CDR)', host: 'Led by Aiden', notes: 'Bring your phone or tablet for hands-on help.' },
  { id: 'nov-4-bible', day: 4, title: 'Bible Study w/ Pastor Dave', time: '10:30 AM', location: '6th Fl Tower (T)', host: 'Pastor Dave', notes: 'Weekly study on the 6th floor of the Tower.' },
  { id: 'nov-4-cracker', day: 4, title: 'Trip To Cracker Barrel', time: '11:00 AM', location: 'Sign up in Lobby', host: 'Blue Palms Outings', notes: 'Please sign up in the lobby to reserve your seat.' },
  { id: 'nov-4-events', day: 4, title: 'Current Events Group', time: '3:00 PM', location: 'Exercise Room (E)', host: 'Resident Discussion', notes: 'Lively conversation on the week’s news.' },
  { id: 'nov-4-water', day: 4, title: 'Water Aerobics w/ Tony', time: '5:00 PM', location: 'Pool (P)', host: 'Led by Tony', notes: 'Low-impact pool workout.' },

  { id: 'nov-5-communion', day: 5, title: 'Bible Study + Communion', time: '9:30 AM', location: 'Crystal Dining Room (CDR)', host: 'Pastoral Care', notes: 'Morning study and communion service.' },
  { id: 'nov-5-publix', day: 5, title: 'Trip To Publix at Tampa Palms', time: '1:00 PM', location: 'Main Lobby Pickup', host: 'Blue Palms Transportation', notes: 'Afternoon grocery shuttle.' },
  { id: 'nov-5-bingo', day: 5, title: 'BINGO', time: '2:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Activities Team', notes: 'Thursday afternoon Bingo.' },
  { id: 'nov-5-ralph', day: 5, title: 'Entertainment w/ Ralph', time: '2:00 PM', location: 'Skylight Dining Room (SDR)', host: 'Ralph', notes: 'Live music in the Skylight Dining Room.' },
  { id: 'nov-5-jazz', day: 5, title: 'Autumn Beverage & Jazz Social', time: '3:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Activities Team', notes: 'Seasonal drinks and smooth jazz.' },

  { id: 'nov-6-walmart', day: 6, title: 'Trip To SuperWalmart & Aldi', time: '9:30 AM', location: 'Tower (T)', host: 'Blue Palms Transportation', notes: 'Morning shopping shuttle.' },
  { id: 'nov-6-movie', day: 6, title: 'Friday Movie Matinee', time: '2:00 PM', location: 'Movie Room (M)', host: 'Movie Club', notes: 'Afternoon feature film with popcorn.' },
  { id: 'nov-6-tea', day: 6, title: 'Friendsgiving Tea Party', time: '2:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Hospitality Team', notes: 'Warm tea, pastries, and fellowship.' },

  { id: 'nov-7-usf', day: 7, title: 'Trip to USF Publix & University Plaza', time: '9:00 AM', location: 'Main Lobby Pickup', host: 'Blue Palms Transportation', notes: 'Saturday morning shopping trip.' },
  { id: 'nov-7-bingo', day: 7, title: 'Bingo w/ Easy Living', time: '1:30 PM', location: 'Crystal Dining Room (CDR)', host: 'Easy Living', notes: 'Weekend Bingo with prizes.' },
  { id: 'nov-7-movie', day: 7, title: 'Saturday Movie Matinee', time: '2:00 PM', location: 'Movie Room (M)', host: 'Movie Club', notes: 'Weekend matinee screening.' },

  // Week 2 (Nov 8–14)
  { id: 'nov-8-vespers', day: 8, title: 'Vespers with Pastor Dave Haara', time: '5:00 PM', location: 'Chapel (CH)', host: 'Pastor Dave Haara', notes: 'Sunday evening vespers.' },
  { id: 'nov-9-gratitude', day: 9, title: 'Gratitude Gathering', time: '3:00 PM', location: 'Courtyard / Bird Cage (C)', host: 'Community Fellowship', notes: 'Afternoon reflection in the Courtyard.' },
  { id: 'nov-10-mens', day: 10, title: "Men's Group Meeting", time: '10:00 AM', location: 'Crystal Dining Room (CDR)', host: 'Resident Men’s Group', notes: 'Coffee and conversation.' },
  { id: 'nov-10-band', day: 10, title: 'Blue Notes Big Band', time: '7:00 PM', location: 'Skylight Dining Room (SDR)', host: 'Blue Notes Big Band', notes: 'Evening big band performance.' },

  { id: 'nov-11-mass', day: 11, title: 'Mass - Channel 16', time: '8:30 AM', location: 'Chapel (CH)', host: 'Chapel Broadcast', notes: 'Morning Mass in the Chapel or on Channel 16.' },
  { id: 'nov-11-bible', day: 11, title: 'Bible Study w/ Pastor Dave', time: '10:30 AM', location: '6th Fl Tower (T)', host: 'Pastor Dave', notes: 'Weekly study on the 6th floor of the Tower.' },
  { id: 'nov-11-carrabba', day: 11, title: "Trip To Carrabba's", time: '11:00 AM', location: 'Sign up in Lobby', host: 'Blue Palms Outings', notes: 'Sign up in the lobby for lunch outing.' },
  { id: 'nov-11-ollie', day: 11, title: 'Ollie Class Conversational Art Therapy', time: '11:00 AM', location: 'Activity Room (A)', host: 'Ollie Class', notes: 'Creative expression and conversation.' },
  { id: 'nov-11-vet', day: 11, title: 'Veterans Day Lunch', time: '11:00 AM', location: 'Crystal Dining Room (CDR)', host: 'Blue Palms Village', notes: 'Join fellow residents and staff as we honor our community veterans with a special three-course luncheon, live patriotic piano music, and table seating with friends. Sign up in lobby.' },
  { id: 'nov-11-water', day: 11, title: 'Water Aerobics w/ Tony', time: '5:00 PM', location: 'Pool (P)', host: 'Led by Tony', notes: 'Low-impact pool workout.' },

  { id: 'nov-12-paint', day: 12, title: 'Paint And Sip w/ Aiden', time: '3:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Led by Aiden', notes: 'Guided painting with refreshments.' },
  { id: 'nov-13-book', day: 13, title: 'Book Club', time: '10:00 AM', location: 'Oasis (O)', host: 'Resident Book Club', notes: 'Monthly book discussion in the Oasis.' },
  { id: 'nov-14-worship', day: 14, title: 'Campus Wide Worship Event!!!', time: '10:00 AM', location: 'Courtyard / Bird Cage (C)', host: 'Blue Palms Community', notes: 'Special outdoor worship gathering.' },
  { id: 'nov-14-crochet', day: 14, title: 'Crochet & Knitting Club', time: '2:00 PM', location: 'Activity Room (A)', host: 'Needlework Club', notes: 'Bring your current project or learn a stitch.' },

  // Week 3 (Nov 15–21)
  { id: 'nov-17-band', day: 17, title: 'Blue Notes Big Band', time: '7:00 PM', location: 'Skylight Dining Room (SDR)', host: 'Blue Notes Big Band', notes: 'Evening big band performance.' },
  { id: 'nov-18-lib', day: 18, title: 'Library 2 Go', time: '10:00 AM', location: 'Tower (T)', host: 'Mobile Library', notes: 'Check out large-print books and audiobooks.' },
  { id: 'nov-18-yuengling', day: 18, title: 'Trip To Yuengling Draft Haus & Kitchen', time: '11:00 AM', location: 'Sign up in Lobby', host: 'Blue Palms Outings', notes: 'Lunch outing — sign up in the lobby.' },
  { id: 'nov-18-bee', day: 18, title: 'Bee Club', time: '2:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Resident Bee Club', notes: 'Afternoon club gathering.' },
  { id: 'nov-19-duo', day: 19, title: 'Just Us Duo', time: '2:00 PM', location: 'Skylight Dining Room (SDR)', host: 'Just Us Duo', notes: 'Live acoustic duo performance.' },
  { id: 'nov-21-crabgrass', day: 21, title: 'Entertainment Crabgrass Cowboys', time: '2:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Crabgrass Cowboys', notes: 'Live bluegrass & country entertainment.' },

  // Week 4 & 5 (Nov 22–30)
  { id: 'nov-23-cocoa', day: 23, title: 'Warm Company And Hot Drinks Social', time: '3:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Hospitality Team', notes: 'Cozy afternoon drinks with neighbors.' },
  { id: 'nov-24-happy', day: 24, title: 'Friendsgiving Happy Hour', time: '5:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Hospitality Team', notes: 'Pre-Thanksgiving social hour.' },
  { id: 'nov-25-cheddars', day: 25, title: 'Trip To Cheddars', time: '11:00 AM', location: 'Sign Up Sheet In Lobby', host: 'Blue Palms Outings', notes: 'Lunch outing — sign up in lobby.' },
  { id: 'nov-26-mass', day: 26, title: 'Thanksgiving Mass - Channel 16', time: '10:00 AM', location: 'Chapel (CH)', host: 'Chapel Broadcast', notes: 'Thanksgiving Day Mass in the Chapel or on Channel 16.' },
  { id: 'nov-26-bingo', day: 26, title: 'BINGO', time: '2:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Activities Team', notes: 'Happy Thanksgiving! Afternoon Bingo.' },
  { id: 'nov-28-crochet', day: 28, title: 'Crochet & Knitting Club', time: '2:00 PM', location: 'Activity Room (A)', host: 'Needlework Club', notes: 'Saturday afternoon needlework gathering.' },
  { id: 'nov-30-bday', day: 30, title: 'Birthday Bash', time: '3:00 PM', location: 'Crystal Dining Room (CDR)', host: 'Blue Palms Community', notes: 'Celebrating all November birthdays with cake!' },
];

export const INITIAL_SCANNED_EVENTS: ScannedEvent[] = [
  { id: 'scan-1', sourceActivityId: 'nov-2-chair', day: 2, time: '2:00 PM', title: 'Chair Dancing w/ Gail', location: 'Exercise Room (E)' },
  { id: 'scan-2', sourceActivityId: 'nov-3-band', day: 3, time: '7:00 PM', title: 'Blue Notes Big Band', location: 'Skylight Dining Room (SDR)' },
  { id: 'scan-3', sourceActivityId: 'nov-4-tech', day: 4, time: '10:00 AM', title: 'Tech Classes with Aiden', location: 'Crystal Dining Room (CDR)' },
  { id: 'scan-4', sourceActivityId: 'nov-11-vet', day: 11, time: '11:00 AM', title: 'Veterans Day Lunch', location: 'Crystal Dining Room (CDR)' },
  { id: 'scan-5', sourceActivityId: 'nov-11-ollie', day: 11, time: '11:00 AM', title: 'Ollie Class Conversational Art Therapy', location: 'Activity Room (A)' },
  { id: 'scan-6', sourceActivityId: 'nov-14-worship', day: 14, time: '10:00 AM', title: 'Campus Wide Worship Event!!!', location: 'Courtyard / Bird Cage (C)' },
  { id: 'scan-7', sourceActivityId: 'nov-26-mass', day: 26, time: '10:00 AM', title: 'Thanksgiving Mass - Channel 16', location: 'Chapel (CH)' },
  { id: 'scan-8', sourceActivityId: 'nov-30-bday', day: 30, time: '3:00 PM', title: 'Birthday Bash', location: 'Crystal Dining Room (CDR)' },
];

export const PORTAL_HIGHLIGHT_IDS: string[] = ['nov-11-vet', 'nov-26-mass', 'nov-30-bday'];

export function getDayLabel(day: number): string {
  const date = new Date(2026, 10, day);
  const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
  return `${weekday}, Nov ${day}`;
}

export function getShortDayLabel(day: number): string {
  const date = new Date(2026, 10, day);
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  return `${weekday}, Nov ${day}`;
}

export function parseTimeToMinutes(timeStr: string): number {
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function compareActivities(a: Activity, b: Activity): number {
  if (a.day !== b.day) return a.day - b.day;
  return parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time);
}

export function isInWeek(day: number, week: 1 | 2 | 3 | 4): boolean {
  if (week === 1) return day >= 1 && day <= 7;
  if (week === 2) return day >= 8 && day <= 14;
  if (week === 3) return day >= 15 && day <= 21;
  return day >= 22 && day <= 30;
}
