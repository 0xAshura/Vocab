const entry = (id, level, word, partOfSpeech, meaning, example, tip) => ({
  id,
  level,
  word,
  partOfSpeech,
  meaning,
  example,
  tip,
});

const LEVELS = [
  {
    code: "A1",
    label: "A1 Beginner",
    blurb: "basic everyday English",
  },
  {
    code: "A2",
    label: "A2 Elementary",
    blurb: "simple descriptions and daily life",
  },
  {
    code: "B1",
    label: "B1 Intermediate",
    blurb: "clear ideas and common opinions",
  },
  {
    code: "B2",
    label: "B2 Upper Intermediate",
    blurb: "more precise and academic English",
  },
  {
    code: "C1",
    label: "C1 Advanced",
    blurb: "complex, flexible expression",
  },
];

const DAILY_LEVEL_ORDER = LEVELS.map((level) => level.code);

const WORD_BANK = [
  entry(
    "a1-bakery",
    "A1",
    "bakery",
    "noun",
    "a shop where bread and cakes are made or sold",
    "We stopped at the bakery to buy warm bread for dinner.",
    "Picture the smell of fresh bread to remember this word."
  ),
  entry(
    "a1-borrow",
    "A1",
    "borrow",
    "verb",
    "to take something for a short time and give it back later",
    "Can I borrow your pen for a minute?",
    "Borrow means take and return, not keep."
  ),
  entry(
    "a1-careful",
    "A1",
    "careful",
    "adjective",
    "giving attention so that you avoid mistakes or danger",
    "Be careful when you carry the hot soup.",
    "Careful is often used before actions that need attention."
  ),
  entry(
    "a1-corner",
    "A1",
    "corner",
    "noun",
    "the place where two lines, walls, or streets meet",
    "The cafe is on the corner near the station.",
    "Think of the edge where two sides meet."
  ),
  entry(
    "a1-early",
    "A1",
    "early",
    "adjective",
    "before the expected or usual time",
    "I woke up early to catch the first bus.",
    "Early is the opposite of late."
  ),
  entry(
    "a1-friendly",
    "A1",
    "friendly",
    "adjective",
    "kind and pleasant to other people",
    "Our new neighbor is very friendly.",
    "Friendly describes warm behavior toward others."
  ),
  entry(
    "a1-healthy",
    "A1",
    "healthy",
    "adjective",
    "good for your body or in good physical condition",
    "Fruit is a healthy snack after school.",
    "Use healthy for food, habits, and people."
  ),
  entry(
    "a1-invite",
    "A1",
    "invite",
    "verb",
    "to ask someone to come somewhere or join something",
    "She invited us to her birthday party.",
    "Invite is used for events, meals, and meetings."
  ),
  entry(
    "a1-kitchen",
    "A1",
    "kitchen",
    "noun",
    "the room where food is cooked",
    "My father is making tea in the kitchen.",
    "Kitchen is a common home word, useful in daily conversation."
  ),
  entry(
    "a1-laugh",
    "A1",
    "laugh",
    "verb",
    "to make the sound and movement that shows happiness",
    "The children laugh when the puppy runs in circles.",
    "Laugh is both a sound and a reaction."
  ),
  entry(
    "a1-market",
    "A1",
    "market",
    "noun",
    "a place where people buy and sell food or other goods",
    "We bought vegetables at the local market.",
    "Market often suggests an open or busy shopping place."
  ),
  entry(
    "a1-quiet",
    "A1",
    "quiet",
    "adjective",
    "making little noise",
    "Please be quiet while the baby is sleeping.",
    "Quiet can describe places, voices, or people."
  ),
  entry(
    "a1-travel",
    "A1",
    "travel",
    "verb",
    "to go from one place to another",
    "Many people travel during the summer holidays.",
    "Travel is a general word for moving between places."
  ),
  entry(
    "a1-bridge",
    "A1",
    "bridge",
    "noun",
    "a structure that lets people or vehicles cross over something",
    "We walked across the bridge over the river.",
    "Imagine a bridge connecting two sides."
  ),
  entry(
    "a1-cloud",
    "A1",
    "cloud",
    "noun",
    "a white or gray shape in the sky made of water",
    "A dark cloud covered the sun before it rained.",
    "Cloud is common in weather and nature vocabulary."
  ),
  entry(
    "a2-advice",
    "A2",
    "advice",
    "noun",
    "suggestions about what someone should do",
    "My teacher gave me good advice about studying.",
    "Advice is uncountable, so we say some advice, not an advice."
  ),
  entry(
    "a2-balance",
    "A2",
    "balance",
    "noun",
    "a state where things are even, steady, or under control",
    "She kept her balance on the narrow wall.",
    "Balance can be physical or about life and time."
  ),
  entry(
    "a2-choose",
    "A2",
    "choose",
    "verb",
    "to decide which person or thing you want",
    "You can choose any seat near the window.",
    "Choose becomes chose in the past tense."
  ),
  entry(
    "a2-decision",
    "A2",
    "decision",
    "noun",
    "a choice you make after thinking",
    "Moving to another city was a big decision.",
    "Decision is the noun form of decide."
  ),
  entry(
    "a2-familiar",
    "A2",
    "familiar",
    "adjective",
    "known to you because you have seen, heard, or learned it before",
    "That song sounds familiar to me.",
    "Familiar does not mean family, even though they look similar."
  ),
  entry(
    "a2-gesture",
    "A2",
    "gesture",
    "noun",
    "a movement of your hands or body that expresses meaning",
    "He made a small gesture to show us where to sit.",
    "Gesture helps when words are not enough."
  ),
  entry(
    "a2-honest",
    "A2",
    "honest",
    "adjective",
    "truthful and not trying to cheat anyone",
    "Please be honest about how you feel.",
    "Honest starts with a silent h sound."
  ),
  entry(
    "a2-journey",
    "A2",
    "journey",
    "noun",
    "the act of traveling from one place to another",
    "The train journey was long but comfortable.",
    "Journey often sounds a little more personal than trip."
  ),
  entry(
    "a2-local",
    "A2",
    "local",
    "adjective",
    "coming from or related to the area near you",
    "We bought honey from a local farm.",
    "Local is often used for food, shops, and news."
  ),
  entry(
    "a2-mention",
    "A2",
    "mention",
    "verb",
    "to say something briefly without giving many details",
    "She mentioned your name during the meeting.",
    "Mention is useful when something is not the main topic."
  ),
  entry(
    "a2-nervous",
    "A2",
    "nervous",
    "adjective",
    "worried or slightly afraid",
    "I felt nervous before my first job interview.",
    "Nervous often appears with before, about, or around."
  ),
  entry(
    "a2-ordinary",
    "A2",
    "ordinary",
    "adjective",
    "not special, unusual, or different",
    "It looked like an ordinary day at first.",
    "Ordinary is a gentle way to say normal."
  ),
  entry(
    "a2-prepare",
    "A2",
    "prepare",
    "verb",
    "to get ready for something",
    "We need to prepare for the exam this weekend.",
    "Prepare is common with meals, trips, and tests."
  ),
  entry(
    "a2-receive",
    "A2",
    "receive",
    "verb",
    "to get something that is sent or given to you",
    "Did you receive my email this morning?",
    "Receive is more formal than get."
  ),
  entry(
    "a2-environment",
    "A2",
    "environment",
    "noun",
    "the natural world or the conditions around us",
    "Recycling helps protect the environment.",
    "Environment is often used in school and news topics."
  ),
  entry(
    "b1-achieve",
    "B1",
    "achieve",
    "verb",
    "to succeed in reaching a goal",
    "She worked hard to achieve her dream of becoming a nurse.",
    "Achieve usually follows effort and planning."
  ),
  entry(
    "b1-benefit",
    "B1",
    "benefit",
    "noun",
    "a helpful result or advantage",
    "One benefit of walking is better sleep.",
    "Benefit answers the question, what good comes from this?"
  ),
  entry(
    "b1-confident",
    "B1",
    "confident",
    "adjective",
    "sure about your abilities, ideas, or future success",
    "After more practice, he felt confident about speaking English.",
    "Confident is stronger than simply not nervous."
  ),
  entry(
    "b1-device",
    "B1",
    "device",
    "noun",
    "an object or machine designed for a special purpose",
    "This device measures the temperature of the room.",
    "Device is common for phones, tools, and smart machines."
  ),
  entry(
    "b1-encourage",
    "B1",
    "encourage",
    "verb",
    "to give someone support, hope, or confidence",
    "My friends encourage me to keep learning.",
    "Encourage often leads to action or persistence."
  ),
  entry(
    "b1-flexible",
    "B1",
    "flexible",
    "adjective",
    "able to change or adjust easily",
    "A flexible plan helped us handle the bad weather.",
    "Flexible can describe schedules, ideas, and materials."
  ),
  entry(
    "b1-improve",
    "B1",
    "improve",
    "verb",
    "to make something better or become better",
    "Reading every day will improve your vocabulary.",
    "Improve often pairs with skills, health, or quality."
  ),
  entry(
    "b1-observe",
    "B1",
    "observe",
    "verb",
    "to watch something carefully",
    "Scientists observe the birds during the winter.",
    "Observe is more careful and focused than just watch."
  ),
  entry(
    "b1-patient",
    "B1",
    "patient",
    "adjective",
    "able to stay calm while waiting or dealing with difficulty",
    "You need to be patient when you learn a new skill.",
    "Patient describes calm self-control, not speed."
  ),
  entry(
    "b1-recommend",
    "B1",
    "recommend",
    "verb",
    "to suggest that someone should try or use something",
    "I recommend this podcast for listening practice.",
    "Recommend is stronger than mention because it shows approval."
  ),
  entry(
    "b1-respect",
    "B1",
    "respect",
    "noun",
    "a feeling of admiration or polite care for someone or something",
    "Good teams show respect for each person's ideas.",
    "Respect can be both a feeling and an action."
  ),
  entry(
    "b1-solution",
    "B1",
    "solution",
    "noun",
    "an answer to a problem",
    "We finally found a simple solution to the bug.",
    "Solution usually appears when a problem is solved."
  ),
  entry(
    "b1-typical",
    "B1",
    "typical",
    "adjective",
    "having the usual qualities of a person, thing, or group",
    "Rainy afternoons are typical in spring here.",
    "Typical means common for that case, not strange."
  ),
  entry(
    "b1-valuable",
    "B1",
    "valuable",
    "adjective",
    "worth a lot or very useful",
    "Her feedback was valuable during the project review.",
    "Valuable can mean expensive or highly helpful."
  ),
  entry(
    "b1-wonder",
    "B1",
    "wonder",
    "verb",
    "to think about something with curiosity or doubt",
    "I wonder why the shop closed so early today.",
    "Wonder often starts a thoughtful question in your mind."
  ),
  entry(
    "b2-adapt",
    "B2",
    "adapt",
    "verb",
    "to change in order to fit new conditions",
    "Small businesses must adapt quickly to market changes.",
    "Adapt is common when situations do not stay the same."
  ),
  entry(
    "b2-apparent",
    "B2",
    "apparent",
    "adjective",
    "easy to notice or understand",
    "It soon became apparent that the plan needed more time.",
    "Apparent often introduces something that becomes clear."
  ),
  entry(
    "b2-capacity",
    "B2",
    "capacity",
    "noun",
    "the maximum amount something can hold or do",
    "The hall has a capacity of two hundred people.",
    "Capacity can describe space, power, or ability."
  ),
  entry(
    "b2-complex",
    "B2",
    "complex",
    "adjective",
    "made of many connected parts and not easy to understand",
    "Climate change is a complex global issue.",
    "Complex is the opposite of simple."
  ),
  entry(
    "b2-decline",
    "B2",
    "decline",
    "verb",
    "to become less or to politely refuse something",
    "Sales began to decline after the summer season ended.",
    "Decline has both a downwards meaning and a polite no."
  ),
  entry(
    "b2-efficient",
    "B2",
    "efficient",
    "adjective",
    "working well without wasting time, money, or energy",
    "A clear checklist made the team more efficient.",
    "Efficient focuses on doing things well with less waste."
  ),
  entry(
    "b2-generate",
    "B2",
    "generate",
    "verb",
    "to produce, create, or cause something",
    "The campaign helped generate interest in the event.",
    "Generate is useful for ideas, heat, energy, and data."
  ),
  entry(
    "b2-highlight",
    "B2",
    "highlight",
    "verb",
    "to make something stand out or call attention to it",
    "The report highlights the most urgent problems.",
    "Highlight points people to what matters most."
  ),
  entry(
    "b2-impact",
    "B2",
    "impact",
    "noun",
    "a strong effect on someone or something",
    "The new library had a positive impact on the community.",
    "Impact often describes influence that can be measured or felt."
  ),
  entry(
    "b2-maintain",
    "B2",
    "maintain",
    "verb",
    "to keep something at the same level or in good condition",
    "It takes daily practice to maintain your progress.",
    "Maintain is often about keeping, not starting."
  ),
  entry(
    "b2-negotiate",
    "B2",
    "negotiate",
    "verb",
    "to discuss something in order to reach an agreement",
    "Both sides agreed to negotiate a new contract.",
    "Negotiate is common in business, politics, and problem-solving."
  ),
  entry(
    "b2-precise",
    "B2",
    "precise",
    "adjective",
    "exact and accurate",
    "Please give precise instructions for the software setup.",
    "Precise is stronger and narrower than clear."
  ),
  entry(
    "b2-resolve",
    "B2",
    "resolve",
    "verb",
    "to solve a problem or make a firm decision",
    "We need to resolve the issue before tomorrow's launch.",
    "Resolve is useful for conflict, trouble, and determination."
  ),
  entry(
    "b2-significant",
    "B2",
    "significant",
    "adjective",
    "important enough to deserve attention",
    "There was a significant increase in attendance this year.",
    "Significant can describe meaning, size, or effect."
  ),
  entry(
    "b2-strategy",
    "B2",
    "strategy",
    "noun",
    "a careful plan for achieving something",
    "Our study strategy includes reading, writing, and review.",
    "Strategy focuses on the big plan, not one small action."
  ),
  entry(
    "c1-articulate",
    "C1",
    "articulate",
    "adjective",
    "able to express ideas clearly and effectively",
    "She is articulate enough to explain difficult topics simply.",
    "Articulate often praises speaking or writing skill."
  ),
  entry(
    "c1-coherent",
    "C1",
    "coherent",
    "adjective",
    "logical, connected, and easy to follow",
    "The article was coherent from the introduction to the conclusion.",
    "Coherent writing feels organized and smooth."
  ),
  entry(
    "c1-diligent",
    "C1",
    "diligent",
    "adjective",
    "careful, steady, and hard-working",
    "Her diligent research gave the project a strong foundation.",
    "Diligent suggests discipline over a long period."
  ),
  entry(
    "c1-elaborate",
    "C1",
    "elaborate",
    "adjective",
    "detailed and carefully developed",
    "They created an elaborate plan for the exhibition opening.",
    "Elaborate can describe design, explanation, or planning."
  ),
  entry(
    "c1-feasible",
    "C1",
    "feasible",
    "adjective",
    "possible and practical to do",
    "The idea is exciting, but we must check whether it is feasible.",
    "Feasible asks, can we really do this?"
  ),
  entry(
    "c1-insightful",
    "C1",
    "insightful",
    "adjective",
    "showing deep and accurate understanding",
    "Her insightful questions improved the whole discussion.",
    "Insightful is a strong compliment for thoughtful ideas."
  ),
  entry(
    "c1-meticulous",
    "C1",
    "meticulous",
    "adjective",
    "extremely careful about small details",
    "The editor was meticulous when checking every sentence.",
    "Meticulous suggests precision and patience."
  ),
  entry(
    "c1-nuanced",
    "C1",
    "nuanced",
    "adjective",
    "showing small but important differences",
    "The film offers a nuanced view of family life.",
    "Nuanced means more than simple or black-and-white."
  ),
  entry(
    "c1-pragmatic",
    "C1",
    "pragmatic",
    "adjective",
    "practical and focused on what works",
    "We took a pragmatic approach to the budget problem.",
    "Pragmatic decisions care about results in the real world."
  ),
  entry(
    "c1-resilient",
    "C1",
    "resilient",
    "adjective",
    "able to recover quickly after difficulty or change",
    "Young plants can be surprisingly resilient after a storm.",
    "Resilient is often used for people, systems, and communities."
  ),
  entry(
    "c1-scrutinize",
    "C1",
    "scrutinize",
    "verb",
    "to examine something very carefully",
    "Investors scrutinize the numbers before making a decision.",
    "Scrutinize is stronger and closer than simply review."
  ),
  entry(
    "c1-subtle",
    "C1",
    "subtle",
    "adjective",
    "not obvious at first, but still important or effective",
    "There was a subtle change in her tone of voice.",
    "Subtle often describes differences you notice carefully."
  ),
  entry(
    "c1-transformative",
    "C1",
    "transformative",
    "adjective",
    "causing a major change in someone or something",
    "Travel can be a transformative experience for students.",
    "Transformative suggests deep change, not a small improvement."
  ),
  entry(
    "c1-versatile",
    "C1",
    "versatile",
    "adjective",
    "useful in many different situations or able to do many things well",
    "This versatile tool is helpful in the kitchen and garden.",
    "Versatile points to range and flexibility."
  ),
  entry(
    "c1-withstand",
    "C1",
    "withstand",
    "verb",
    "to remain strong against pressure, force, or difficulty",
    "The old bridge was built to withstand strong winds.",
    "Withstand is about holding firm under stress."
  ),
];

