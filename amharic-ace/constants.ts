// FIX: Import the new ChewataItem type.
import { AlphabetCharacter, VocabularyWord, Phrase, VideoLesson, Product, Paragraph, AlphabetMathProblem, QuizQuestion, ChewataItem } from './types';

export const ALPHABET_DATA: AlphabetCharacter[][] = [
    // Existing characters
    [{char: 'ሀ', transliteration: 'hä'}, {char: 'ሁ', transliteration: 'hu'}, {char: 'ሂ', transliteration: 'hi'}, {char: 'ሃ', transliteration: 'ha'}, {char: 'ሄ', transliteration: 'hē'}, {char: 'ህ', transliteration: 'hə'}, {char: 'ሆ', transliteration: 'ho'}],
    [{char: 'ለ', transliteration: 'lä'}, {char: 'ሉ', transliteration: 'lu'}, {char: 'ሊ', transliteration: 'li'}, {char: 'ላ', transliteration: 'la'}, {char: 'ሌ', transliteration: 'lē'}, {char: 'ል', transliteration: 'lə'}, {char: 'ሎ', transliteration: 'lo'}],
    [{char: 'ሐ', transliteration: 'ḥä'}, {char: 'ሑ', transliteration: 'ḥu'}, {char: 'ሒ', transliteration: 'ḥi'}, {char: 'ሓ', transliteration: 'ḥa'}, {char: 'ሔ', transliteration: 'ḥē'}, {char: 'ሕ', transliteration: 'ḥə'}, {char: 'ሖ', transliteration: 'ḥo'}],
    [{char: 'መ', transliteration: 'mä'}, {char: 'ሙ', transliteration: 'mu'}, {char: 'ሚ', transliteration: 'mi'}, {char: 'ማ', transliteration: 'ma'}, {char: 'ሜ', transliteration: 'mē'}, {char: 'ም', transliteration: 'mə'}, {char: 'ሞ', transliteration: 'mo'}],
    [{char: 'ሠ', transliteration: 'śä'}, {char: 'ሡ', transliteration: 'śu'}, {char: 'ሢ', transliteration: 'śi'}, {char: 'ሣ', transliteration: 'śa'}, {char: 'ሤ', transliteration: 'śē'}, {char: 'ሥ', transliteration: 'śə'}, {char: 'ሦ', transliteration: 'śo'}],
    [{char: 'ረ', transliteration: 'rä'}, {char: 'ሩ', transliteration: 'ru'}, {char: 'ሪ', transliteration: 'ri'}, {char: 'ራ', transliteration: 'ra'}, {char: 'ሬ', transliteration: 'rē'}, {char: 'ር', transliteration: 'rə'}, {char: 'ሮ', transliteration: 'ro'}],
    [{char: 'ሰ', transliteration: 'sä'}, {char: 'ሱ', transliteration: 'su'}, {char: 'ሲ', transliteration: 'si'}, {char: 'ሳ', transliteration: 'sa'}, {char: 'ሴ', transliteration: 'sē'}, {char: 'ስ', transliteration: 'sə'}, {char: 'ሶ', transliteration: 'so'}],
    [{char: 'ሸ', transliteration: 'šä'}, {char: 'ሹ', transliteration: 'šu'}, {char: 'ሺ', transliteration: 'ši'}, {char: 'ሻ', transliteration: 'ša'}, {char: 'ሼ', transliteration: 'šē'}, {char: 'ሽ', transliteration: 'šə'}, {char: 'ሾ', transliteration: 'šo'}],
    [{char: 'ቀ', transliteration: 'qä'}, {char: 'ቁ', transliteration: 'qu'}, {char: 'ቂ', transliteration: 'qi'}, {char: 'ቃ', transliteration: 'qa'}, {char: 'ቄ', transliteration: 'qē'}, {char: 'ቅ', transliteration: 'qə'}, {char: 'ቆ', transliteration: 'qo'}],
    [{char: 'በ', transliteration: 'bä'}, {char: 'ቡ', transliteration: 'bu'}, {char: 'ቢ', transliteration: 'bi'}, {char: 'ባ', transliteration: 'ba'}, {char: 'ቤ', transliteration: 'bē'}, {char: 'ብ', transliteration: 'bə'}, {char: 'ቦ', transliteration: 'bo'}],
    [{char: 'ተ', transliteration: 'tä'}, {char: 'ቱ', transliteration: 'tu'}, {char: 'ቲ', transliteration: 'ti'}, {char: 'ታ', transliteration: 'ta'}, {char: 'ቴ', transliteration: 'tē'}, {char: 'ት', transliteration: 'tə'}, {char: 'ቶ', transliteration: 'to'}],
    [{char: 'ቸ', transliteration: 'čä'}, {char: 'ቹ', transliteration: 'ču'}, {char: 'ቺ', transliteration: 'či'}, {char: 'ቻ', transliteration: 'ča'}, {char: 'ቼ', transliteration: 'čē'}, {char: 'ች', transliteration: 'čə'}, {char: 'ቾ', transliteration: 'čo'}],
    [{char: 'ኀ', transliteration: 'ḫä'}, {char: 'ኁ', transliteration: 'ḫu'}, {char: 'ኂ', transliteration: 'ḫi'}, {char: 'ኃ', transliteration: 'ḫa'}, {char: 'ኄ', transliteration: 'ḫē'}, {char: 'ኅ', transliteration: 'ḫə'}, {char: 'ኆ', transliteration: 'ḫo'}],
    [{char: 'ነ', transliteration: 'nä'}, {char: 'ኑ', transliteration: 'nu'}, {char: 'ኒ', transliteration: 'ni'}, {char: 'ና', transliteration: 'na'}, {char: 'ኔ', transliteration: 'nē'}, {char: 'ን', transliteration: 'nə'}, {char: 'ኖ', transliteration: 'no'}],
    [{char: 'ኘ', transliteration: 'ñä'}, {char: 'ኙ', transliteration: 'ñu'}, {char: 'ኚ', transliteration: 'ñi'}, {char: 'ኛ', transliteration: 'ña'}, {char: 'ኜ', transliteration: 'ñē'}, {char: 'ኝ', transliteration: 'ñə'}, {char: 'ኞ', transliteration: 'ño'}],
    [{char: 'አ', transliteration: 'ʾä'}, {char: 'ኡ', transliteration: 'ʾu'}, {char: 'ኢ', transliteration: 'ʾi'}, {char: 'ኣ', transliteration: 'ʾa'}, {char: 'ኤ', transliteration: 'ʾē'}, {char: 'እ', transliteration: 'ʾə'}, {char: 'ኦ', transliteration: 'ʾo'}],
    [{char: 'ከ', transliteration: 'kä'}, {char: 'ኩ', transliteration: 'ku'}, {char: 'ኪ', transliteration: 'ki'}, {char: 'ካ', transliteration: 'ka'}, {char: 'ኬ', transliteration: 'kē'}, {char: 'ክ', transliteration: 'kə'}, {char: 'ኮ', transliteration: 'ko'}],
    [{char: 'ኸ', transliteration: 'xä'}, {char: 'ኹ', transliteration: 'xu'}, {char: 'ኺ', transliteration: 'xi'}, {char: 'ኻ', transliteration: 'xa'}, {char: 'ኼ', transliteration: 'xē'}, {char: 'ኽ', transliteration: 'xə'}, {char: 'ኾ', transliteration: 'xo'}],
    [{char: 'ወ', transliteration: 'wä'}, {char: 'ዉ', transliteration: 'wu'}, {char: 'ዊ', transliteration: 'wi'}, {char: 'ዋ', transliteration: 'wa'}, {char: 'ዌ', transliteration: 'wē'}, {char: 'ው', transliteration: 'wə'}, {char: 'ዎ', transliteration: 'wo'}],
    [{char: 'ዐ', transliteration: 'ʿä'}, {char: 'ዑ', transliteration: 'ʿu'}, {char: 'ዒ', transliteration: 'ʿi'}, {char: 'ዓ', transliteration: 'ʿa'}, {char: 'ዔ', transliteration: 'ʿē'}, {char: 'ዕ', transliteration: 'ʿə'}, {char: 'ዖ', transliteration: 'ʿo'}],
    [{char: 'ዘ', transliteration: 'zä'}, {char: 'ዙ', transliteration: 'zu'}, {char: 'ዚ', transliteration: 'zi'}, {char: 'ዛ', transliteration: 'za'}, {char: 'ዜ', transliteration: 'zē'}, {char: 'ዝ', transliteration: 'zə'}, {char: 'ዞ', transliteration: 'zo'}],
    [{char: 'ዠ', transliteration: 'žä'}, {char: 'ዡ', transliteration: 'žu'}, {char: 'ዢ', transliteration: 'ži'}, {char: 'ዣ', transliteration: 'ža'}, {char: 'ዤ', transliteration: 'žē'}, {char: 'ዥ', transliteration: 'žə'}, {char: 'ዦ', transliteration: 'žo'}],
    [{char: 'የ', transliteration: 'yä'}, {char: 'ዩ', transliteration: 'yu'}, {char: 'ዪ', transliteration: 'yi'}, {char: 'ያ', transliteration: 'ya'}, {char: 'ዬ', transliteration: 'yē'}, {char: 'ይ', transliteration: 'yə'}, {char: 'ዮ', transliteration: 'yo'}],
    [{char: 'ደ', transliteration: 'dä'}, {char: 'ዱ', transliteration: 'du'}, {char: 'ዲ', transliteration: 'di'}, {char: 'ዳ', transliteration: 'da'}, {char: 'ዴ', transliteration: 'dē'}, {char: 'ድ', transliteration: 'də'}, {char: 'ዶ', transliteration: 'do'}],
    [{char: 'ጀ', transliteration: 'ǧä'}, {char: 'ጁ', transliteration: 'ǧu'}, {char: 'ጂ', transliteration: 'ǧi'}, {char: 'ጃ', transliteration: 'ǧa'}, {char: 'ጄ', transliteration: 'ǧē'}, {char: 'ጅ', transliteration: 'ǧə'}, {char: 'ጆ', transliteration: 'ǧo'}],
    [{char: 'ገ', transliteration: 'gä'}, {char: 'ጉ', transliteration: 'gu'}, {char: 'ጊ', transliteration: 'gi'}, {char: 'ጋ', transliteration: 'ga'}, {char: 'ጌ', transliteration: 'gē'}, {char: 'ግ', transliteration: 'gə'}, {char: 'ጎ', transliteration: 'go'}],
    [{char: 'ጠ', transliteration: 'ṭä'}, {char: 'ጡ', transliteration: 'ṭu'}, {char: 'ጢ', transliteration: 'ṭi'}, {char: 'ጣ', transliteration: 'ṭa'}, {char: 'ጤ', transliteration: 'ṭē'}, {char: 'ጥ', transliteration: 'ṭə'}, {char: 'ጦ', transliteration: 'ṭo'}],
    [{char: 'ጨ', transliteration: 'č̣ä'}, {char: 'ጩ', transliteration: 'č̣u'}, {char: 'ጪ', transliteration: 'č̣i'}, {char: 'ጫ', transliteration: 'č̣a'}, {char: 'ጬ', transliteration: 'č̣ē'}, {char: 'ጭ', transliteration: 'č̣ə'}, {char: 'ጮ', transliteration: 'č̣o'}],
    [{char: 'ጰ', transliteration: 'p̣ä'}, {char: 'ጱ', transliteration: 'p̣u'}, {char: 'ጲ', transliteration: 'p̣i'}, {char: 'ጳ', transliteration: 'p̣a'}, {char: 'ጴ', transliteration: 'p̣ē'}, {char: 'ጵ', transliteration: 'p̣ə'}, {char: 'ጶ', transliteration: 'p̣o'}],
    [{char: 'ጸ', transliteration: 'ṣä'}, {char: 'ጹ', transliteration: 'ṣu'}, {char: 'ጺ', transliteration: 'ṣi'}, {char: 'ጻ', transliteration: 'ṣa'}, {char: 'ጼ', transliteration: 'ṣē'}, {char: 'ጽ', transliteration: 'ṣə'}, {char: 'ጾ', transliteration: 'ṣo'}],
    [{char: 'ፀ', transliteration: 'ṣ́ä'}, {char: 'ፁ', transliteration: 'ṣ́u'}, {char: '쬐', transliteration: 'ṣ́i'}, {char: 'ፃ', transliteration: 'ṣ́a'}, {char: 'ፄ', transliteration: 'ṣ́ē'}, {char: 'ፅ', transliteration: 'ṣ́ə'}, {char: 'ፆ', transliteration: 'ṣ́o'}],
    [{char: 'ፈ', transliteration: 'fä'}, {char: 'ፉ', transliteration: 'fu'}, {char: 'ፊ', transliteration: 'fi'}, {char: 'ፋ', transliteration: 'fa'}, {char: 'ፌ', transliteration: 'fē'}, {char: 'ፍ', transliteration: 'fə'}, {char: 'ፎ', transliteration: 'fo'}],
    [{char: 'ፐ', transliteration: 'pä'}, {char: 'ፑ', transliteration: 'pu'}, {char: 'ፒ', transliteration: 'pi'}, {char: 'ፓ', transliteration: 'pa'}, {char: 'ፔ', transliteration: 'pē'}, {char: 'ፕ', transliteration: 'pə'}, {char: 'ፖ', transliteration: 'po'}],
];

