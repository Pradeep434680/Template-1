import type { Memory, Photo, Song, Video, WeddingConfig, WeddingEvent } from "@/types/wedding";
import { royalRajasthan } from "./themes";

const photo = (file: string, alt: string, caption?: string, position?: string): Photo =>
  ({ src: `/media/${file}.webp`, alt, caption, position });

const cover: Photo = {
  ...photo("couple/cover", "Bride in a crimson lehenga and groom in an ivory sherwani beneath a sandstone arch", undefined, "72% 45%"),
  variants: [
    { src: "/media/couple/cover-400.webp", width: 400 }, { src: "/media/couple/cover-800.webp", width: 800 },
    { src: "/media/couple/cover-1200.webp", width: 1200 }, { src: "/media/couple/cover.webp", width: 1536 },
  ],
};
const bride = photo("couple/bride", "Bride in crimson with gold bridal jewellery", "Ananya", "center 35%");
const groom = photo("couple/groom", "Groom in an ivory sherwani and turban", "Aarav", "center 35%");
const together = photo("couple/arches", "Couple together at the palace arches", "A quiet moment in Udaipur");
const rings = photo("engagement/rings", "A close-up of the ring on the bride’s hand", "Two little circles, one big yes");
const proposal = photo("engagement/proposal", "Couple by the lake at sunset", "Where he asked");
const engaged = photo("engagement/exchange", "Couple exchanging engagement rings", "The easiest yes");
const henna = photo("mehndi/henna", "Palms covered in intricate henna", "Love written in little lines");
const mehndi = photo("mehndi/friends", "Bride in green celebrating with friends", "Among her favourite people");
const flowers = photo("haldi/marigolds", "Bright yellow and orange marigold blooms", "A morning made of marigolds");
const haldi = photo("haldi/bride", "Bride laughing in yellow at the Haldi", "A little turmeric, a lot of laughter");
const turmeric = photo("haldi/groom", "Family applying turmeric to the groom", "No one escaped the Haldi");
const sangeet = photo("sangeet/stage", "Sangeet performers under purple stage lighting", "The night the cousins took over");
const dancers = photo("sangeet/dance", "Guests dancing in navy and gold", "One more song");
const horse = photo("baraat/horse", "Groom arriving on a decorated horse", "The big arrival");
const procession = photo("baraat/procession", "Wedding guests dancing in the Baraat procession", "Follow the dhol");
const entrance = photo("varmala/entrance", "Bride walking under a pink floral canopy", "The walk toward each other");
const garlands = photo("varmala/exchange", "Couple exchanging wedding garlands", "A crown of flowers");
const roses = photo("varmala/flowers", "Pink floral wedding garlands", "Rose petals for luck");
const mandap = photo("phere/mandap", "Red and gold wedding mandap", "Under a canopy of flowers");
const fire = photo("phere/fire", "Sacred fire at the wedding ceremony", "Around the sacred flame");
const phere = photo("phere/rounds", "Couple walking the Saat Phere", "Seven steps together");
const knot = photo("phere/knot", "Red and ivory wedding fabrics tied together", "The knot");
const blessing = photo("phere/blessings", "Bride receiving a family blessing", "With all their blessings");
const hands = photo("phere/hands", "Bride and groom holding hands", "Hand in hand");
const farewell = photo("vidaai/embrace", "Bride and her mother embracing", "A hug to keep");
const car = photo("vidaai/car", "Family saying goodbye beside a vintage car", "Until the next visit");
const reception = photo("reception/couple", "Couple in evening reception attire", "The last evening of a beautiful week");
const dinner = photo("reception/venue", "Wedding reception room lit by candles", "Dinner by candlelight");
const group = photo("family/group", "Families gathered for a courtyard portrait", "Both families, one courtyard");
const friends = photo("family/friends", "Friends laughing at the wedding", "The friends who know every version of us");
const elders = photo("family/elders", "Older relatives smiling together", "The smiles we looked for first");
const kids = photo("family/children", "Children dancing at the wedding", "Small feet, big moves");

