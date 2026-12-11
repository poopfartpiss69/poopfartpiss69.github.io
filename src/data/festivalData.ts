export type StageId =
  | 'all'
  | 'grease-pit'
  | 'locked-bedroom'
  | 'meat-locker'
  | 'sewer-pipe';

export interface LineupAct {
  id: string;
  name: string;
  role: string;
  stage: Exclude<StageId, 'all'>;
  stageName: string;
  setTime: string;
  billing: 'Headliner' | 'Sub-Headliner' | 'Special Disaster' | 'Clearance Slot';
  note: string;
}

export interface VipPackage {
  id: string;
  name: string;
  tierLabel: string;
  price: number;
  tagline: string;
  perks: string[];
  imageUrl?: string;
}

export interface MerchItem {
  id: string;
  name: string;
  category: 'Apparel' | 'Artifacts' | 'Clearance' | 'Real Estate';
  price: number;
  tierNote: string;
  description: string;
  variants: string[];
  imageUrl?: string;
  svgTheme: 'hoodie' | 'mug' | 'vinyl' | 'clearance' | 'books' | 'deed';
}

export const FESTIVAL_IMAGES = {
  heroPoster: '/src/assets/images/hero_arbys_kong_poster_1797025437760.jpg',
  kongVenue: '/src/assets/images/kong_studios_venue_1797025436432.jpg',
  greaseHoodie: '/src/assets/images/merch_grease_hoodie_1797025436453.jpg',
  roachMug: '/src/assets/images/merch_roach_mug_1797025436154.jpg',
  consoleVinyl: '/src/assets/images/merch_console_vinyl_1797025436339.jpg',
  meatSanctuary: '/src/assets/images/vip_meat_sanctuary_1797025436556.jpg',
} as const;

export const STAGE_FILTERS: { id: StageId; label: string }[] = [
  { id: 'all', label: 'All Stages' },
  { id: 'grease-pit', label: 'Grease Pit Main' },
  { id: 'locked-bedroom', label: "2-D's Locked Bedroom" },
  { id: 'meat-locker', label: 'The Meat Locker' },
  { id: 'sewer-pipe', label: 'Sewer Pipe Stage' },
];