const PRONUNCIATIONS = {
  bakery: "BAY-kuh-ree",
  borrow: "BOR-oh",
  careful: "KAIR-ful",
  corner: "KOR-ner",
  early: "ER-lee",
  friendly: "FREND-lee",
  healthy: "HEL-thee",
  invite: "in-VYTE",
  kitchen: "KITCH-en",
  laugh: "LAF",
  market: "MAR-kit",
  quiet: "KWY-uht",
  travel: "TRAV-uhl",
  bridge: "BRIJ",
  cloud: "KLOWD",
  advice: "ad-VYSE",
  balance: "BAL-uhns",
  choose: "CHOOZ",
  decision: "dih-SIZH-uhn",
  familiar: "fuh-MIL-yur",
  gesture: "JES-chur",
  honest: "ON-ist",
  journey: "JER-nee",
  local: "LOH-kuhl",
  mention: "MEN-shuhn",
  nervous: "NER-vuhs",
  ordinary: "OR-duh-nair-ee",
  prepare: "prih-PAIR",
  receive: "rih-SEEV",
  environment: "en-VY-run-ment",
  achieve: "uh-CHEEV",
  benefit: "BEN-uh-fit",
  confident: "KON-fi-duhnt",
  device: "dih-VYSE",
  encourage: "en-KUR-ij",
  flexible: "FLEK-suh-buhl",
  improve: "im-PROOV",
  observe: "ub-ZURV",
  patient: "PAY-shuhnt",
  recommend: "rek-uh-MEND",
  respect: "rih-SPEKT",
  solution: "suh-LOO-shuhn",
  typical: "TIP-i-kuhl",
  valuable: "VAL-yoo-uh-buhl",
  wonder: "WUN-der",
  adapt: "uh-DAPT",
  apparent: "uh-PAIR-uhnt",
  capacity: "kuh-PASS-uh-tee",
  complex: "KOM-pleks",
  decline: "dih-KLINE",
  efficient: "ih-FISH-uhnt",
  generate: "JEN-uh-rayt",
  highlight: "HY-lite",
  impact: "IM-pakt",
  maintain: "main-TAYN",
  negotiate: "nih-GOH-shee-ayt",
  precise: "prih-SYSE",
  resolve: "rih-ZOLV",
  significant: "sig-NIF-ih-kuhnt",
  strategy: "STRAT-uh-jee",
  articulate: "ar-TIK-yuh-lit",
  coherent: "koh-HEER-uhnt",
  diligent: "DIL-uh-juhnt",
  elaborate: "ih-LAB-uh-rut",
  feasible: "FEE-zuh-buhl",
  insightful: "IN-syte-ful",
  meticulous: "muh-TIK-yuh-luhs",
  nuanced: "NOO-ahnst",
  pragmatic: "prag-MAT-ik",
  resilient: "rih-ZIL-yuhnt",
  scrutinize: "SKROO-tuh-nyze",
  subtle: "SUT-uhl",
  transformative: "trans-FOR-muh-tiv",
  versatile: "VER-suh-tyle",
  withstand: "with-STAND",
};

const ENRICHED_WORD_BANK = WORD_BANK.map((word) => ({
  ...word,
  pronunciation: PRONUNCIATIONS[word.word] ?? word.word,
}));

window.WORDSPRING_DATA = {
  LEVELS,
  DAILY_LEVEL_ORDER,
  WORD_BANK: ENRICHED_WORD_BANK,
};