const engagementDance = photo("engagement/dance", "Couple dancing on the engagement terrace", "A small dance on the terrace");
const ringBox = photo("engagement/box", "An open ring box on champagne velvet", "A little velvet box");
const engagementFamily = photo("engagement/family", "Couple with relatives after exchanging rings", "Together after the ring ceremony");
const engagementFlowers = photo("engagement/flowers", "Ivory floral table at the engagement party", "Flowers for the terrace");
const hennaArtist = photo("mehndi/artist", "Artist drawing henna on the bride’s hand", "The first lines");
const mehndiBride = photo("mehndi/bride", "Bride in green showing her decorated palms", "Palms up");
const mehndiSongs = photo("mehndi/singing", "Women singing at the Mehndi", "An afternoon of songs");
const mehndiCourtyard = photo("mehndi/courtyard", "Courtyard dressed for the Mehndi", "A courtyard in green");
const haldiGrandmother = photo("haldi/grandmother", "Grandmother smiling with a bowl of turmeric", "Nani and the turmeric");
const haldiHands = photo("haldi/hands", "Hands stained with turmeric during the Haldi", "Turmeric everywhere");
const haldiCousins = photo("haldi/cousins", "Cousins laughing as water splashes at the Haldi", "So much for staying dry");
const haldiBowls = photo("haldi/bowls", "Bowls of turmeric beside marigolds", "Ready for the morning");
const sangeetParents = photo("sangeet/parents", "Parents dancing under fairy lights", "They had been practising");
const sangeetCousins = photo("sangeet/cousins", "Cousins performing a synchronized dance", "The cousin choreography");
const sangeetCouple = photo("sangeet/couple", "Bride and groom dancing under a spotlight", "Our turn on the dance floor");
const sangeetCourtyard = photo("sangeet/courtyard", "Outdoor Sangeet stage illuminated at night", "Just before the music began");
const dhol = photo("baraat/dhol", "Dhol drummer playing in the Baraat", "The first sound we heard");
const baraatGate = photo("baraat/gate", "Wedding procession entering a palace gate", "Through the palace gate");
const baraatUncles = photo("baraat/uncles", "Uncles dancing in red turbans", "The uncles led the way");
const baraatWave = photo("baraat/wave", "Groom waving above the Baraat procession", "A wave from above");
const varmalaLaugh = photo("varmala/laughter", "Groom laughing during the exchange of garlands", "A moment of laughter");
const varmalaPetals = photo("varmala/petals", "Rose petals falling over the newly garlanded couple", "A shower of petals");
const seated = photo("phere/seated", "Bride and groom seated beneath the mandap", "Under the mandap");
const priest = photo("phere/priest", "Wedding priest tending the sacred fire", "Tending the sacred flame");
const vidaaiHands = photo("vidaai/hands", "Bride holding her mother’s hands beside the car", "One more moment together");
const vidaaiFather = photo("vidaai/father", "Father embracing the bride at her farewell", "A farewell hug");
const receptionDance = photo("reception/dance", "Bride and groom dancing at the reception", "An evening dance");
const receptionFlowers = photo("reception/flowers", "Candles and florals on a reception table", "The table by candlelight");
const receptionGroup = photo("reception/guests", "Bride and groom posing with reception guests", "One last group photograph");
const receptionToast = photo("reception/toast", "Friends raising a toast at the reception", "A toast from old friends");
const generations = photo("family/generations", "Grandparents and children laughing together", "Generations together");
const stairs = photo("family/stairs", "Family sharing a moment on sandstone steps", "On the palace steps");

const songs: Song[] = [
  { title: "Lake at Dusk", src: "/media/music/lake-at-dusk.mp3" },
  { title: "Marigold Morning", src: "/media/music/marigold-morning.mp3" },
  { title: "Homeward", src: "/media/music/homeward.mp3" },
];

const films: Video[] = [
  { id: "marigold", title: "A Morning of Marigolds", description: "A short photo film from the Haldi.", src: "/media/videos/marigold.mp4", poster: haldi },
  { id: "dance", title: "The Night We Danced", description: "A short photo film from the Sangeet.", src: "/media/videos/dance.mp4", poster: sangeet },
  { id: "arrival", title: "Follow the Dhol", description: "A short photo film from the Baraat.", src: "/media/videos/arrival.mp4", poster: procession },
];

