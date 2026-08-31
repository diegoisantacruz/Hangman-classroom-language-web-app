// Linguistic enrichment engine: IPA phonetic transcriptions, Spanish translations,
// 3-pattern sentence scaffolds (+, -, ?), and fallback hint generators for ESL classroom

export interface LinguisticEnrichment {
  ipa: string;
  definition: string;
  spanish: string;
  partOfSpeech: string;
  positiveSentence: string;
  negativeSentence: string;
  questionSentence: string;
}

export const VOCAB_DICTIONARY: Record<string, LinguisticEnrichment> = {
  'INFLUENTIAL SONGWRITER': {
    ipa: '/ˌɪnfluˈɛnʃəl ˈsɔŋˌraɪtər/',
    definition: 'A musician whose compositions and lyrics create a lasting cultural and artistic legacy.',
    spanish: 'compositor influyente',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'José Alfredo Jiménez became an influential songwriter whose ballads defined Mexican culture.',
    negativeSentence: 'An amateur singer is not necessarily an influential songwriter.',
    questionSentence: 'Who is the most influential songwriter in Latin American music history?'
  },
  'RANCHERA MUSIC': {
    ipa: '/rænˈtʃɛrə ˈmjuːzɪk/',
    definition: 'A traditional Mexican musical genre characterized by emotive vocals, acoustic guitars, and mariachi arrangements.',
    spanish: 'música ranchera',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The band played traditional ranchera music with passion and pride.',
    negativeSentence: 'They do not usually listen to ranchera music at the modern disco club.',
    questionSentence: 'Have you ever heard ranchera music performed live with a mariachi band?'
  },
  'DOLORES HIDALGO': {
    ipa: '/doʊˈlɔːrɛs iːˈdælɡoʊ/',
    definition: 'The historic colonial city in Guanajuato, Mexico celebrated as the Cradle of National Independence.',
    spanish: 'Dolores Hidalgo (Cuna de la Independencia)',
    partOfSpeech: 'Proper noun',
    positiveSentence: 'Thousands of visitors travel to Dolores Hidalgo every year to admire historic pottery and colonial landmarks.',
    negativeSentence: 'Dolores Hidalgo is not located along the coastal region.',
    questionSentence: 'Did you visit the famous composer’s mausoleum in Dolores Hidalgo?'
  },
  'EL REY': {
    ipa: '/ɛl reɪ/',
    definition: 'One of the most famous iconic ranchera anthems celebrating pride, destiny, and conviction.',
    spanish: 'El Rey (La canción icónica)',
    partOfSpeech: 'Proper noun / Song title',
    positiveSentence: 'The entire audience stood up to sing the chorus of El Rey.',
    negativeSentence: 'He didn’t forget the lyrics to El Rey during the concert.',
    questionSentence: 'Can you sing the famous opening verse of El Rey in Spanish?'
  },
  'PASSIONATE MELODY': {
    ipa: '/ˈpæʃənɪt ˈmɛlədi/',
    definition: 'A musical sequence of notes rendered with deep emotional resonance and heartfelt intensity.',
    spanish: 'melodía apasionada',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The violin solo filled the auditorium with a passionate melody.',
    negativeSentence: 'The mechanical synthesizer lacked the warmth of a passionate melody.',
    questionSentence: 'Why does this passionate melody evoke such powerful feelings?'
  },
  'CULTURAL HERITAGE': {
    ipa: '/ˈkʌltʃərəl ˈhɛrɪtɪdʒ/',
    definition: 'The traditions, monuments, folklore, and values inherited from past generations.',
    spanish: 'patrimonio cultural',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'Folklore and traditional songs form an irreplaceable part of our cultural heritage.',
    negativeSentence: 'Modern globalization should not erase our local cultural heritage.',
    questionSentence: 'How can schools best protect and celebrate our cultural heritage?'
  },
  'GUITAR CHORD': {
    ipa: '/ɡɪˈtɑːr kɔːrd/',
    definition: 'A harmonic combination of musical notes strummed simultaneously across guitar strings.',
    spanish: 'acorde de guitarra',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'He strummed a clean guitar chord before singing the first verse.',
    negativeSentence: 'She could not play that difficult jazz guitar chord on her first try.',
    questionSentence: 'Which guitar chord is best to open this acoustic ballad?'
  },
  'GOLDEN RECORD': {
    ipa: '/ˈɡoʊldən ˈrɛkərd/',
    definition: 'A prestigious music industry certification award honoring extraordinary commercial sales.',
    spanish: 'disco de oro',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The legendary ranchera album was certified as a golden record.',
    negativeSentence: 'The debut single did not achieve golden record status until two years later.',
    questionSentence: 'How many sales are required to earn a certified golden record?'
  },
  'BOARDING PASS': {
    ipa: '/ˈbɔːrdɪŋ pæs/',
    definition: 'An official credential granting a passenger permission to board a commercial aircraft.',
    spanish: 'pase de abordar',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'Please keep your boarding pass and passport in your hand at the gate.',
    negativeSentence: 'You cannot enter the security checkpoint without a valid boarding pass.',
    questionSentence: 'Did you download your digital boarding pass to your smartphone?'
  },
  'BAGGAGE CLAIM': {
    ipa: '/ˈbæɡɪdʒ kleɪm/',
    definition: 'The terminal carousel area where arriving airline passengers collect their checked suitcases.',
    spanish: 'área de reclamo de equipaje',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'We waited near carousel 4 in the baggage claim area.',
    negativeSentence: 'Our luggage did not appear at the first baggage claim belt.',
    questionSentence: 'Where is the designated baggage claim for international flight arrivals?'
  },
  'SECURITY CHECKPOINT': {
    ipa: '/sɪˈkjʊrɪti ˈtʃɛkˌpɔɪnt/',
    definition: 'The airport inspection area where travelers and carry-on belongings are scanned for safety.',
    spanish: 'control de seguridad / filtro de revisión',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'Passengers proceeded calmly through the airport security checkpoint.',
    negativeSentence: 'Liquids over 100ml are not permitted through the security checkpoint.',
    questionSentence: 'How long did you wait in line at the security checkpoint?'
  },
  'DEPARTURE GATE': {
    ipa: '/dɪˈpɑːrtʃər ɡeɪt/',
    definition: 'The numbered terminal gateway where passengers queue to board their departing plane.',
    spanish: 'puerta de salida / puerta de embarque',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'Flight 302 is now boarding all passengers at departure gate B14.',
    negativeSentence: 'They did not arrive at the departure gate before final boarding closed.',
    questionSentence: 'Has the departure gate number been announced on the airport monitors?'
  },
  'FLIGHT ATTENDANT': {
    ipa: '/flaɪt əˈtɛndənt/',
    definition: 'An airline professional responsible for ensuring passenger safety and comfort during flights.',
    spanish: 'asistente de vuelo / sobrecargo',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The friendly flight attendant offered water and demonstrated safety procedures.',
    negativeSentence: 'The flight attendant was not available during severe turbulence.',
    questionSentence: 'Did the flight attendant help you stow your heavy bag in the overhead bin?'
  },
  'CUSTOMS DECLARATION': {
    ipa: '/ˈkʌstəmz ˌdɛkləˈreɪʃən/',
    definition: 'An official document or digital form listing imported goods and valuables entering a country.',
    spanish: 'declaración de aduanas',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'International travelers filled out the customs declaration before passport control.',
    negativeSentence: 'He had no duty-free goods exceeding the limit on his customs declaration.',
    questionSentence: 'Do we need to complete a separate customs declaration form per family?'
  },
  'OVERHEAD COMPARTMENT': {
    ipa: '/ˌoʊvərˈhɛd kəmˈpɑːrtmənt/',
    definition: 'The overhead storage bin located above airplane passenger rows for stowing carry-on baggage.',
    spanish: 'compartimento superior',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'He placed his rolling suitcase securely inside the overhead compartment.',
    negativeSentence: 'Her oversized luggage would not fit into the overhead compartment.',
    questionSentence: 'Is there still available space in the overhead compartment above our row?'
  },
  'PASSPORT CONTROL': {
    ipa: '/ˈpæspɔːrt kənˈtroʊl/',
    definition: 'The government border station where immigration officers verify citizenship and travel visas.',
    spanish: 'control de pasaportes / migración',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The immigration officer stamped the visa at passport control.',
    negativeSentence: 'Travelers without valid documentation cannot clear passport control.',
    questionSentence: 'How many minutes did it take to pass through biometric passport control?'
  },
  'WAKE UP EARLY': {
    ipa: '/weɪk ʌp ˈɜːrli/',
    definition: 'To stop sleeping and rise at dawn or before normal morning hours.',
    spanish: 'despertarse temprano',
    partOfSpeech: 'Phrasal verb phrase',
    positiveSentence: 'I always wake up early to practice 20 minutes of English pronunciation.',
    negativeSentence: 'She does not like to wake up early on Sunday mornings.',
    questionSentence: 'Do you wake up early when you have an early morning meeting?'
  },
  'BRUSH YOUR TEETH': {
    ipa: '/brʌʃ jɔːr tiːθ/',
    definition: 'To clean teeth using a toothbrush, toothpaste, and dental hygiene techniques.',
    spanish: 'cepillarse los dientes',
    partOfSpeech: 'Verb phrase',
    positiveSentence: 'You should always brush your teeth after eating breakfast and before bed.',
    negativeSentence: 'He did not forget to brush your teeth before leaving the house.',
    questionSentence: 'How often do dentists recommend you brush your teeth every day?'
  },
  'CATCH THE BUS': {
    ipa: '/kætʃ ðə bʌs/',
    definition: 'To arrive at a public transit stop in time to board the scheduled bus.',
    spanish: 'tomar / alcanzar el autobús',
    partOfSpeech: 'Verb phrase',
    positiveSentence: 'If we walk quickly, we will catch the bus on Main Street.',
    negativeSentence: 'If you leave late, you won’t catch the bus this morning.',
    questionSentence: 'What time do we need to leave to catch the bus?'
  },
  'PREPARE BREAKFAST': {
    ipa: '/prɪˈpɛər ˈbrɛkfəst/',
    definition: 'To cook or assemble the first nutritious meal of the day.',
    spanish: 'preparar el desayuno',
    partOfSpeech: 'Verb phrase',
    positiveSentence: 'Every morning, they prepare breakfast with fresh fruit and eggs.',
    negativeSentence: 'He doesn’t have time to prepare breakfast when running late.',
    questionSentence: 'Would you like to help me prepare breakfast today?'
  },
  'COMPLETE HOMEWORK': {
    ipa: '/kəmˈpliːt ˈhoʊmˌwɜːrk/',
    definition: 'To finish all academic exercises and projects assigned by a teacher.',
    spanish: 'hacer / terminar la tarea',
    partOfSpeech: 'Verb phrase',
    positiveSentence: 'Students complete homework before attending the evening tutoring session.',
    negativeSentence: 'He did not complete homework because he was unwell yesterday.',
    questionSentence: 'Did you complete homework for the English grammar unit?'
  },
  'TAKE A SHOWER': {
    ipa: '/teɪk ə ˈʃaʊər/',
    definition: 'To wash oneself thoroughly under a spray of refreshing water.',
    spanish: 'tomar una ducha / bañarse',
    partOfSpeech: 'Verb phrase',
    positiveSentence: 'After the evening workout, I take a shower to feel refreshed.',
    negativeSentence: 'She doesn’t take a shower in cold water during the winter.',
    questionSentence: 'Do you prefer to take a shower in the morning or at night?'
  },
  'GIRAFFE': {
    ipa: '/dʒɪˈræf/',
    definition: 'The world’s tallest living land mammal, native to African savannas with a long neck and spotted coat.',
    spanish: 'jirafa',
    partOfSpeech: 'Noun',
    positiveSentence: 'The tall giraffe grazed on the highest branches of the acacia tree.',
    negativeSentence: 'A giraffe cannot swim across deep rushing rivers.',
    questionSentence: 'How many hours of sleep does a wild giraffe need each day?'
  },
  'KANGAROO': {
    ipa: '/ˌkæŋɡəˈruː/',
    definition: 'An Australian marsupial with powerful hind legs for leaping and a pouch for carrying young.',
    spanish: 'canguro',
    partOfSpeech: 'Noun',
    positiveSentence: 'A wild kangaroo bounded across the vast Australian plains.',
    negativeSentence: 'A baby kangaroo does not leave its mother’s pouch immediately after birth.',
    questionSentence: 'Can a kangaroo leap forward more than nine meters in a single bound?'
  },
  'SNOW LEOPARD': {
    ipa: '/snoʊ ˈlɛpərd/',
    definition: 'A rare and elusive big cat adapted to cold high-altitude mountain cliffs in Central Asia.',
    spanish: 'leopardo de las nieves',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The solitary snow leopard climbed the rocky Himalayan ridge with ease.',
    negativeSentence: 'The snow leopard is rarely seen because of its natural camouflage.',
    questionSentence: 'Where does the endangered snow leopard build its mountain den?'
  },
  'EMPEROR PENGUIN': {
    ipa: '/ˈɛmpərər ˈpɛŋɡwɪn/',
    definition: 'The largest penguin species, renowned for breeding on Antarctic sea ice during harsh polar winters.',
    spanish: 'pingüino emperador',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The emperor penguin dove gracefully into freezing Antarctic waters to hunt fish.',
    negativeSentence: 'The emperor penguin cannot fly through the air like typical seabirds.',
    questionSentence: 'How do emperor penguin colonies protect their eggs from freezing polar winds?'
  },
  'HUMMINGBIRD': {
    ipa: '/ˈhʌmɪŋˌbɜːrd/',
    definition: 'A tiny, colorful nectar-feeding bird capable of hovering in mid-air and flying backward.',
    spanish: 'colibrí',
    partOfSpeech: 'Noun',
    positiveSentence: 'The iridescent hummingbird hovered near the blossoming red flower.',
    negativeSentence: 'A hummingbird does not eat large seeds or grain.',
    questionSentence: 'How many times per second does a hummingbird flap its wings?'
  },
  'DOLPHIN POD': {
    ipa: '/ˈdɒlfɪn pɒd/',
    definition: 'A social family group of highly intelligent marine mammals swimming together in the ocean.',
    spanish: 'manada de delfines',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'We spotted a playful dolphin pod leaping along the bow of our boat.',
    negativeSentence: 'A solitary dolphin does not usually thrive without its dolphin pod.',
    questionSentence: 'How do members of a dolphin pod communicate through acoustic clicks?'
  },
  'CHAMELEON': {
    ipa: '/kəˈmiːliən/',
    definition: 'A specialized tree lizard famous for changing skin pigmentation, rotating eyes, and a projectile tongue.',
    spanish: 'camaleón',
    partOfSpeech: 'Noun',
    positiveSentence: 'The chameleon blended perfectly with the green leaves of the branch.',
    negativeSentence: 'A chameleon does not change color solely for camouflage but also for mood.',
    questionSentence: 'How fast can a chameleon extend its tongue to catch insects?'
  },
  'GOLDEN EAGLE': {
    ipa: '/ˈɡoʊldən ˈiːɡəl/',
    definition: 'A powerful bird of prey with expansive wingspan, keen eyesight, and lethal talons.',
    spanish: 'águila real',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The golden eagle soared high above the alpine mountains searching for prey.',
    negativeSentence: 'The golden eagle is not an active nocturnal hunter.',
    questionSentence: 'Can a golden eagle spot small animals from over a mile away?'
  },
  'SPAGHETTI BOLOGNESE': {
    ipa: '/spəˈɡɛti ˌbɒləˈneɪz/',
    definition: 'A classic Italian pasta dish served with a slow-simmered rich savory meat and tomato sauce.',
    spanish: 'espagueti a la boloñesa',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'We enjoyed a warm plate of spaghetti bolognese topped with fresh parmesan.',
    negativeSentence: 'She does not prepare spaghetti bolognese with cream or seafood.',
    questionSentence: 'Would you like some grated parmesan cheese on your spaghetti bolognese?'
  },
  'BLUEBERRY PANCAKES': {
    ipa: '/ˈbluːˌbɛri ˈpænkeɪks/',
    definition: 'Fluffy griddled breakfast cakes filled with sweet berries and drizzled with warm maple syrup.',
    spanish: 'panqueques de arándanos',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'My family baked warm blueberry pancakes for Sunday brunch.',
    negativeSentence: 'He didn’t add too much sugar to the blueberry pancakes batter.',
    questionSentence: 'Do you prefer pure maple syrup or whipped butter on your blueberry pancakes?'
  },
  'GUACAMOLE DIP': {
    ipa: '/ˌɡwɑːkəˈmoʊli dɪp/',
    definition: 'A creamy traditional Mexican dip made from mashed ripe avocados, lime, onion, and cilantro.',
    spanish: 'guacamole',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'We dipped crunchy corn tortilla chips into fresh guacamole dip.',
    negativeSentence: 'Real guacamole dip does not contain processed mayonnaise.',
    questionSentence: 'How many ripe avocados do we need to prepare this guacamole dip?'
  },
  'CHOCOLATE BROWNIE': {
    ipa: '/ˈtʃɒklɪt ˈbraʊni/',
    definition: 'A rich, fudgy baked dessert square packed with cocoa flavor and often walnuts or chocolate chunks.',
    spanish: 'brownie de chocolate',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The bakery served a warm chocolate brownie alongside vanilla ice cream.',
    negativeSentence: 'This vegan chocolate brownie does not contain dairy butter or eggs.',
    questionSentence: 'Is this chocolate brownie baked with crunchy walnuts or dark chocolate chips?'
  },
  'STRAWBERRY SMOOTHIE': {
    ipa: '/ˈstrɔːˌbɛri ˈsmuːði/',
    definition: 'A refreshing blended cold beverage combining fresh ripe strawberries, yogurt, ice, and honey.',
    spanish: 'licuado / batido de fresa',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'After the gym, she drank a chilled strawberry smoothie.',
    negativeSentence: 'I did not order a strawberry smoothie with artificial sweeteners.',
    questionSentence: 'Can you blend a dairy-free strawberry smoothie with almond milk?'
  },
  'CRISPY CROISSANT': {
    ipa: '/ˈkrɪspi krwɑːˈsɒ̃/',
    definition: 'A flaky, buttery crescent-shaped French pastry baked to golden perfection with laminated dough.',
    spanish: 'croissant crujiente / cuernito',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'She ordered a hot espresso and a warm crispy croissant at the Parisian café.',
    negativeSentence: 'A stale croissant is never as delicious as a fresh crispy croissant.',
    questionSentence: 'Have you ever tried baking a homemade crispy croissant from scratch?'
  },
  'SOFTWARE ARCHITECT': {
    ipa: '/ˈsɒftwɛər ˈɑːrkɪtɛkt/',
    definition: 'A senior technology engineer who designs high-level system structures, databases, and software standards.',
    spanish: 'arquitecto de software',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The software architect designed a cloud framework to support millions of active users.',
    negativeSentence: 'A junior programmer does not immediately take on the role of a software architect.',
    questionSentence: 'What programming and design certifications does a software architect need?'
  },
  'WILDLIFE BIOLOGIST': {
    ipa: '/ˈwaɪldlaɪf baɪˈɒlədʒɪst/',
    definition: 'A scientist who studies animal behaviors, habitats, conservation, and ecosystem preservation.',
    spanish: 'biólogo de vida silvestre',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The wildlife biologist tagged migratory birds to monitor their travel routes.',
    negativeSentence: 'A wildlife biologist doesn’t spend all day inside an office.',
    questionSentence: 'Why did the wildlife biologist choose to study marine life in the Arctic?'
  },
  'ASTRONAUT PILOT': {
    ipa: '/ˈæstrənɔːt ˈpaɪlət/',
    definition: 'A trained aviator qualified to fly and command space exploration vessels and orbital stations.',
    spanish: 'piloto astronauta',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The astronaut pilot docked the spacecraft safely at the international space station.',
    negativeSentence: 'An astronaut pilot cannot panic during critical orbital maneuvers.',
    questionSentence: 'How many flight hours are required to qualify as a certified astronaut pilot?'
  },
  'PEDIATRIC DOCTOR': {
    ipa: '/ˌpiːdiˈætrɪk ˈdɒktər/',
    definition: 'A medical physician specializing in the healthcare, development, and treatment of children and infants.',
    spanish: 'médico pediatra',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The kind pediatric doctor comforted the nervous child before the checkup.',
    negativeSentence: 'A pediatric doctor does not typically treat elderly adult patients.',
    questionSentence: 'When should parents schedule a wellness visit with their pediatric doctor?'
  },
  'GRAPHIC DESIGNER': {
    ipa: '/ˈɡræfɪk dɪˈzaɪnər/',
    definition: 'A visual creative professional who crafts logos, brand identities, typography, and digital layouts.',
    spanish: 'diseñador gráfico',
    partOfSpeech: 'Noun phrase',
    positiveSentence: 'The graphic designer created a stunning typographic identity for the school app.',
    negativeSentence: 'A graphic designer doesn’t rely solely on stock templates.',
    questionSentence: 'Which digital design software does the graphic designer use every day?'
  },
  'ARCHAEOLOGIST': {
    ipa: '/ˌɑːrkiˈɒlədʒɪst/',
    definition: 'A historic scientist who excavates ancient sites to discover artifacts, bones, and past human civilizations.',
    spanish: 'arqueólogo / arqueóloga',
    partOfSpeech: 'Noun',
    positiveSentence: 'The archaeologist carefully unearthed 2,000-year-old pottery in the desert.',
    negativeSentence: 'An archaeologist does not rush excavations without meticulous documentation.',
    questionSentence: 'What ancient discovery inspired you to become an archaeologist?'
  }
};

