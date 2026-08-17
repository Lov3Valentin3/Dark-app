export interface Elf {
  id: number;
  name: string;
  gender: "boy" | "girl";
  emoji: string;
  biography: string;
  personality: string;
  hobbies: string[];
  christmasJob: string;
  favoriteTreats: string[];
  funFacts: string[];
  accentColor: string;
  bgGradient: string;
  hatColor: string;
}

export const ELVES: Elf[] = [
  // BOY ELVES
  {
    id: 1,
    name: "Jingle",
    gender: "boy",
    emoji: "🧝",
    biography: "Jingle is the fastest sled-rider in all of the North Pole! He loves zooming down Candy Cane Hill and making everyone laugh with his silly jokes.",
    personality: "Funny, energetic, adventurous, always laughing",
    hobbies: ["Sledding", "Telling jokes", "Racing reindeer", "Building snowmen"],
    christmasJob: "Chief Toy Tester & Quality Inspector",
    favoriteTreats: ["Peppermint candy canes", "Hot cocoa with extra marshmallows"],
    funFacts: [
      "Jingle once raced Rudolph and almost won!",
      "He can tell 47 different jokes in under a minute",
      "His sled is painted bright red and covered in bells"
    ],
    accentColor: "#FF4444",
    bgGradient: "from-red-900 to-red-700",
    hatColor: "red",
  },
  {
    id: 2,
    name: "Tinker",
    gender: "boy",
    emoji: "🧝",
    biography: "Tinker is Santa's most creative inventor! He spends his days in the workshop building the most amazing toys you've ever seen. He once built a toy rocket that actually flew!",
    personality: "Creative, inventive, curious, always tinkering",
    hobbies: ["Inventing gadgets", "Building toys", "Reading blueprints", "Star gazing"],
    christmasJob: "Master Toy Builder & Chief Inventor",
    favoriteTreats: ["Gingerbread cookies", "Apple cider with cinnamon"],
    funFacts: [
      "Tinker has built over 10,000 toys this year alone!",
      "He has a workshop that's three floors underground",
      "His toolbelt has 52 different magical tools"
    ],
    accentColor: "#4488FF",
    bgGradient: "from-blue-900 to-blue-700",
    hatColor: "blue",
  },
  {
    id: 3,
    name: "Sparkle",
    gender: "boy",
    emoji: "🧝",
    biography: "Sparkle gets his name from the magical sparkles that appear whenever he wraps a present. He's the best gift wrapper at the North Pole and can wrap a present in under 10 seconds!",
    personality: "Cheerful, precise, artistic, warm-hearted",
    hobbies: ["Gift wrapping", "Drawing ribbons", "Origami", "Collecting bows"],
    christmasJob: "Grand Gift Wrapper & Ribbon Master",
    favoriteTreats: ["Sugarplums", "Vanilla shortbread cookies"],
    funFacts: [
      "Sparkle uses over 1,000 miles of ribbon each Christmas!",
      "He once wrapped a present the size of a house",
      "Every bow he ties magically shimmers"
    ],
    accentColor: "#9B59B6",
    bgGradient: "from-purple-900 to-purple-700",
    hatColor: "purple",
  },
  {
    id: 4,
    name: "Frosty",
    gender: "boy",
    emoji: "🧝",
    biography: "Frosty loves everything about snow! He's Santa's official snow-day planner and makes sure the North Pole always looks like a winter wonderland. His snowflakes are truly one of a kind.",
    personality: "Cool, calm, playful, loves nature",
    hobbies: ["Making snowflakes", "Ice sculpting", "Skiing", "Building igloos"],
    christmasJob: "Official North Pole Snow Manager",
    favoriteTreats: ["Frozen hot cocoa pops", "Ice cream snowflake cookies"],
    funFacts: [
      "No two snowflakes Frosty makes are ever alike!",
      "He can sculpt an entire reindeer from ice in 5 minutes",
      "He's never felt cold a day in his life"
    ],
    accentColor: "#00BCD4",
    bgGradient: "from-cyan-900 to-cyan-700",
    hatColor: "cyan",
  },
  {
    id: 5,
    name: "Pudding",
    gender: "boy",
    emoji: "🧝",
    biography: "Pudding is the North Pole's best baker! He works alongside Mrs. Claus making all of Santa's favorite Christmas treats. The smell of his kitchen can be sniffed from miles away!",
    personality: "Warm, generous, silly, loves sharing",
    hobbies: ["Baking pies", "Cooking candy", "Creating new recipes", "Feeding everyone"],
    christmasJob: "Head Baker at Mrs. Claus's Kitchen",
    favoriteTreats: ["Christmas pudding", "Warm cinnamon rolls", "Chocolate yule log"],
    funFacts: [
      "Pudding bakes over 5,000 cookies on Christmas Eve alone!",
      "He invented the famous North Pole Snowball Donut",
      "Santa always sneaks into his kitchen for extra cookies"
    ],
    accentColor: "#FF9800",
    bgGradient: "from-orange-900 to-orange-700",
    hatColor: "orange",
  },
  {
    id: 6,
    name: "Bramble",
    gender: "boy",
    emoji: "🧝",
    biography: "Bramble is Santa's expert reindeer trainer! He knows every reindeer by name and they all love him. He's the one who whispers encouragement to Rudolph before every Christmas Eve flight.",
    personality: "Gentle, patient, caring, loves animals",
    hobbies: ["Training reindeer", "Horseback riding", "Feeding carrots", "Telling bedtime stories to reindeer"],
    christmasJob: "Chief Reindeer Trainer & Stable Master",
    favoriteTreats: ["Carrot cake", "Oat cookies"],
    funFacts: [
      "Bramble speaks fluent Reindeer!",
      "He's best friends with Rudolph",
      "He knows a secret reindeer flying trick no one else knows"
    ],
    accentColor: "#4CAF50",
    bgGradient: "from-green-900 to-green-700",
    hatColor: "green",
  },
  {
    id: 7,
    name: "Noel",
    gender: "boy",
    emoji: "🧝",
    biography: "Noel is the North Pole's most famous singer! He leads all the elves in Christmas carol practice and his voice can make even Scrooge smile. Santa loves his jolly melodies!",
    personality: "Musical, joyful, dramatic, loves performing",
    hobbies: ["Singing carols", "Playing bells", "Composing songs", "Dancing"],
    christmasJob: "North Pole Choir Director & Music Maestro",
    favoriteTreats: ["Throat lozenges made of honey", "Peppermint tea cakes"],
    funFacts: [
      "Noel knows every Christmas carol ever written!",
      "He once sang for 24 hours straight to keep elves motivated",
      "His voice can make snowflakes dance"
    ],
    accentColor: "#FFD700",
    bgGradient: "from-yellow-900 to-yellow-700",
    hatColor: "yellow",
  },
  {
    id: 8,
    name: "Grumbles",
    gender: "boy",
    emoji: "🧝",
    biography: "Don't let the name fool you — Grumbles is actually the funniest elf at the North Pole! He pretends to be grumpy but is always the first to laugh. He's famous for his epic pranks!",
    personality: "Secretly sweet, hilarious, loves pranks, loyal",
    hobbies: ["Playing pranks", "Grumbling (playfully)", "Magic tricks", "Playing cards"],
    christmasJob: "Official Elf Entertainer & Morale Booster",
    favoriteTreats: ["Sour candy canes", "Pickle-flavored Christmas cookies (his own invention!)"],
    funFacts: [
      "Grumbles once hid all of Santa's boots as a prank!",
      "He's never actually grumpy — it's all an act",
      "He's won the North Pole Talent Show 5 years in a row"
    ],
    accentColor: "#795548",
    bgGradient: "from-amber-900 to-amber-700",
    hatColor: "brown",
  },
  {
    id: 9,
    name: "Zippy",
    gender: "boy",
    emoji: "🧝",
    biography: "Zippy is the fastest elf alive! He delivers mail between all the workshops at lightning speed. Nobody can catch him in a race — not even the reindeer (well, almost).",
    personality: "Super energetic, always in a rush, enthusiastic, competitive",
    hobbies: ["Running", "Speed wrapping", "Zip-lining", "Obstacle courses"],
    christmasJob: "North Pole Express Delivery Runner",
    favoriteTreats: ["Energy candy canes", "Spearmint cookies"],
    funFacts: [
      "Zippy delivered 3,000 messages on Christmas Eve last year!",
      "He once ran around the North Pole 10 times before breakfast",
      "He has a pair of magical boots that never wear out"
    ],
    accentColor: "#FF5722",
    bgGradient: "from-red-900 to-orange-800",
    hatColor: "orange-red",
  },
  {
    id: 10,
    name: "Starlight",
    gender: "boy",
    emoji: "🧝",
    biography: "Starlight is in charge of lighting up the North Pole! He hangs millions of Christmas lights and makes sure every star above the workshop shines as bright as possible on Christmas Eve.",
    personality: "Dreamy, creative, optimistic, believes in magic",
    hobbies: ["Hanging lights", "Star watching", "Drawing constellations", "Collecting snowglobes"],
    christmasJob: "Chief Christmas Lights Decorator & Star Keeper",
    favoriteTreats: ["Starlight mints", "Glowing sugar cookies with edible glitter"],
    funFacts: [
      "Starlight hangs over 1 million lights each Christmas!",
      "He discovered a new constellation shaped like a Christmas tree",
      "His favorite light is always the star on top of the tallest tree"
    ],
    accentColor: "#E91E63",
    bgGradient: "from-pink-900 to-pink-700",
    hatColor: "pink",
  },

  // GIRL ELVES
  {
    id: 11,
    name: "Holly",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Holly is the sweetest elf at the North Pole! She loves baking cookies and taking care of the reindeer. She makes sure every child on the Nice List gets something extra special.",
    personality: "Sweet, caring, nurturing, cheerful",
    hobbies: ["Baking cookies", "Feeding reindeer", "Knitting scarves", "Writing poems"],
    christmasJob: "Reindeer Care Specialist & Cookie Chef",
    favoriteTreats: ["Holly berry tarts", "Warm sugar cookies with pink frosting"],
    funFacts: [
      "Holly can bake 200 cookies in one hour!",
      "All 9 reindeer come to her first for treats",
      "She knits a special scarf for Santa every Christmas"
    ],
    accentColor: "#E91E63",
    bgGradient: "from-pink-900 to-rose-700",
    hatColor: "pink",
  },
  {
    id: 12,
    name: "Bella",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Bella is Santa's chief letter reader! She reads every single wish list that arrives at the North Pole and makes sure Santa knows about each child's dream gift.",
    personality: "Wise, organized, kind, loves stories",
    hobbies: ["Reading letters", "Writing stories", "Organizing the mail room", "Calligraphy"],
    christmasJob: "Chief Letter Organizer & Wish List Manager",
    favoriteTreats: ["Blueberry scones", "Chamomile honey cookies"],
    funFacts: [
      "Bella has read over 1 billion letters in her lifetime!",
      "She can read upside down, sideways, and backwards",
      "She writes beautiful responses to every child who writes to Santa"
    ],
    accentColor: "#3F51B5",
    bgGradient: "from-indigo-900 to-indigo-700",
    hatColor: "indigo",
  },
  {
    id: 13,
    name: "Cinnamon",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Cinnamon fills the whole North Pole with the most wonderful smells! She's in charge of all the aromatic Christmas decorations — cinnamon sticks, pine wreaths, and scented candles.",
    personality: "Warm, cozy, artistic, loves beauty",
    hobbies: ["Making wreaths", "Decorating", "Candle making", "Flower arranging"],
    christmasJob: "North Pole Scent & Decoration Designer",
    favoriteTreats: ["Cinnamon rolls", "Spiced apple pie", "Nutmeg snowflakes"],
    funFacts: [
      "Cinnamon made the first-ever Christmas wreath at the North Pole!",
      "Santa says her workshop smells like Christmas itself",
      "She decorates every single room in Santa's mansion"
    ],
    accentColor: "#FF7043",
    bgGradient: "from-orange-900 to-red-800",
    hatColor: "cinnamon",
  },
  {
    id: 14,
    name: "Twinkle",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Twinkle is the most magical elf at the North Pole! She sprinkles Christmas magic dust to make Santa's sleigh fly faster and the presents appear more sparkly under the tree.",
    personality: "Magical, mysterious, playful, enchanting",
    hobbies: ["Making magic dust", "Casting Christmas spells", "Glitter art", "Potion brewing"],
    christmasJob: "Chief Magic Dust Maker & Enchantment Specialist",
    favoriteTreats: ["Magical fairy cakes", "Stardust lollipops"],
    funFacts: [
      "Twinkle's magic dust smells like fresh pine and peppermint",
      "She once accidentally made it snow inside the workshop!",
      "Her wand is made from a Christmas star that fell long ago"
    ],
    accentColor: "#9C27B0",
    bgGradient: "from-purple-900 to-violet-700",
    hatColor: "violet",
  },
  {
    id: 15,
    name: "Snowdrop",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Snowdrop is the North Pole's best artist! She paints the most beautiful winter scenes on Santa's sleigh, the workshops, and even the reindeer's accessories.",
    personality: "Creative, gentle, observant, loves beauty",
    hobbies: ["Painting", "Sculpting snow", "Watercolor", "Making Christmas cards"],
    christmasJob: "North Pole Head Artist & Sleigh Decorator",
    favoriteTreats: ["Painted sugar cookies", "Lavender shortbread"],
    funFacts: [
      "Snowdrop painted the famous mural in Santa's dining room!",
      "She uses snowflake-shaped brushes",
      "Every year she designs a new look for Santa's sleigh"
    ],
    accentColor: "#00BCD4",
    bgGradient: "from-sky-900 to-cyan-700",
    hatColor: "sky blue",
  },
  {
    id: 16,
    name: "Ginger",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Ginger is famous across the North Pole for her incredible gingerbread houses! She builds entire gingerbread villages that look so real, the other elves sometimes try to move in!",
    personality: "Ambitious, funny, enthusiastic, loves building",
    hobbies: ["Baking gingerbread", "Architecture", "Candy collecting", "Interior design"],
    christmasJob: "Master Gingerbread Architect",
    favoriteTreats: ["Gingerbread everything!", "Molasses cookies", "Spiced hot cocoa"],
    funFacts: [
      "Ginger's largest gingerbread house had 12 rooms and a staircase!",
      "She uses royal icing as glue that can hold a reindeer",
      "Santa commissioned her to build a gingerbread version of his sleigh"
    ],
    accentColor: "#FF8F00",
    bgGradient: "from-amber-900 to-yellow-700",
    hatColor: "amber",
  },
  {
    id: 17,
    name: "Melody",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Melody composes all of the North Pole's music! She writes new Christmas songs and plays the magical bells that signal the start of Christmas morning around the world.",
    personality: "Musical, passionate, romantic, creative",
    hobbies: ["Composing music", "Playing bells", "Dancing", "Teaching others to sing"],
    christmasJob: "North Pole Royal Composer & Bell Ringer",
    favoriteTreats: ["Honey lemon drops", "Cranberry muffins"],
    funFacts: [
      "Melody has written over 500 original Christmas songs!",
      "She plays 12 different instruments",
      "Her most famous song is sung by elves every Christmas Eve"
    ],
    accentColor: "#E91E63",
    bgGradient: "from-rose-900 to-pink-700",
    hatColor: "rose",
  },
  {
    id: 18,
    name: "Ivy",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Ivy takes care of all the magical Christmas plants at the North Pole! From glowing evergreens to enchanted mistletoe, she makes sure every plant stays perfectly green all winter long.",
    personality: "Nurturing, wise, peaceful, loves nature",
    hobbies: ["Gardening", "Growing magical plants", "Nature walks", "Studying botany"],
    christmasJob: "North Pole Royal Botanist & Garden Keeper",
    favoriteTreats: ["Mint leaf tea", "Christmas berry pies", "Rosemary shortbread"],
    funFacts: [
      "Ivy grows the most magical Christmas trees in the world!",
      "She has a garden that stays warm even in -50 degree weather",
      "Her mistletoe is said to bring extra Christmas luck"
    ],
    accentColor: "#2E7D32",
    bgGradient: "from-green-950 to-emerald-800",
    hatColor: "emerald",
  },
  {
    id: 19,
    name: "Pixie",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Pixie is Santa's personal assistant and the most organized elf at the North Pole! She keeps Santa's schedule perfectly timed and makes sure Christmas Eve goes off without a hitch.",
    personality: "Efficient, witty, confident, loves being in charge",
    hobbies: ["Planning", "Making lists", "Problem solving", "Speed reading"],
    christmasJob: "Santa's Personal Assistant & Chief of Operations",
    favoriteTreats: ["Perfectly symmetrical snowflake cookies", "Peppermint bark"],
    funFacts: [
      "Pixie has never missed a single deadline in 200 years!",
      "She has a checklist for absolutely everything",
      "Santa couldn't run Christmas without her"
    ],
    accentColor: "#F06292",
    bgGradient: "from-pink-900 to-fuchsia-700",
    hatColor: "fuchsia",
  },
  {
    id: 20,
    name: "Aurora",
    gender: "girl",
    emoji: "🧝‍♀️",
    biography: "Aurora controls the beautiful Northern Lights that dance above the North Pole! She paints the sky every night with magical colors to guide Santa on Christmas Eve.",
    personality: "Dreamy, wise, ethereal, deeply kind",
    hobbies: ["Painting the sky", "Stargazing", "Poetry writing", "Midnight walks"],
    christmasJob: "Keeper of the Northern Lights & Sky Painter",
    favoriteTreats: ["Crystallized violet candies", "Rainbow sherbet snowballs"],
    funFacts: [
      "Aurora can paint 7 colors in the sky at once!",
      "Santa uses her Northern Lights as his GPS on Christmas Eve",
      "She names every star above the North Pole"
    ],
    accentColor: "#7C4DFF",
    bgGradient: "from-violet-950 to-purple-700",
    hatColor: "violet",
  },
];
