import { Quote, SongTrack, NostalgicMemory, DialectPhrase, PremPatra } from '../types';

export const NOSTALGIC_QUOTES: Quote[] = [
  {
    id: 'q1',
    hindi: 'तोहार आँखिन में गंगा जी के पानी जइसन पावन अउर गहरा प्यार बा...',
    transliteration: 'Tohar aankhin mein Ganga ji ke paani jaisan paawan aur gehra pyaar ba...',
    translation: 'In your eyes lies a love as pure and profound as the waters of Holy Ganga.',
    dialect: 'Bhojpuri',
    context: 'Evening at Gandhi Ghat, Patna'
  },
  {
    id: 'q2',
    hindi: 'हमर एच.सी. वर्मा के किताब में राखल सूखल गुलाब के फूल अहाँ छी...',
    transliteration: 'Hamar H.C. Verma ke kitaab mein raakhal sookhal gulaab ke phool ahaan chhi...',
    translation: 'You are that dried red rose secretly preserved inside my physics book.',
    dialect: 'Maithili',
    context: 'Patna University Central Library, 1998'
  },
  {
    id: 'q3',
    hindi: 'साइकिल के करियर पर बइठा के पूरा शहर घुमा देब, बस एक बेर हँस के देखऽ त सही!',
    transliteration: 'Cycle ke carrier par baitha ke poora shahar ghuma deb, bas ek ber hans ke dekha ta sahi!',
    translation: 'I will ride you across the entire city on the carrier of my Atlas cycle, if you only look back and smile once.',
    dialect: 'Bhojpuri',
    context: 'Boring Road to Maurya Lok, Patna'
  },
  {
    id: 'q4',
    hindi: 'अहाँक बिना ई मिथिलाक सांझ सेहो अधूरा बुझाइत अछि...',
    transliteration: 'Ahaank bina ee Mithilak saanjh seho adhoora bujhait achhi...',
    translation: 'Without you, even the serene evening breeze of Mithila feels incomplete.',
    dialect: 'Maithili',
    context: 'Darbhanga Raj Compound'
  },
  {
    id: 'q5',
    hindi: 'इश्क त बेहिसाब बा, कहऽ त कुल्हड़ वाली चाय पर जिनगी के बात होखे?',
    transliteration: 'Ishq ta behisaab ba, kaha ta kulhad waali chai par jinagi ke baat hokhe?',
    translation: 'My love is boundless; shall we sit over earthen cups of steaming tea and talk about forever?',
    dialect: 'Hindi-Bihari',
    context: 'Ghat Tapri at Dusk'
  },
  {
    id: 'q6',
    hindi: 'छठि मईया के घाट पर जब अहाँ सूप उठेलहुँ, हमर मन बस अहाँक अरघ बन गेल...',
    transliteration: 'Chhathi Maiya ke ghaat par jab ahaan soop uthelhun, hamar mann bas ahaank aragh ban gel...',
    translation: 'When you lifted the sacred bamboo soop at Chhath dawn, my soul became your humble offering.',
    dialect: 'Maithili',
    context: 'Chhath Puja Mahaparv, Bhagalpur Ghat'
  },
  {
    id: 'q7',
    hindi: 'तोहरा बिना जिया जइसन बिन पानी के मछली, तनिक खबरिया त ले लऽ राजा...',
    transliteration: 'Tohra bina jiya jaisan bin paani ke machhali, tanik khabariya ta le la raja...',
    translation: 'Without you my heart is like a fish out of water; send even a whisper of your news.',
    dialect: 'Bhojpuri',
    context: 'Letters by Dakia Babu, Gaya'
  }
];

export const PLAYLIST_TRACKS: SongTrack[] = [
  {
    id: 't1',
    title: 'Bihari Pyaar • Nostalgic Melodies',
    artist: 'Soul of Bihar & Folk Romance',
    origin: 'Bihar Nostalgia Collection',
    youtubeId: 'xL2Mwrip2Uk',
    duration: 'Play Video',
    vibe: 'Pure Timeless Nostalgia'
  },
  {
    id: 't2',
    title: 'Chhath Ghaat Ke Prem Rang',
    artist: 'Mithila & Magadh Acoustics',
    origin: 'Ganga Ghat Twilight',
    youtubeId: 'xL2Mwrip2Uk',
    duration: 'Live Flow',
    vibe: 'Spiritual & Deep Romance'
  },
  {
    id: 't3',
    title: 'Maurya Express Lo-Fi Journey',
    artist: 'Bihari Train Memories',
    origin: 'Patna to Ranchi Track',
    youtubeId: 'xL2Mwrip2Uk',
    duration: 'Acoustic',
    vibe: 'Window Seat & Monsoon Breeze'
  }
];