const promises: Memory[] = [
  { title: "Nourish", text: "To make a home where we are both cared for." },
  { title: "Strengthen", text: "To lend each other courage when the road is difficult." },
  { title: "Build", text: "To build a life with patience and generosity." },
  { title: "Delight", text: "To make room for joy in ordinary days." },
  { title: "Cherish", text: "To cherish the people who have brought us here." },
  { title: "Grow", text: "To keep learning who we are, together and apart." },
  { title: "Choose", text: "To choose friendship and love through every season." },
];

const ceremonies: WeddingEvent[] = [
  {
    id: "engagement", order: 1, enabled: true, title: "Engagement", subtitle: "The easiest yes", date: "20 September 2026",
    composition: "duet",
    time: "5:00 PM", transition: "rise",
    music: [songs[0]],
    description: "On a terrace overlooking the lake, our families gathered for the ring ceremony. Aarav practised his little speech for a week and forgot every word the moment Ananya smiled.",
    cover: engaged, photos: [rings, engagementDance, ringBox, engagementFamily, engagementFlowers], layout: "editorial",
    colors: { background: "#f6edde", ink: "#49332a", accent: "#8b613b" },
  },
  {
    id: "mehndi", order: 2, enabled: true, title: "Mehndi", subtitle: "Love written in henna", date: "23 November 2026",
    composition: "cascade",
    time: "3:00 PM", transition: "soft",
    music: [songs[1]],
    description: "The courtyard filled with music while the artists drew vines and tiny birds across Ananya’s palms. Her sisters spent the afternoon trying to find Aarav’s initials in the pattern.",
    cover: mehndi, photos: [henna, mehndi, hennaArtist, mehndiBride, mehndiSongs, mehndiCourtyard], layout: "scrapbook", decoration: "henna",
    colors: { background: "#e8eee1", ink: "#234536", accent: "#426548" },
  },
  {
    id: "haldi", order: 3, enabled: true, title: "Haldi", subtitle: "A morning made of marigolds", date: "24 November 2026",
    composition: "polaroids",
    time: "10:00 AM", transition: "rise",
    description: "The morning began with careful little dabs of turmeric and ended with everyone in the splash zone. Ananya’s grandmother laughed so hard she had to hand the bowl to someone else.",
    cover: haldi, photos: [turmeric, flowers, haldiGrandmother, haldiHands, haldiCousins, haldiBowls], layout: "scrapbook", decoration: "marigold", videos: [films[0]], music: [songs[1]],
    colors: { background: "#fbeecc", ink: "#5b350f", accent: "#905515" },
  },
  {
    id: "sangeet", order: 4, enabled: true, title: "Sangeet", subtitle: "When the courtyard came alive", date: "24 November 2026",
    composition: "ribbon",
    time: "7:00 PM", transition: "zoom",
    music: [songs[1]],
    description: "The cousins had rehearsed for weeks. The parents had secretly rehearsed for longer. By the final song the dance floor had spilled out into the courtyard.",
    cover: sangeet, photos: [sangeet, dancers, sangeetParents, sangeetCousins, sangeetCouple, sangeetCourtyard], layout: "video", decoration: "lights", videos: [films[1]],
    colors: { background: "#201b35", ink: "#f8eddb", accent: "#dfb66f" },
  },
  {
    id: "baraat", order: 5, enabled: true, title: "Baraat", subtitle: "Follow the dhol", date: "25 November 2026",
    composition: "triptych",
    time: "4:30 PM", transition: "zoom",
    music: [songs[1]],
    description: "Aarav could hear the dhol long before he saw his procession. His uncles danced the entire way to the palace gate, stopping only to wave up at the balconies.",
    cover: horse, photos: [procession, dhol, baraatGate, baraatUncles, baraatWave], layout: "cinematic", videos: [films[2]],
    colors: { background: "#711f28", ink: "#fff1df", accent: "#f0bf76" },
  },
  {
    id: "varmala", order: 6, enabled: true, title: "Varmala", subtitle: "Under a shower of roses", date: "25 November 2026",
    composition: "duet",
    time: "5:45 PM", transition: "soft",
    description: "Ananya walked in beneath a canopy held by her brothers. For a second the courtyard went quiet, then came the laughter and the petals as the two exchanged garlands.",
    cover: garlands, photos: [entrance, garlands, roses, varmalaLaugh, varmalaPetals], layout: "cinematic", decoration: "petals",
    colors: { background: "#f7e5e5", ink: "#632c41", accent: "#91506a" },
  },
  {
    id: "phere", order: 7, enabled: true, title: "Saat Phere", subtitle: "Around the sacred fire", date: "25 November 2026",
    composition: "cascade",
    time: "7:00 PM", transition: "zoom",
    music: [songs[0]],
    description: "Under the mandap, the priest guided us through the rituals while our families sat close. As we walked around the fire, the celebrations softened into a moment we could take in together.",
    cover: phere, photos: [mandap, fire, phere, knot, blessing, hands, seated, priest], layout: "cinematic", decoration: "diya", promises,
    colors: { background: "#461f2a", ink: "#fbefdf", accent: "#ecc385" },
  },
  {
    id: "vidaai", order: 8, enabled: true, title: "Vidaai", subtitle: "A hug to keep", date: "25 November 2026",
    composition: "portraits",
    time: "9:00 PM", transition: "soft",
    music: [songs[2]],
    description: "The goodbyes began at the palace steps, with long hugs and blessings. Ananya’s mother tucked a rose into her hand and asked her to send a message when she got home.",
    cover: farewell, photos: [farewell, car, vidaaiHands, vidaaiFather], layout: "emotional",
    colors: { background: "#f3e9e1", ink: "#60433e", accent: "#8e584e" },
  },
  {
    id: "reception", order: 9, enabled: true, title: "Reception", subtitle: "One last evening together", date: "27 November 2026",
    composition: "triptych",
    time: "7:30 PM", transition: "rise",
    music: [songs[0]],
    description: "We read the notes our friends had left at dinner, slipped away for a few portraits, then came back for a final dance with everyone who had made the week feel like home.",
    cover: reception, photos: [reception, dinner, receptionDance, receptionFlowers, receptionGroup, receptionToast], layout: "editorial", decoration: "lights",
    colors: { background: "#251f21", ink: "#fff2dd", accent: "#e3bb7c" },
  },
];

