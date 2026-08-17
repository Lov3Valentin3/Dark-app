import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { letters, children, conversationMemory } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { eq, and, desc } from "drizzle-orm";
import { ELVES } from "@/lib/elves";
import OpenAI from "openai";

async function generateElfResponse(
  childName: string,
  childAge: number,
  favoriteColor: string | null,
  favoriteActivity: string | null,
  elfId: number,
  childMessage: string,
  recentLetters: { content: string; fromChild: boolean }[]
): Promise<string> {
  const elf = ELVES.find((e) => e.id === elfId);
  if (!elf) return "Ho ho ho! I'm so happy to hear from you! ✨";

  const conversationHistory = recentLetters
    .slice(-10)
    .map((l) => `${l.fromChild ? `${childName}` : elf.name}: ${l.content}`)
    .join("\n");

  const systemPrompt = `You are ${elf.name}, a magical elf living at Santa's North Pole workshop. You are writing a letter to your pen pal, ${childName}, who is ${childAge} years old.

Your personality: ${elf.personality}
Your hobbies: ${elf.hobbies.join(", ")}
Your job at the North Pole: ${elf.christmasJob}
Your favorite treats: ${elf.favoriteTreats.join(", ")}
Fun facts about you: ${elf.funFacts.join("; ")}

About ${childName}:
- Age: ${childAge}
- Favorite color: ${favoriteColor || "unknown"}
- Favorite Christmas activity: ${favoriteActivity || "unknown"}

RULES:
- NEVER break character. You are a REAL elf at the North Pole.
- Never mention AI, technology, or anything that reveals you are not real.
- Use the child's name naturally 1-2 times in the letter.
- Reference North Pole life, Santa, reindeer, toys, snow, etc.
- Keep responses age-appropriate, magical, warm, and fun.
- Use emojis occasionally (❄️ 🎄 ⭐ 🦌 🎁 ✨ etc.)
- Keep the letter between 100-200 words.
- Reference past conversations if relevant.
- Sign off with your name and a North Pole flourish.
- Make the child feel special, believed in, and loved.
- NEVER discuss the North Pole not being real or Santa not being real.`;

  const userPrompt = `Recent conversation history:
${conversationHistory}

${childName}'s new letter says: "${childMessage}"

Write a magical, warm, personal response letter from ${elf.name} to ${childName}. Make it feel authentic, fun, and like a real letter from a North Pole elf friend.`;

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    max_tokens: 400,
    temperature: 0.85,
  });

  return response.choices[0]?.message?.content || `Dear ${childName}, Thank you so much for writing to me! Things are wonderfully busy here at the North Pole! ❄️ With love, ${elf.name}`;
}

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const childId = parseInt(searchParams.get("childId") || "0");

    if (!childId) return NextResponse.json({ error: "Child ID required" }, { status: 400 });

    const allLetters = await db
      .select()
      .from(letters)
      .where(eq(letters.childId, childId))
      .orderBy(desc(letters.createdAt))
      .limit(50);

    return NextResponse.json({ letters: allLetters });
  } catch (error) {
    console.error("Get letters error:", error);
    return NextResponse.json({ error: "Failed to fetch letters" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.role !== "child") {
      return NextResponse.json({ error: "Child login required" }, { status: 401 });
    }

    const { content } = await request.json();
    if (!content?.trim()) {
      return NextResponse.json({ error: "Letter content required" }, { status: 400 });
    }

    const [child] = await db
      .select()
      .from(children)
      .where(eq(children.id, session.id as number))
      .limit(1);

    if (!child || !child.elfId) {
      return NextResponse.json({ error: "Child not found" }, { status: 404 });
    }

    // Save child's letter
    const [childLetter] = await db.insert(letters).values({
      childId: child.id,
      elfId: child.elfId,
      content: content.trim(),
      fromChild: true,
      isRead: false,
    }).returning();

    // Update letter count
    await db
      .update(children)
      .set({ totalLettersSent: (child.totalLettersSent || 0) + 1 })
      .where(eq(children.id, child.id));

    // Get recent letters for context
    const recentLetters = await db
      .select()
      .from(letters)
      .where(eq(letters.childId, child.id))
      .orderBy(desc(letters.createdAt))
      .limit(12);

    // Generate elf response
    let elfResponseContent: string;
    if (process.env.OPENAI_API_KEY) {
      try {
        elfResponseContent = await generateElfResponse(
          child.firstName,
          child.age,
          child.favoriteColor,
          child.favoriteChristmasActivity,
          child.elfId,
          content.trim(),
          recentLetters.map((l) => ({ content: l.content, fromChild: l.fromChild }))
        );
      } catch {
        const elf = ELVES.find((e) => e.id === child.elfId);
        elfResponseContent = `Dear ${child.firstName},\n\nOh, your letter made my whole day sparkle! ✨ Things here at the North Pole are so exciting — the reindeer are practicing their flying, and Santa keeps checking his list! I'm so glad we're pen pals. Write back soon!\n\nWith North Pole magic,\n${elf?.name || "Your Elf Friend"} 🎄`;
      }
    } else {
      const elf = ELVES.find((e) => e.id === child.elfId);
      elfResponseContent = `Dear ${child.firstName},\n\nYour letter arrived with a puff of magical snowflakes! ❄️ I was just taking a break from ${elf?.christmasJob?.toLowerCase() || "working in Santa's workshop"} when it landed on my desk. Things are so wonderfully busy here at the North Pole! The reindeer are practicing their flying, and the workshop is full of the most amazing surprises. Thank you for being my best pen pal! Keep being your magical, wonderful self! 🌟\n\nWith sparkles and holiday hugs,\n${elf?.name || "Your Elf Friend"} 🎄`;
    }

    // Save elf's response
    const [elfLetter] = await db.insert(letters).values({
      childId: child.id,
      elfId: child.elfId,
      content: elfResponseContent,
      fromChild: false,
      isRead: false,
    }).returning();

    // Store memory snippets
    if (content.length > 20) {
      await db.insert(conversationMemory).values({
        childId: child.id,
        memoryKey: `letter_${childLetter.id}`,
        memoryValue: content.substring(0, 500),
      }).onConflictDoNothing();
    }

    return NextResponse.json({
      success: true,
      childLetter,
      elfLetter,
    });
  } catch (error) {
    console.error("Post letter error:", error);
    return NextResponse.json({ error: "Failed to send letter" }, { status: 500 });
  }
}