export const VOCABULARY_DATA: { [key: string]: VocabularyWord[] } = {
  Greetings: [
    { amharic: 'ሰላም', transliteration: 'selam', english: 'Hello / Peace' },
    { amharic: 'እንደምን አለህ?', transliteration: 'əssu əndämən alläh?', english: 'How are you? (m)' },
    { amharic: 'እንደምን አለሽ?', transliteration: 'anchi əndämən alläsh?', english: 'How are you? (f)' },
    { amharic: 'ደህና ነኝ', transliteration: 'dähna näñ', english: 'I am fine' },
    { amharic: 'ስምህ ማን ነው?', transliteration: 'səməh man näw?', english: 'What is your name? (m)' },
    { amharic: 'ስሜ ... ነው', transliteration: 'səme ... näw', english: 'My name is ...' },
  ],
  Numbers: [
    { amharic: 'አንድ', transliteration: 'and', english: 'One' },
    { amharic: 'ሁለት', transliteration: 'hulät', english: 'Two' },
    { amharic: 'ሶስት', transliteration: 'sost', english: 'Three' },
    { amharic: 'አራት', transliteration: 'arat', english: 'Four' },
    { amharic: 'አምስት', transliteration: 'amməst', english: 'Five' },
  ],
  Food: [
    { amharic: 'ውሃ', transliteration: 'wəha', english: 'Water' },
    { amharic: 'ዳቦ', transliteration: 'dabo', english: 'Bread' },
    { amharic: 'ቡና', transliteration: 'bunna', english: 'Coffee' },
    { amharic: 'እንጀራ', transliteration: 'ənjära', english: 'Injera' },
  ],
};