/**
 * Generate synthetic IPA transcription for dynamic vocabulary
 */
export function generateSyntheticIPA(word: string): string {
  const clean = word.trim().toUpperCase();
  if (VOCAB_DICTIONARY[clean]?.ipa) {
    return VOCAB_DICTIONARY[clean].ipa;
  }

  // Heuristic rule-based phonetic approximation
  const words = clean.split(/\s+/);
  const ipaWords = words.map((w) => {
    let lower = w.toLowerCase();
    lower = lower
      .replace(/tion/g, 'ʃən')
      .replace(/sion/g, 'ʒən')
      .replace(/ph/g, 'f')
      .replace(/ch/g, 'tʃ')
      .replace(/sh/g, 'ʃ')
      .replace(/th/g, 'θ')
      .replace(/ee/g, 'iː')
      .replace(/oo/g, 'uː')
      .replace(/ea/g, 'iː')
      .replace(/ai|ay/g, 'eɪ')
      .replace(/igh|ie/g, 'aɪ')
      .replace(/oa|ow/g, 'oʊ')
      .replace(/qu/g, 'kw')
      .replace(/ck/g, 'k')
      .replace(/ng/g, 'ŋ');
    return `/${lower}/`;
  });

  return ipaWords.join(' ');
}

/**
 * Get or dynamically generate complete Linguistic Enrichment data for any term
 */