export const NOSTALGIC_MEMORIES: NostalgicMemory[] = [
  {
    id: 'm1',
    title: 'The Atlas Cycle & Rear Carrier',
    hindiTitle: 'साइकिल के करियर पर पहला सफर',
    location: 'Boring Road to Eco Park, Patna',
    tagline: 'Tring-tring bell, holding on tight over railway crossings',
    description: 'Before scooters and phones, romance had two wheels and a chrome bell. Ringing the bell twice outside her street corner to give a secret signal, carrying heavy books in the front basket, and pedaling through cool winter morning fog.',
    details: ['Atlas Gold Line cycle with chain cover', 'Gamchha tied on handlebar for summer heat', 'Secret bell codes: 2 rings means "I am here"'],
    era: '1990s - 2000s',
    iconName: 'Bike',
    color: '#d97736'
  },
  {
    id: 'm2',
    title: 'Letters in H.C. Verma Physics Book',
    hindiTitle: 'किताब में छुपा प्रेम-पत्र',
    location: 'Patna Science College & PU Library',
    tagline: 'Concepts of Physics, Page 142, Dried Bougainvillea Petal',
    description: 'Exchanging notes folded meticulously into tiny squares between Chapter 7 Rotational Dynamics. Waiting three days for a reply scribbled in the margin with Reynolds 045 blue ink.',
    details: ['Reynolds 045 blue ballpoint handwriting', 'Square folded postcard with secret code words', 'Passed during group study under banyan trees'],
    era: 'Late 90s',
    iconName: 'BookHeart',
    color: '#c2410c'
  },
  {
    id: 'm3',
    title: 'Ganga Ghat Kulhad Chai at Twilight',
    hindiTitle: 'गंगा घाट, कुल्हड़ चाय अउर मौन बतकही',
    location: 'Gandhi Ghat / Kali Ghat, Patna',
    tagline: 'Smell of wet clay, steaming cardamom, and quiet glances',
    description: 'Sitting on the granite steps as evening Aarti bells reverberate across the river. Sharing a single earthen cup of sweet ginger tea without needing words, watching the wooden boats glide silently into the dusk.',
    details: ['Freshly baked terracotta kulhad with tea crust', 'Sunset reflecting gold over Ganga ripples', 'Temple conch shell sounding in the distance'],
    era: 'Timeless',
    iconName: 'Coffee',
    color: '#eab308'
  },
  {
    id: 'm4',
    title: 'Vividh Bharati Radio Farmaish',
    hindiTitle: 'विविध भारती पर आप की फरमाइश',
    location: 'Akashvani Patna 102.3 MHz',
    tagline: 'Sending postal postcards to request a song for "Someone in Darbhanga"',
    description: 'Tuning the Murphy valve radio knob through crackles and static at 8:00 PM. Listening with pounding heart as the announcer says: "Ab agla geet, Patna se Asif ji ki taraf se unke khaas humsafar ke liye..."',
    details: ['Murphy wooden cabinet valve radio', 'Glowing yellow tuning dial needle', 'The signature Akashvani morning tune flute'],
    era: '1980s - 1990s',
    iconName: 'Radio',
    color: '#b45309'
  },
  {
    id: 'm5',
    title: 'Rooftop Kite Eye-Contact',
    hindiTitle: 'छत पर पतंगबाजी अउर तिरछी नज़र',
    location: 'Old Patna / Gaya Old Town',
    tagline: 'Flying kites on Makar Sankranti just to look at the adjacent terrace',
    description: 'Pretending to guide the paper kite in the wind while sneaking glances across the brick parapet. A brief wave behind the clothes drying on the string was enough to make a whole week brighter.',
    details: ['Handmade paper kites with cotton manjha', 'Terrace parapet with drying red chilies', 'Eye-contact through the drying cotton sarees'],
    era: 'Early 2000s',
    iconName: 'Send',
    color: '#0284c7'
  },
  {
    id: 'm6',
    title: 'Chhath Mahaparv Twilight Glance',
    hindiTitle: 'छठ घाट पर सादगी भरल प्रेम',
    location: 'Barari Ghat Bhagalpur & Simaria Ghat',
    tagline: 'Purity, brass lamps, sugarcanes, and quiet prayers for togetherness',
    description: 'In the sacred glow of thousands of earthen diyas at evening Sandhya Arghya, praying secretly to Sun God Surya for the wellbeing of that one special soul walking gracefully with the bamboo daura.',
    details: ['Earthen diyas floating on calm river waters', 'Sound of brass bells and Kelwa Ke Paat Par', 'Pure devotion woven seamlessly with silent love'],
    era: 'Eternal Heritage',
    iconName: 'Flame',
    color: '#f59e0b'
  }
];