export const PHRASE_DATA: { [key: string]: Phrase[] } = {
  "Greetings & Introductions": [
    { amharic: 'ሰላም', transliteration: 'selam', english: 'Hello / Peace' },
    { amharic: 'እንደምን አለህ?', transliteration: 'əssu əndämən alläh?', english: 'How are you? (to m)' },
    { amharic: 'እንደምን አለሽ?', transliteration: 'anchi əndämən alläsh?', english: 'How are you? (to f)' },
    { amharic: 'ደህና ነኝ', transliteration: 'dähna näñ', english: 'I am fine' },
    { amharic: 'እንኳን ደህና መጣህ', transliteration: 'ənkwan dähna mäṭṭah', english: 'Welcome (to m)' },
    { amharic: 'ስምህ ማን ነው?', transliteration: 'səməh man näw?', english: 'What is your name? (to m)' },
    { amharic: 'ስሜ ... ነው', transliteration: 'səme ... näw', english: 'My name is ...' },
    { amharic: 'ደህና ሁን', transliteration: 'dähna hun', english: 'Goodbye' },
  ],
  "Common Questions": [
    { amharic: 'ይቅርታ', transliteration: 'yïqïrta', english: 'Excuse me / Sorry' },
    { amharic: 'አመሰግናለሁ', transliteration: 'amäsäggənallähu', english: 'Thank you' },
    { amharic: 'የት ነው?', transliteration: 'yätə näw?', english: 'Where is it?' },
    { amharic: 'ይህ ስንት ነው?', transliteration: 'yəh səntə näw?', english: 'How much is this?' },
    { amharic: 'አማርኛ አልናገርም', transliteration: 'amarəñña alənnagärəmm', english: "I don't speak Amharic" },
    { amharic: 'አልገባኝም', transliteration: 'algäbaññəm', english: "I don't understand" },
  ],
  "At a Restaurant": [
    { amharic: 'ምናሌውን ማየት እችላለሁ?', transliteration: 'mïnalēwunə mayätə əčələhallähu?', english: 'Can I see the menu?' },
    { amharic: 'ውሃ እባክህ', transliteration: 'wəha əbakəh', english: 'Water please' },
    { amharic: 'ይሄ በጣም ጥሩ ነው', transliteration: 'yəhə bät’am t’ïru näw', english: 'This is very good' },
    { amharic: 'ሒሳብ እባክህ', transliteration: 'ḥisabə əbakəh', english: 'The bill, please' },
  ],
   "Travel & Directions": [
    { amharic: 'ወደ ... እንዴት መሄድ እችላለሁ?', transliteration: 'wädä ... əndetə mähedə əčələhallähu?', english: 'How can I go to ...?' },
    { amharic: 'ባቡር ጣቢያው የት ነው?', transliteration: 'babur t’abiyawu yätə näw?', english: 'Where is the train station?' },
    { amharic: 'እባክህ እርዳኝ', transliteration: 'əbakəh ərdañ', english: 'Please help me' },
  ],
  "Shopping": [
    { amharic: 'መግዛት እፈልጋለሁ', transliteration: 'mägzatə əfäləgallähu', english: 'I want to buy...' },
    { amharic: 'ይህንን እወዳለሁ', transliteration: 'yəhənən əwädallähu', english: 'I like this one.' },
    { amharic: 'ዋጋው ስንት ነው?', transliteration: 'wagawu səntə näw?', english: 'What is the price?' },
  ],
};