export const LINEUP_ACTS: LineupAct[] = [
  {
    id: 'rod-wave',
    name: 'Rod Wave',
    role: 'Festival Host & Headliner',
    stage: 'grease-pit',
    stageName: 'Grease Pit Main',
    setTime: 'Fri · 11:30 PM',
    billing: 'Headliner',
    note: 'Singing three hours of soul-crushing heartbreak ballads while deep-frying Beef ’n Cheddars on stage because Arby’s is ASS.',
  },
  {
    id: 'murdoc-niccals',
    name: 'Murdoc Niccals',
    role: 'Unauthorized Venue Landlord',
    stage: 'grease-pit',
    stageName: 'Grease Pit Main',
    setTime: 'Fri · 9:45 PM',
    billing: 'Headliner',
    note: 'Quietly forged 2-D, Russel, and Noodle’s signatures to lease Kong Studios for $850 and a pallet of Horsey Sauce.',
  },
  {
    id: 'matan-bill',
    name: 'Matan Evan & Bill Clinton',
    role: 'The Orthodox Reformed Rabbi Duo',
    stage: 'grease-pit',
    stageName: 'Grease Pit Main',
    setTime: 'Sat · 8:15 PM',
    billing: 'Headliner',
    note: 'Interrupting every set to ask the front row to name 10 books while Rabbi Bill Clinton blesses the curly fries.',
  },
  {
    id: 'squid-sisters',
    name: 'Squid Sisters',
    role: 'Callie & Marie',
    stage: 'locked-bedroom',
    stageName: "2-D's Locked Bedroom",
    setTime: 'Sat · 7:00 PM',
    billing: 'Sub-Headliner',
    note: 'Performing Calamari Inkantation from a barricaded guest room until the Arby’s grease mist ruins their gear.',
  },
  {
    id: 'off-the-hook',
    name: 'Off the Hook',
    role: 'Pearl & Marina',
    stage: 'locked-bedroom',
    stageName: "2-D's Locked Bedroom",
    setTime: 'Sat · 9:00 PM',
    billing: 'Sub-Headliner',
    note: 'Pearl yells into a broken Arby’s drive-thru intercom while Marina tries to hack Kong Studios’ alarm system.',
  },
  {
    id: 'deep-cut',
    name: 'Deep Cut',
    role: 'Shiver, Frye & Big Man',
    stage: 'grease-pit',
    stageName: 'Grease Pit Main',
    setTime: 'Sun · 6:30 PM',
    billing: 'Sub-Headliner',
    note: 'Big Man gets stuck in the Kong Studios freight elevator; Shiver and Frye rob the VIP meat safe.',
  },
  {
    id: 'trump',
    name: 'Donald Trump',
    role: 'Keynote Rambler',
    stage: 'meat-locker',
    stageName: 'The Meat Locker',
    setTime: 'Sat · 10:00 PM',
    billing: 'Special Disaster',
    note: 'Claims nobody builds a worse roast beef sandwich than Arby’s, refuses to answer a single question, rates the crowd 10/10.',
  },
  {
    id: 'big-yahu',
    name: 'Big Yahu (Benjamin Netanyahu)',
    role: 'Uninvited Co-Keynote',
    stage: 'meat-locker',
    stageName: 'The Meat Locker',
    setTime: 'Sat · 10:45 PM',
    billing: 'Special Disaster',
    note: 'Brings giant poster-board diagrams of Kong Studios’ plumbing directly onto a DJ booth with zero explanation.',
  },
  {
    id: 'putin',
    name: 'Vladimir Putin',
    role: 'Shirtless Bass Tech',
    stage: 'meat-locker',
    stageName: 'The Meat Locker',
    setTime: 'Sun · 9:15 PM',
    billing: 'Special Disaster',
    note: 'Spends 45 minutes lecturing a confused sound guy about 11th-century roast beef treaties.',
  },
  {
    id: 'stalin',
    name: 'Joseph Stalin',
    role: 'Commissar of Curly Fries',
    stage: 'meat-locker',
    stageName: 'The Meat Locker',
    setTime: 'Sun · 10:15 PM',
    billing: 'Special Disaster',
    note: 'Redistributes everyone’s Arby’s sauce packets equally, then edits Tom MacDonald out of the festival photos.',
  },
  {
    id: 'hasan',
    name: 'Hasan',
    role: 'The Way Too Political Guy',
    stage: 'locked-bedroom',
    stageName: "2-D's Locked Bedroom",
    setTime: 'Fri · 6:00 PM',
    billing: 'Special Disaster',
    note: 'Turns a 10-minute soundcheck into a four-hour geopolitical breakdown of fast-food franchise zoning laws.',
  },
  {
    id: 'ludwig',
    name: 'Ludwig',
    role: 'Desperate PR Handler',
    stage: 'locked-bedroom',
    stageName: "2-D's Locked Bedroom",
    setTime: 'Fri · 6:05 PM',
    billing: 'Special Disaster',
    note: 'Sprinting between stages with a headset begging sponsors not to pull out while Hasan keeps talking.',
  },
  {
    id: 'asmongold',
    name: 'Asmongold',
    role: 'The Stinky Sewer Rat',
    stage: 'sewer-pipe',
    stageName: 'Sewer Pipe Stage',
    setTime: 'All Weekend',
    billing: 'Special Disaster',
    note: 'Living rent-free inside Kong Studios’ storm drain next to a dead possum and 400 empty Dr Pepper cans.',
  },
  {
    id: 'plainrock124',
    name: 'Plainrock124',
    role: 'Hardware Demolitionist',
    stage: 'sewer-pipe',
    stageName: 'Sewer Pipe Stage',
    setTime: 'Sat · 4:30 PM',
    billing: 'Sub-Headliner',
    note: 'Boredom Smashing: Brand new sponsor laptops and Nintendo switches on top of cold roast beef sliders.',
  },
  {
    id: 'jason-lucia',
    name: 'Jason & Lucia (GTA VI)',
    role: 'Vice City Escapees',
    stage: 'grease-pit',
    stageName: 'Grease Pit Main',
    setTime: 'Sun · 11:00 PM',
    billing: 'Sub-Headliner',
    note: 'Only showed up to steal Murdoc’s Winnebago and clear a 5-star wanted level outside the studio gate.',
  },
  {
    id: 'bbnos',
    name: 'bbno$',
    role: 'Sub-3-Minute Viral Relief',
    stage: 'grease-pit',
    stageName: 'Grease Pit Main',
    setTime: 'Fri · 8:00 PM',
    billing: 'Sub-Headliner',
    note: 'The only performer who actually brought upbeat music and clean shirts, deeply regretting his booking.',
  },
  {
    id: 'erika-kirk',
    name: 'Erika Kirk',
    role: 'Acoustic Intermission',
    stage: 'locked-bedroom',
    stageName: "2-D's Locked Bedroom",
    setTime: 'Sat · 3:15 PM',
    billing: 'Special Disaster',
    note: 'Delivers an unexpectedly intense spoken-word set while people try to order Jamocha Shakes in the back.',
  },
  {
    id: 'diddy',
    name: 'Diddy',
    role: 'Baby Oil Slip-N-Slide Operator',
    stage: 'sewer-pipe',
    stageName: 'Sewer Pipe Stage',
    setTime: 'Sat · 11:55 PM',
    billing: 'Special Disaster',
    note: 'Security has been instructed to keep him locked inside an empty grease trap for everyone’s safety.',
  },
  {
    id: 'palm-beach-pete',
    name: 'Palm Beach Pete',
    role: 'Parking Lot Hypeman',
    stage: 'sewer-pipe',
    stageName: 'Sewer Pipe Stage',
    setTime: 'Fri · 5:00 PM',
    billing: 'Special Disaster',
    note: 'Selling lukewarm sun-baked Arby’s melts out of a leased Altima trunk near the iron gates.',
  },
  {
    id: 'sombr',
    name: 'Sombr',
    role: 'Who No One Likes',
    stage: 'sewer-pipe',
    stageName: 'Sewer Pipe Stage',
    setTime: 'Fri · 1:00 PM',
    billing: 'Clearance Slot',
    note: 'Scheduled exclusively during trash pickup; even the rats in Asmongold’s pipe put on noise-canceling headphones.',
  },
  {
    id: 'tom-macdonald',
    name: 'Tom MacDonald',
    role: 'Who Also No One Likes',
    stage: 'sewer-pipe',
    stageName: 'Sewer Pipe Stage',
    setTime: 'Sat · 12:30 PM',
    billing: 'Clearance Slot',
    note: 'Plays to a crowd of three unplugged deep fryers and one confused seagull.',
  },
  {
    id: 'dax',
    name: 'Dax',
    role: 'Who Also No One Likes',
    stage: 'sewer-pipe',
    stageName: 'Sewer Pipe Stage',
    setTime: 'Sun · 12:00 PM',
    billing: 'Clearance Slot',
    note: 'Was a janitor at Kong Studios before Murdoc handed him a broken microphone out of sheer spite.',
  },
];

