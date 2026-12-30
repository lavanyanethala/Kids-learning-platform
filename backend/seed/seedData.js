const Content = require('../models/Content');
const ParentSettings = require('../models/ParentSettings');

const INITIAL_CONTENT = [
  // English Poems & Rhymes
  {
    title: 'Twinkle Twinkle Little Star',
    type: 'poem',
    language: 'en',
    ageGroup: '0-1',
    emoji: '⭐',
    color: '#FFF3CD',
    duration: '1 min',
    description: 'A gentle bedtime classic about a shining star in the night sky.',
    lyrics:
      'Twinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky.\nTwinkle, twinkle, little star,\nHow I wonder what you are!',
  },
  {
    title: 'Baa Baa Black Sheep',
    type: 'poem',
    language: 'en',
    ageGroup: '1-2',
    emoji: '🐑',
    color: '#E8F5E9',
    duration: '1 min',
    description: 'A cheerful counting rhyme about a friendly sheep sharing wool.',
    lyrics:
      'Baa, baa, black sheep,\nHave you any wool?\nYes sir, yes sir,\nThree bags full!\nOne for the master,\nOne for the dame,\nAnd one for the little boy\nWho lives down the lane.',
  },
  {
    title: 'Humpty Dumpty',
    type: 'poem',
    language: 'en',
    ageGroup: '2-3',
    emoji: '🥚',
    color: '#FFE5EC',
    duration: '1 min',
    description: 'A fun classic rhyme about Humpty Dumpty sitting on a wall.',
    lyrics:
      'Humpty Dumpty sat on a wall,\nHumpty Dumpty had a great fall.\nAll the king’s horses and all the king’s men,\nCouldn’t put Humpty together again!',
  },
  {
    title: 'Rain Rain Go Away',
    type: 'poem',
    language: 'en',
    ageGroup: '3-4',
    emoji: '🌧️',
    color: '#E0F7FA',
    duration: '1 min',
    description: 'A playful rhyme for rainy days when kids want to play outside.',
    lyrics:
      'Rain, rain, go away,\nCome again another day.\nLittle Johnny wants to play,\nRain, rain, go away!',
  },

  // Telugu Poems & Rhymes
  {
    title: 'చందమామ రావే (Chandamama Rave)',
    type: 'poem',
    language: 'te',
    ageGroup: '0-1',
    emoji: '🌙',
    color: '#EDE7F6',
    duration: '2 min',
    description: 'తెలుగు పిల్లల ఎంతో ఇష్టమైన చందమామ పాట (Beloved Telugu moon lullaby).',
    lyrics:
      'చందమామ రావే జాబిల్లి రావే\nకొండెక్కి రావే గోగుపూలు తేవే\nబండి మీద రావే బంతిపూలు తేవే\nతేరు మీద రావే తేనెపట్టు తేవే!',
  },
  {
    title: 'చిట్టి చిలకమ్మా (Chitti Chilakamma)',
    type: 'poem',
    language: 'te',
    ageGroup: '1-2',
    emoji: '🦜',
    color: '#E8F5E9',
    duration: '2 min',
    description: 'అందమైన చిట్టి చిలకమ్మ తెలుగు పద్యం (Sweet Telugu parrot rhyme).',
    lyrics:
      'చిట్టి చిలకమ్మా అమ్మ కొట్టిందా?\nతోటకెళ్ళావా పండు తెచ్చావా?\nగూట్లో పెట్టావా గుటుక్కున మింగావా?',
  },
  {
    title: 'వాన వాన వల్లప్ప (Vaana Vaana Vallappa)',
    type: 'poem',
    language: 'te',
    ageGroup: '2-3',
    emoji: '☔',
    color: '#E3F2FD',
    duration: '2 min',
    description: 'వర్షం గురించి ఆనందమైన తెలుగు గేయం (Joyful Telugu rain rhyme).',
    lyrics:
      'వాన వాన వల్లప్ప\nవాకిలి తిరుగు చెల్లప్ప\nతిరుగు తిరుగు తిమ్మప్ప\nతిరగలేను నరసప్ప!',
  },

  // Hindi Poems & Rhymes
  {
    title: 'मछली जल की रानी है (Machli Jal Ki Rani Hai)',
    type: 'poem',
    language: 'hi',
    ageGroup: '1-2',
    emoji: '🐟',
    color: '#E0F7FA',
    duration: '1 min',
    description: 'प्यारी मछली के बारे में प्रसिद्ध हिंदी कविता (Classic Hindi fish rhyme).',
    lyrics:
      'मछली जल की रानी है,\nजीवन उसका पानी है।\nहाथ लगाओ तो डर जाएगी,\nबाहर निकालो तो मर जाएगी!',
  },
  {
    title: 'चंदा मामा दूर के (Chanda Mama Door Ke)',
    type: 'poem',
    language: 'hi',
    ageGroup: '0-1',
    emoji: '🌕',
    color: '#FFF8E1',
    duration: '2 min',
    description: 'चंदा मामा की मीठी लोरी (Sweet Hindi moon lullaby).',
    lyrics:
      'चंदा मामा दूर के,\nपुए पकाएं बूर के।\nआप खाएं थाली में,\nमुन्ने को दें प्याली में!',
  },
  {
    title: 'तितली उड़ी बस में चढ़ी (Titli Udi)',
    type: 'poem',
    language: 'hi',
    ageGroup: '2-3',
    emoji: '🦋',
    color: '#FCE4EC',
    duration: '2 min',
    description: 'नन्ही तितली की मजेदार हिंदी कविता (Fun Hindi butterfly poem).',
    lyrics:
      'तितली उड़ी बस में चढ़ी,\nसीट न मिली तो रोने लगी।\nड्राइवर ने बोला आजा मेरे पास,\nतितली बोली हट बदमाश!',
  },

  // Kids Songs
  {
    title: 'ABC Phonics Song',
    type: 'song',
    language: 'en',
    ageGroup: '2-3',
    emoji: '🎵',
    color: '#FFF3E0',
    duration: '3 min',
    description: 'Sing along to learn A to Z letter sounds with cheerful music.',
    lyrics:
      'A is for Apple, a-a-apple!\nB is for Ball, b-b-ball!\nC is for Cat, c-c-cat!\nD is for Dog, d-d-dog!\nCome and sing the ABCs with me!',
    youtubeId: 'hq3yfQnllfQ',
  },
  {
    title: 'Wheels on the Bus',
    type: 'song',
    language: 'en',
    ageGroup: '1-2',
    emoji: '🚌',
    color: '#FFFDE7',
    duration: '3 min',
    description: 'Action song about a big yellow bus going all through the town.',
    lyrics:
      'The wheels on the bus go round and round,\nRound and round, round and round.\nThe wheels on the bus go round and round,\nAll through the town!',
    youtubeId: 'e_04ZrNroTo',
  },
  {
    title: 'తెలుగు అక్షరమాల పాట (Telugu Alphabet Song)',
    type: 'song',
    language: 'te',
    ageGroup: '3-4',
    emoji: '🎶',
    color: '#F3E5F5',
    duration: '3 min',
    description: 'ఆనందంగా తెలుగు అక్షరాలు నేర్చుకునే పాట.',
    lyrics:
      'అ అమ్మ ఆ ఆవు\nఇ ఇల్లు ఈ ఈగ\nఉ ఉడుత ఊ ఊయల\nఎ ఎలుక ఏ ఏనుగు!',
    youtubeId: 'T6z0w6V8w1g',
  },
  {
    title: 'लकड़ी की काठी (Lakdi Ki Kathi)',
    type: 'song',
    language: 'hi',
    ageGroup: '3-4',
    emoji: '🐴',
    color: '#E8F5E9',
    duration: '3 min',
    description: 'घोड़े की सवारी का प्यारा हिंदी गीत (Beloved Hindi horse song).',
    lyrics:
      'लकड़ी की काठी, काठी पे घोड़ा,\nघोड़े की दुम पे जो मारा हथौड़ा।\nदौड़ा दौड़ा दौड़ा घोड़ा दुम उठा के दौड़ा!',
    youtubeId: 'wK_0f2P3g4M',
  },

  // Safe Educational Videos
  {
    title: 'Colors & Shapes Adventure',
    type: 'video',
    language: 'en',
    ageGroup: '2-3',
    emoji: '🌈',
    color: '#E1F5FE',
    duration: '4 min',
    description: 'Learn bright colors and fun shapes with friendly animations.',
    youtubeId: 'qhOTU8_1Af4',
  },
  {
    title: 'Count 1 to 10 with Animals',
    type: 'video',
    language: 'en',
    ageGroup: '3-4',
    emoji: '🦁',
    color: '#FFF3E0',
    duration: '3 min',
    description: 'Count cute jungle animals from 1 to 10!',
    youtubeId: 'DR-cfDsHCGA',
  },
  {
    title: 'Telugu Rhymes Collection (చిట్టి చిలకమ్మా)',
    type: 'video',
    language: 'te',
    ageGroup: '2-3',
    emoji: '📺',
    color: '#FCE4EC',
    duration: '4 min',
    description: 'సురక్షితమైన తెలుగు పిల్లల గేయాలు (Safe Telugu kids rhymes video).',
    youtubeId: 'M7lc1UVf-VE',
  },
  {
    title: 'Hindi Varnamala Video (क से कबूतर)',
    type: 'video',
    language: 'hi',
    ageGroup: '4-5+',
    emoji: '🎬',
    color: '#EDE7F6',
    duration: '4 min',
    description: 'चित्रों के साथ हिंदी वर्णमाला सीखें (Learn Hindi letters with pictures).',
    youtubeId: 'M7lc1UVf-VE',
  },
];

async function seedDatabase() {
  try {
    const contentCount = await Content.countDocuments();
    if (contentCount === 0) {
      await Content.insertMany(INITIAL_CONTENT);
      console.log(`Seeded ${INITIAL_CONTENT.length} LittleStars learning items.`);
    }

    const existingParent = await ParentSettings.findOne({ key: 'default' });
    if (!existingParent) {
      await ParentSettings.create({
        key: 'default',
        screenTimeLimitMinutes: 30,
        pin: '1234',
        safeModeEnabled: true,
        autoPlayVideos: false,
      });
      console.log('Seeded default ParentSettings.');
    }
  } catch (err) {
    console.error('Error seeding database:', err);
  }
}

module.exports = { seedDatabase, INITIAL_CONTENT };