export const VIDEO_LESSONS_DATA: VideoLesson[] = [
  {
    title: 'Amharic Alphabet (Fidel)',
    description: 'Learn the complete Amharic alphabet from start to finish. A foundational lesson for all beginners.',
    videoId: 'zP_3s5s9bms',
  },
  {
    title: 'Basic Amharic Greetings',
    description: 'Master the most common greetings for everyday conversations and make a great first impression.',
    videoId: 'qCj2z_pC8gA',
  },
  {
    title: '100 Common Amharic Phrases',
    description: 'A rapid-fire lesson to boost your vocabulary with essential phrases for tourists and learners.',
    videoId: 'oKk-Mg6xQfY',
  },
];

export const SHOP_PRODUCTS_DATA: Product[] = [
    {
        id: 'prod1',
        name: 'Amharic Alphabet Flashcards',
        description: 'A beautiful set of 231 flashcards to help you memorize the Fidel characters and their sounds.',
        price: 19.99,
        image: 'https://picsum.photos/seed/flashcards/400/300'
    },
    {
        id: 'prod2',
        name: 'Amharic Ace T-Shirt',
        description: 'Show your love for learning Amharic with this stylish tee, featuring the Amharic Ace logo.',
        price: 24.99,
        image: 'https://picsum.photos/seed/tshirt/400/300'
    },
    {
        id: 'prod3',
        name: 'Digital Amharic Workbook',
        description: 'A comprehensive PDF workbook with exercises for writing, vocabulary, and grammar.',
        price: 12.50,
        image: 'https://picsum.photos/seed/workbook/400/300'
    },
    {
        id: 'prod4',
        name: 'Ethiopian Coffee Beans',
        description: 'Fuel your study sessions with authentic, single-origin Yirgacheffe coffee beans.',
        price: 22.00,
        image: 'https://picsum.photos/seed/coffee/400/300'
    },
];