export const DIALECT_PHRASES: DialectPhrase[] = [
  {
    dialect: 'मैथिली (Maithili)',
    phrase: 'हम अहाँ सं बहुत प्रेम करैत छी',
    meaning: 'I love you deeply with all my heart',
    literal: 'Hum ahaan sa bahut prem karait chhi',
    example: 'Used with supreme respect and poetic softness in Mithila.',
    audioPronunciationText: 'Hum ahaan sa bahut prem karait chhi'
  },
  {
    dialect: 'भोजपुरी (Bhojpuri)',
    phrase: 'तोहार हँसी जइसे बसंत के मीठ घाम',
    meaning: 'Your sweet smile feels like the soothing sunshine of spring',
    literal: 'Tohar hansi jaise basant ke meeth ghaam',
    example: 'Spoken with rustic warmth, rhythm, and honest emotion.',
    audioPronunciationText: 'Tohar hansi jaise basant ke meeth ghaam'
  },
  {
    dialect: 'मगही (Magahi)',
    phrase: 'तोहरा देखले बिना दिनवे नइखे कटत',
    meaning: 'My day simply does not pass without catching a glimpse of you',
    literal: 'Tohra dekhle bina dinwe naikhe katat',
    example: 'Deeply expressive Magadh romance around Gaya and Nalanda.',
    audioPronunciationText: 'Tohra dekhle bina dinwe naikhe katat'
  },
  {
    dialect: 'अंगिका (Angika)',
    phrase: 'तोरा बिन ई मनवा कतहू नय लगै छौ',
    meaning: 'Without you, my restless heart finds peace nowhere',
    literal: 'Tora bin ee manwa katahoo nay lagai chhau',
    example: 'Silk city Bhagalpur and Ang region heartfelt expression.',
    audioPronunciationText: 'Tora bin ee manwa katahoo nay lagai chhau'
  }
];

export const DEFAULT_PREM_PATRA: PremPatra = {
  sender: 'अदना आशिक (Your Devoted One)',
  receiver: 'चाँद जइसन हमसफ़र (Beloved Soul)',
  location: 'गांधी घाट, पटना (Gandhi Ghat, Patna)',
  date: 'कार्तिक पूर्णिमा, १९९७ (Kartik Purnima)',
  stampCity: 'PATNA G.P.O. • 800001',
  letterHindi: `प्रियतम,
सप्रेम प्रणाम एवं गंगा जी के पावन लहरन जइसन प्यार।

आज जब शाम के वक़्त आकाशवाणी पर पुरान तराना बजल, त मन अचानक से आपके ओही मुस्कान पर अटक गइल। याद बा जब कॉलेज के मोड़ पर साइकिल के घंटी बजा के हम गुजरत रहीं, अउर रउआ तनिक मुसका के आपन नजर झुका लेले रहीं? 

हमर एच.सी. वर्मा के किताब में आजो रउआ हाथ के दिहल सूखल गुलाब सुरक्षित बा। लोग कहेला कि जमाना बदल गइल बा, पर हमार ई बिहारी दिल आजो ओही कुल्हड़ वाली चाय के गरमाहट अउर रउआ आवाज़ के मिठास में बसल बा।

छठि मईया से ईहे प्रार्थना बा कि गंगा जी के पानी जइसन ई पावन प्रीत जिनगी भर बहते रहे।

रउआ आपन ध्यान रखब।

— तोहार आपन`,
  letterEnglish: `Dearest Beloved,
Warmest salutations and love as pure and eternal as the ripples of Holy Ganga.

Today as evening descended and the old melody played on Vividh Bharati radio, my heart drifted straight to your gentle smile. Do you remember when I would pedal past the college corner ringing my cycle bell, and you would look away with that tender half-smile?

That dried red rose you slipped into my physics book remains safe and fragrant in my heart. People say times have moved on, but this Bihari heart is still rooted in the warmth of earthen chai and the melody of your laughter.

May our bond flow ever pure and steadfast like Mother Ganga.

Take care of yourself.

— Forever Yours`
};