export const wedding: WeddingConfig = {
  title: "Aarav & Ananya — A Journey to Forever",
  subtitle: "A Journey to Forever",
  demo: true,
  hero: {
    desktopPosition: "71% 46%", mobilePosition: "50% 41%",
    mobile: {
      ...photo("couple/hero-mobile-760", cover.alt),
      variants: [{ src: "/media/couple/hero-mobile-400.webp", width: 400 }, { src: "/media/couple/hero-mobile-760.webp", width: 760 }],
    },
  },
  seo: { description: "Relive the wedding of Aarav and Ananya, from handwritten memories to celebrations in Udaipur.", socialTitle: "Aarav & Ananya | A Journey to Forever", socialPhoto: cover },
  features: { weddingReels: true },
  featuredPhotos: [cover, phere, together],
  featuredVideos: films,
  slideshow: { duration: 5, transition: 0.8, song: songs[0], captions: true, repeat: true },
  closingQuote: "If we could keep one thing, it would be the sound of everyone laughing in that courtyard.",
  diary: [
    { title: "Before the courtyard woke", date: "23 November 2026", author: "Ananya", text: "I was awake before the florists. From the balcony I watched the courtyard fill with green and tried to imagine it full of people.", photos: [mehndiCourtyard, mehndiSongs], style: "double" },
    { title: "The first look", date: "25 November 2026", author: "Aarav", text: "I had thought about what I might say. In the end I just held her hand.", photo: hands, style: "letter" },
    { title: "Turmeric everywhere", date: "24 November 2026", author: "Ananya", text: "We had been promised one little dab. Judging by the photographs, nobody told my cousins.", photo: haldiCousins, video: films[0], style: "lined" },
    { title: "They had been practising", date: "24 November 2026", author: "Aarav", text: "I knew the cousins had a routine. I had no idea our parents had been sneaking off to rehearse theirs.", photo: sangeetParents, style: "letter" },
    { title: "One more hug", date: "25 November 2026", author: "Ananya", text: "Mum kept reminding me to phone her as if I were leaving for my first day of school. That made saying goodbye a little easier.", photo: farewell, style: "portrait" },
    { title: "Seven steps", date: "25 November 2026", author: "Aarav", text: "I remember the warmth of the fire and our families sitting close. I keep thinking about how small a step can feel when you take it together.", photo: phere, style: "letter" },
    { title: "The first quiet morning", date: "26 November 2026", author: "Ananya", text: "There was a little turmeric still on the sleeve of my kurta. We had tea and looked through the messages everyone had sent.", style: "lined" },
  ],
  date: "25 November 2026",
  location: "Udaipur, Rajasthan",
  tagline: "Some moments become memories. Some memories become forever.",
  welcome: "With love, laughter, blessings and countless beautiful moments, two hearts began their journey together. This little book holds the memories of our forever.",
  cover, closingPhoto: together, theme: royalRajasthan, ceremonies, songs,
  couple: {
    bride: { name: "Ananya Singh", firstName: "Ananya", portrait: bride, introduction: "Ananya collects handwritten notes and always orders dessert for the table. She grew up spending summers in Rajasthan, and knew she wanted to get married somewhere her family could fill with their voices." },
    groom: { name: "Aarav Sharma", firstName: "Aarav", portrait: groom, introduction: "Aarav is an early riser, an enthusiastic cook and the person who insists on taking a group photo before anyone goes home. Ananya still keeps the first one he took of them." },
    initials: "A & A",
    story: "A borrowed book, a walk that went on for hours, and a promise made by the lake. Here’s how we found our way to Udaipur.",
    photos: [together, cover, bride, groom, proposal],
  },
  timeline: [
    { date: "2021", title: "The First Meeting", description: "At a friend’s dinner, we reached for the same book on a windowsill. Ananya borrowed it. Aarav asked when he could borrow it back.", photo: together },
    { date: "2022", title: "The Beginning of Our Story", description: "A coffee turned into a long walk. By the time we found our way back, the café was closing.", photo: hands },
    { date: "April 2026", title: "The Proposal", description: "Beside the lake at dusk, Aarav finally asked the question he’d been carrying all day.", photo: proposal },
    { date: "September 2026", title: "The Engagement", description: "Our families gathered to exchange rings, share sweets and argue lovingly over who cried first.", photo: engaged },
    { date: "25 November 2026", title: "The Wedding Day", description: "With the fire between us and our families around us, we took seven steps into married life.", photo: phere },
  ],
  family: [
    { name: "Both families", relationship: "Our families", photo: group },
    { name: "The old gang", relationship: "Our friends", photo: friends },
    { name: "Our elders", relationship: "Grandparents and relatives", photo: elders },
    { name: "Our littlest guests", relationship: "Cousins and children", photo: kids },
    { name: "Generations", relationship: "Our grandparents and children", photo: generations },
    { name: "The palace steps", relationship: "Our extended family", photo: stairs },
    { name: "Morning laughter", relationship: "The groom’s family", photo: turmeric },
    { name: "The goodbye", relationship: "The bride’s family", photo: farewell },
  ],
  memories: [
    { title: "The song everyone knew", text: "When the band took a break, someone started humming. By the second line, the whole courtyard had joined in." },
    { title: "A note in the pocket", text: "Aarav found his father’s note tucked into his sherwani after the ceremony. It said, simply, ‘Remember to look around.’" },
  ],
  closingMessage: "Thank you for being there when our two families became one. Wherever life takes us next, we’ll always have those days in Udaipur with you.",
};