export const CULTURAL_HUB_DATA: { [key: string]: { icon: string; title: string; content: string; } } = {
    coffee: {
        icon: '☕',
        title: 'The Coffee Ceremony',
        content: 'The Ethiopian coffee ceremony, known as "buna," is a core part of the culture, involving roasting beans, brewing, and serving in a ritualistic manner that signifies hospitality and community.'
    },
    injera: {
        icon: '🥞',
        title: 'Injera and Wot',
        content: 'Injera, a spongy sourdough flatbread, is the staple food of Ethiopia. It is typically served with various stews, known as "wot," which can be made from meats, vegetables, and legumes.'
    },
    music: {
        icon: '🎶',
        title: 'Ethiopian Music',
        content: 'Ethiopian music is incredibly diverse, with unique scales and rhythms. Traditional instruments like the krar (a lyre) and masenqo (a single-stringed fiddle) are central to its sound.'
    },
    calendar: {
        icon: '📅',
        title: 'The Ethiopian Calendar',
        content: 'Ethiopia uses its own calendar, which is about seven to eight years behind the Gregorian calendar. It consists of 12 months of 30 days each, plus a 13th month of five or six days.'
    },
};


export const PARAGRAPH_READING_DATA: Paragraph[] = [
    {
        title: "About Ethiopia",
        amharic_text: "ኢትዮጵያ በአፍሪካ ቀንድ የምትገኝ ሀገር ናት። በዓለም ላይ ካሉ ጥንታዊ አገሮች አንዷ ነች። ዋና ከተማዋ አዲስ አበባ ነው። ኢትዮጵያ በቡና አመራረት ትታወቃለች።",
        english_translation: "Ethiopia is a country located in the Horn of Africa. It is one of the oldest countries in the world. Its capital city is Addis Ababa. Ethiopia is famous for its coffee production."
    },
    {
        title: "Family",
        amharic_text: "ቤተሰብ በኢትዮጵያ ባህል ውስጥ በጣም አስፈላጊ ነው። ወላጆች፣ ልጆች እና አያቶች አብረው ይኖራሉ። ሁሉም ሰው እርስ በርሱ ይከባበራል እና ይረዳዳል።",
        english_translation: "Family is very important in Ethiopian culture. Parents, children, and grandparents live together. Everyone respects and helps each other."
    },
    {
        title: "Market Day",
        amharic_text: "በገበያ ቀን ከተማው በሰዎች የተሞላ ነው። ገበሬዎች ምርቶቻቸውን ለመሸጥ ይመጣሉ። ቅመማ ቅመም፣ አትክልትና ፍራፍሬ መግዛት ይችላሉ።",
        english_translation: "On market day, the town is full of people. Farmers come to sell their produce. You can buy spices, vegetables, and fruits."
    }
];


