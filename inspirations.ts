export const CHRISTMAS_INSPIRATIONS = [
  "Kindness is the real Christmas magic. ✨",
  "Believe in the impossible — that's where miracles live. 🌟",
  "Every act of kindness helps Santa on his journey. 🎅",
  "The best gift you can give is a warm heart. ❤️",
  "Christmas magic is believing before you can see. 🎄",
  "Be the reason someone smiles today — be an elf! 🧝",
  "The North Pole believes in YOU! 🌟",
  "Joy is contagious — spread it everywhere you go! 🎉",
  "Every child deserves a little Christmas magic. 🎁",
  "Good things come to those who believe. ⭐",
  "You are on Santa's Nice List — keep shining! ✨",
  "The magic of Christmas lives in your heart year-round. 💝",
  "Be kind, be brave, be your magical self. 🦌",
  "Santa's watching, and he sees how wonderful you are! 🎅",
  "Dreams are just wishes with wings — let yours fly! 🌙",
  "Christmas is the season of giving and the art of smiling. 😊",
  "You make the world more magical just by being in it. 🌍",
  "Even the smallest elf can do the biggest things. 🧝",
  "The spirit of Christmas is in every kind word you say. 💬",
  "Reindeer can fly because they believe they can — so can you! 🦌",
  "Every snowflake is unique, just like you. ❄️",
  "The North Pole is powered by the magic of believing. ✨",
  "Santa's workshop never sleeps — and neither does your potential. 🎄",
  "Love is the greatest gift of all. 💝",
  "Christmas stars light the way when the world feels dark. ⭐",
];

export function getDailyInspiration(): string {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000
  );
  return CHRISTMAS_INSPIRATIONS[dayOfYear % CHRISTMAS_INSPIRATIONS.length];
}