export function getLinguisticData(word: string, category?: string): LinguisticEnrichment {
  const clean = word.trim().toUpperCase();
  if (VOCAB_DICTIONARY[clean]) {
    return VOCAB_DICTIONARY[clean];
  }

  const words = clean.split(/\s+/);
  const letterCount = clean.replace(/[^A-Z0-9]/g, '').length;
  const isPhrase = words.length > 1;
  const firstLetter = clean.charAt(0);
  const lastLetter = clean.charAt(clean.length - 1);
  const catText = category || 'General Topic';

  return {
    ipa: generateSyntheticIPA(clean),
    definition: `A specialized ${catText.toLowerCase()} term in English consisting of ${letterCount} letters${isPhrase ? ` across ${words.length} words` : ''}.`,
    spanish: `término de ${catText}`,
    partOfSpeech: isPhrase ? 'Compound phrase' : 'Vocabulary word',
    positiveSentence: `In daily conversation, native speakers frequently use the term "${word}".`,
    negativeSentence: `It is not uncommon for ESL students to encounter "${word}" in ${catText.toLowerCase()} context.`,
    questionSentence: `Can you explain the meaning and proper context of "${word}" in English?`
  };
}

/**
 * Dynamic Fallback Generator for Always-Clickable Hints
 */
export function getAlwaysValidHint(
  hintNumber: 1 | 2 | 3,
  rawHint: string | undefined,
  word: string,
  category?: string
): string {
  if (rawHint && rawHint.trim().length > 0) {
    return rawHint.trim();
  }

  const clean = word.trim().toUpperCase();
  const enrich = getLinguisticData(clean, category);
  const words = clean.split(/\s+/);
  const letterCount = clean.replace(/[^A-Z0-9]/g, '').length;
  const firstChar = clean.charAt(0);
  const lastChar = clean.charAt(clean.length - 1);

  if (hintNumber === 1) {
    // Hint 1: Definition or Letter/Word breakdown
    if (VOCAB_DICTIONARY[clean]?.definition) {
      return VOCAB_DICTIONARY[clean].definition;
    }
    return `This term consists of ${letterCount} letter${letterCount === 1 ? '' : 's'}${
      words.length > 1 ? ` across ${words.length} words` : ''
    }. Related to ${category || 'curriculum vocabulary'}.`;
  }

  if (hintNumber === 2) {
    // Hint 2: Grammatical / Letter boundaries Clue
    if (VOCAB_DICTIONARY[clean]?.partOfSpeech) {
      return `Grammar Clue: ${VOCAB_DICTIONARY[clean].partOfSpeech}. Starts with '${firstChar}' and ends with '${lastChar}'.`;
    }
    return `Clue: Starts with '${firstChar}' and ends with '${lastChar}'. (${category || 'English Vocabulary'})`;
  }

  // Hint 3: Context Sentence with blank
  if (VOCAB_DICTIONARY[clean]?.positiveSentence) {
    const orig = VOCAB_DICTIONARY[clean].positiveSentence;
    // Replace the term (case-insensitive) with blank ________
    const regex = new RegExp(word.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&'), 'gi');
    return orig.replace(regex, '________');
  }

  return `In our lesson on ${category || 'English'}, we always study the word ________ to expand our fluency.`;
}