export const ALPHABET_MATH_DATA: AlphabetMathProblem[] = [
    { parts: ['ቤ', 'ት'], answer: 'ቤት' },
    { parts: ['ው', 'ሃ'], answer: 'ውሃ' },
    { parts: ['ሰ', 'ላ', 'ም'], answer: 'ሰላም' },
    { parts: ['አ', 'ባ', 'ት'], answer: 'አባት' },
    { parts: ['እ', 'ና', 'ት'], answer: 'እናት' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
    {
        question: "What is the Amharic word for 'water'?",
        options: ['ቡና', 'ውሃ', 'ዳቦ', 'ቤት'],
        answer: 'ውሃ',
        type: 'text',
    },
    {
        question: "How do you say 'thank you' in Amharic?",
        options: ['ሰላም', 'ይቅርታ', 'አመሰግናለሁ', 'ደህና ነኝ'],
        answer: 'አመሰግናለሁ',
        type: 'text',
    },
    {
        question: "The character 'ለ' belongs to which family?",
        options: ['ሀ', 'መ', 'ሰ', 'ለ'],
        answer: 'ለ',
        type: 'text',
    },
    {
        question: "Listen to the word and choose the correct English meaning.",
        options: ['Hello', 'Goodbye', 'How are you?', 'My name is...'],
        answer: 'Hello',
        type: 'audio',
        question_audio_text: 'ሰላም'
    },
    {
        question: "Listen to the word for 'today' and choose the correct Amharic spelling.",
        options: ['ትናንት', 'ዛሬ', 'ነገ', 'ሳምንት'],
        answer: 'ዛሬ',
        type: 'audio',
        question_audio_text: 'ዛሬ'
    }
];


export const TYPING_PRACTICE_DATA: { [key: string]: string[] } = {
    'Simple Words': [
        'ሰላም ቤት ውሃ ቡና',
        'አባት እናት ልጅ',
        'አንድ ሁለት ሶስት',
        'ዛሬ ነገ ትናንት',
    ],
    'Sentences': [
        'ስሜ ጆን ነው።',
        'እንደምን አለህ?',
        'ኢትዮጵያ ቆንጆ ሀገር ናት።',
        'አማርኛ መማር እፈልጋለሁ።',
    ]
};

export const CHEWATA_DATA: { [key in 'Teret' | 'Enkoklish' | 'Mesalayawi']: ChewataItem[] } = {
    Teret: [
        { title: 'The Lion and the Mouse', content: 'A small mouse once saved a mighty lion, teaching that kindness is never wasted, no matter how small the actor.' },
        { title: 'The Boy Who Cried Wolf', content: 'A shepherd boy repeatedly tricks villagers into thinking a wolf is attacking his flock. When a wolf actually does appear, the villagers do not believe him and the sheep are eaten.' },
    ],
    Enkoklish: [
        { title: 'Riddle 1', content: 'What has an eye, but cannot see?\n\nA: A needle.' },
        { title: 'Riddle 2', content: 'I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?\n\nA: A map.' },
    ],
    Mesalayawi: [
        { title: 'Proverb 1', content: 'አንድ እጅ አያጨበጭብም። (And əğ ayačäbäčəbəm.)\n\nMeaning: One hand cannot clap. (Unity is strength.)' },
        { title: 'Proverb 2', content: 'ድር ቢያብር አንበሳ ያስር። (Dər biyabər anbäsa yasər.)\n\nMeaning: When spiders unite, they can tie down a lion. (Small things can achieve great things when working together.)' },
    ]
};