export const VIP_PACKAGES: VipPackage[] = [
  {
    id: 'vip-dumpster',
    name: 'Behind-the-Dumpster Standing',
    tierLabel: 'Tier 01 · Uninsured Entry',
    price: 4.99,
    tagline: 'Stand in a puddle behind Kong Studios and squint through the chain-link fence.',
    perks: [
      'One lukewarm curly fry retrieved from the floor',
      'Shared breathing rights near Asmongold’s storm drain',
      'Mandatory NDA clearing Rod Wave of emotional damage',
    ],
  },
  {
    id: 'vip-pr-bunker',
    name: "Ludwig's Panic Control Booth",
    tierLabel: 'Tier 02 · Mid-Tier Mistake',
    price: 1850,
    tagline: 'Sit behind glass watching Hasan rant while sponsors actively cancel their wires.',
    perks: [
      'Noise-canceling headset tuned to block Sombr, Dax, and Tom MacDonald',
      'Two complimentary cans of Febreze',
      'Front-row view of Plainrock124 destroying a brand-new OLED',
    ],
  },
  {
    id: 'vip-sublease',
    name: "Murdoc's Illegal Sublease Suite",
    tierLabel: 'Tier 03 · Federal Misdemeanor',
    price: 69420,
    tagline: 'Sleep inside 2-D’s locked bedroom before Noodle returns from Japan.',
    perks: [
      'Unlimited warm Beef ’n Cheddar cheese fountain',
      'Getaway ride with Jason & Lucia when the police arrive',
      'Signed confession from Murdoc pretending Russel agreed to this',
    ],
    imageUrl: FESTIVAL_IMAGES.meatSanctuary,
  },
  {
    id: 'vip-rabbi-sanctuary',
    name: 'Orthodox Reformed Rabbi Meat Sanctuary',
    tierLabel: 'Tier 04 · Complete Financial Ruin',
    price: 420000,
    tagline: 'Private booth hosted by Matan Evan & Rabbi Bill Clinton with zero tough questions.',
    perks: [
      '10 hardcover blank books handed to you at gunpoint by Matan',
      'Personal escort away from Diddy’s slip-n-slide',
      'Lifetime ban from every legitimate Arby’s in North America',
    ],
  },
];

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: 'merch-hoodie',
    name: 'Kong Studios Grease-Stained Tour Hoodie',
    category: 'Apparel',
    price: 450.0,
    tierNote: 'Heavyweight 600gsm · Pre-Splattered',
    description: 'Guaranteed to smell like burnt cheddar and Rod Wave heartbreak tears straight out of the polybag.',
    variants: ['S', 'M', 'L', 'XL', '3XL (Grease Fit)'],
    imageUrl: FESTIVAL_IMAGES.greaseHoodie,
    svgTheme: 'hoodie',
  },
  {
    id: 'merch-vinyl',
    name: 'Rod Wave x Plainrock124 Smashed Console LP',
    category: 'Artifacts',
    price: 199.99,
    tierNote: '180g Horsey-Splatter Vinyl + Wii U Shards',
    description: 'Includes 42 minutes of soulful acoustic Arby’s slander and authentic sharp plastic fragments.',
    variants: ['Crimson Splatter', 'Shattered Edition'],
    imageUrl: FESTIVAL_IMAGES.consoleVinyl,
    svgTheme: 'vinyl',
  },
  {
    id: 'merch-roach-mug',
    name: "Asmongold's Pre-Molded Sewer Mug + VIP Lanyard",
    category: 'Artifacts',
    price: 8500.0,
    tierNote: '1 of 1 Biohazard Collectible',
    description: 'Pulled directly from the Kong Studios storm drain. Do not wash; the crust provides structural integrity.',
    variants: ['Original Crust', 'Extra Crust'],
    imageUrl: FESTIVAL_IMAGES.roachMug,
    svgTheme: 'mug',
  },
  {
    id: 'merch-nobody-likes',
    name: 'Sombr + Tom MacDonald + Dax Triple Clearance Box',
    category: 'Clearance',
    price: 0.03,
    tierNote: '99.99% Off · Please Take Them',
    description: 'Three CDs, three bumper stickers, and a handwritten apology from the festival booking intern.',
    variants: ['Standard Regret', 'Bulk Landfill Pack'],
    svgTheme: 'clearance',
  },
  {
    id: 'merch-matan-books',
    name: 'Matan Evan "Name 10 Books" Blank Anthology',
    category: 'Apparel',
    price: 75.0,
    tierNote: 'Zero Pages Printed · Rabbi Bill Approved',
    description: 'Carry 10 identical empty books so you never freeze up when Matan sprints toward you with a microphone.',
    variants: ['10-Book Bundle', 'Single Dummy Book'],
    svgTheme: 'books',
  },
  {
    id: 'merch-kong-deed',
    name: "Murdoc's Forged Kong Studios Property Deed",
    category: 'Real Estate',
    price: 1000000.0,
    tierNote: 'Not Legally Binding · Crayon Signature',
    description: 'Become the proud illegal owner of Kong Studios until Russel Hobbs throws you through the front gate.',
    variants: ['Standard Forgery', 'Notarized by Palm Beach Pete'],
    svgTheme: 'deed',
  },
];
