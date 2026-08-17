"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import SnowAnimation from "@/components/SnowAnimation";
import TwinkleLights from "@/components/TwinkleLights";
import CountdownTimer from "@/components/CountdownTimer";
import type { Elf } from "@/lib/elves";

interface Letter {
  id: number;
  content: string;
  fromChild: boolean;
  createdAt: string;
}

interface Child {
  id: number;
  firstName: string;
  age: number;
  favoriteColor: string;
  favoriteChristmasActivity: string;
  elfId: number;
  totalLettersSent: number;
  achievements: string[];
}

interface Props {
  child: Child;
  elf: Elf;
  initialLetters: Letter[];
  inspiration: string;
}

const GAMES = [
  { id: 1, name: "Spot the Difference", icon: "🔍", desc: "Find what changed in the North Pole!", color: "from-blue-900 to-blue-700" },
  { id: 2, name: "Christmas Word Search", icon: "📝", desc: "Find hidden Christmas words!", color: "from-green-900 to-green-700" },
  { id: 3, name: "Elf Maze", icon: "🌀", desc: "Help the elf find the workshop!", color: "from-purple-900 to-purple-700" },
  { id: 4, name: "Match the Presents", icon: "🎁", desc: "Memory matching game!", color: "from-red-900 to-red-700" },
  { id: 5, name: "Santa Memory", icon: "🎅", desc: "Remember Santa's list!", color: "from-orange-900 to-orange-700" },
  { id: 6, name: "Elf Trivia", icon: "❓", desc: "How well do you know elves?", color: "from-pink-900 to-pink-700" },
  { id: 7, name: "Snowball Puzzle", icon: "⛄", desc: "Slide the snowballs into place!", color: "from-cyan-900 to-cyan-700" },
  { id: 8, name: "Christmas Coloring", icon: "🎨", desc: "Color magical Christmas scenes!", color: "from-yellow-900 to-yellow-700" },
  { id: 9, name: "Find the Elf", icon: "🕵️", desc: "Where's Waldo style elf hunt!", color: "from-indigo-900 to-indigo-700" },
  { id: 10, name: "Hidden Objects", icon: "🧊", desc: "Find hidden Christmas objects!", color: "from-teal-900 to-teal-700" },
];

const VIDEOS = [
  { id: 1, title: "Elves at Work in the Workshop", emoji: "🔨", desc: "Watch elves building amazing toys!", thumbnail: "🏭" },
  { id: 2, title: "Reindeer Flying Practice", emoji: "🦌", desc: "Rudolph and friends get ready for Christmas!", thumbnail: "✈️" },
  { id: 3, title: "The Northern Lights Show", emoji: "🌌", desc: "Aurora paints the magical night sky!", thumbnail: "🌠" },
  { id: 4, title: "Cookie Baking with Mrs. Claus", emoji: "🍪", desc: "Learn to bake Santa's favorites!", thumbnail: "👩‍🍳" },
  { id: 5, title: "Snowy Day at the North Pole", emoji: "❄️", desc: "A peaceful snowy morning in the North Pole!", thumbnail: "🌨️" },
  { id: 6, title: "Santa's Office Tour", emoji: "📬", desc: "See where Santa reads every letter!", thumbnail: "🏢" },
];

const CERTIFICATES = [
  { type: "north_pole_friend", title: "Official Friend of the North Pole", icon: "🏔️", color: "from-blue-700 to-blue-900", requirement: 1 },
  { type: "nice_list", title: "Santa's Nice List Certificate", icon: "📜", color: "from-red-700 to-red-900", requirement: 3 },
  { type: "elf_best_friend", title: "Elf Best Friend Award", icon: "🧝", color: "from-green-700 to-green-900", requirement: 5 },
  { type: "christmas_kindness", title: "Christmas Kindness Certificate", icon: "💝", color: "from-purple-700 to-purple-900", requirement: 10, premium: true },
  { type: "santas_helper", title: "Santa's Helper Certificate", icon: "🎅", color: "from-yellow-700 to-yellow-900", requirement: 15, premium: true },
];

type TabType = "home" | "write" | "inbox" | "games" | "videos" | "certificates";

export default function KidDashboardClient({ child, elf, initialLetters, inspiration }: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [letters, setLetters] = useState<Letter[]>(initialLetters);
  const [letterText, setLetterText] = useState("");
  const [sending, setSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [selectedGame, setSelectedGame] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [totalSent, setTotalSent] = useState(child.totalLettersSent);
  const letterRef = useRef<HTMLTextAreaElement>(null);

  async function sendLetter() {
    if (!letterText.trim() || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/letters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: letterText }),
      });
      const data = await res.json();
      if (data.success) {
        setLetters((prev) => [data.elfLetter, data.childLetter, ...prev]);
        setLetterText("");
        setSendSuccess(true);
        setTotalSent((n) => n + 1);
        setTimeout(() => setSendSuccess(false), 3000);
        setActiveTab("inbox");
      }
    } catch {
      // handle error silently
    } finally {
      setSending(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  const unlockedCerts = CERTIFICATES.filter((c) => totalSent >= c.requirement && !c.premium);

  const tabs: { id: TabType; icon: string; label: string }[] = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "write", icon: "✉️", label: "Write" },
    { id: "inbox", icon: "📬", label: "Inbox" },
    { id: "games", icon: "🎮", label: "Games" },
    { id: "videos", icon: "🎬", label: "Videos" },
    { id: "certificates", icon: "🏆", label: "Awards" },
  ];

  return (
    <div className="min-h-screen relative pb-24">
      <SnowAnimation />
      <div className="fixed top-0 left-0 right-0 z-50"><TwinkleLights /></div>

      {/* TOP NAV */}
      <nav className="dashboard-nav sticky top-0 z-40 px-4 py-3 flex items-center justify-between mt-5">
        <div className="flex items-center gap-3">
          <div className="text-2xl">{elf.emoji}</div>
          <div>
            <div className="font-bold text-yellow-300 text-sm">{child.firstName}&apos;s Dashboard</div>
            <div className="text-xs text-gray-300">Pen Pal: {elf.name} ✨</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs text-gray-300">
            <span>📬</span>
            <span>{totalSent} letters sent</span>
          </div>
          <button
            onClick={logout}
            className="text-xs text-gray-400 hover:text-red-400 transition-colors bg-black/20 px-3 py-1 rounded-full"
          >
            Log Out
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* HOME TAB */}
        {activeTab === "home" && (
          <div className="space-y-6">
            {/* Welcome Banner */}
            <div
              className="christmas-card p-6 text-center relative overflow-hidden"
              style={{ border: "2px solid rgba(255,215,0,0.3)" }}
            >
              <div className="absolute top-2 right-2 text-3xl float-animation">{elf.emoji}</div>
              <div className="text-4xl mb-2">🌟</div>
              <h1 className="text-2xl sm:text-3xl font-bold north-pole-title mb-1">
                Welcome, {child.firstName}!
              </h1>
              <p className="text-yellow-300 text-sm">
                {elf.name} has been waiting to hear from you! ✨
              </p>

              {/* Latest elf letter preview */}
              {letters.find((l) => !l.fromChild) && (
                <div className="mt-4 letter-paper rounded-xl p-4 text-left relative">
                  <div className="text-xs font-bold text-red-700 mb-2">
                    📬 Latest Letter from {elf.name}:
                  </div>
                  <p className="text-sm text-amber-800 line-clamp-3 relative z-10">
                    {letters.find((l) => !l.fromChild)?.content}
                  </p>
                  <button
                    className="text-xs text-red-600 font-bold mt-2 hover:text-red-800"
                    onClick={() => setActiveTab("inbox")}
                  >
                    Read full letter →
                  </button>
                </div>
              )}
            </div>

            {/* Daily Inspiration */}
            <div className="christmas-card p-5 text-center">
              <div className="text-2xl mb-2">⭐</div>
              <p className="text-yellow-200 font-medium italic text-sm sm:text-base">{inspiration}</p>
              <p className="text-xs text-gray-500 mt-1">— Today&apos;s North Pole Message</p>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { icon: "✉️", label: `Write to ${elf.name}`, tab: "write" as TabType, color: "from-red-900 to-red-700" },
                { icon: "📬", label: "Read Letters", tab: "inbox" as TabType, color: "from-green-900 to-green-700" },
                { icon: "🎮", label: "Play Games", tab: "games" as TabType, color: "from-blue-900 to-blue-700" },
                { icon: "🎬", label: "Watch Videos", tab: "videos" as TabType, color: "from-purple-900 to-purple-700" },
                { icon: "🏆", label: "My Certificates", tab: "certificates" as TabType, color: "from-yellow-900 to-yellow-700" },
                { icon: "⏳", label: "Christmas Countdown", tab: "home" as TabType, color: "from-pink-900 to-pink-700" },
              ].map((action) => (
                <button
                  key={action.label}
                  onClick={() => setActiveTab(action.tab)}
                  className={`bg-gradient-to-br ${action.color} rounded-xl p-4 text-center hover:scale-105 transition-transform duration-200 border border-white/10`}
                >
                  <div className="text-3xl mb-2">{action.icon}</div>
                  <div className="text-xs text-white font-medium">{action.label}</div>
                </button>
              ))}
            </div>

            {/* Countdown */}
            <div className="christmas-card p-6">
              <CountdownTimer />
            </div>

            {/* Your Elf */}
            <div className={`bg-gradient-to-br ${elf.bgGradient} rounded-2xl p-6`}>
              <div className="flex items-start gap-4">
                <div className="text-6xl flex-shrink-0">{elf.emoji}</div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Your Elf: {elf.name}!</h3>
                  <p className="text-white/80 text-sm mb-2">{elf.christmasJob}</p>
                  <p className="text-white/70 text-xs leading-relaxed">{elf.biography}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {elf.hobbies.slice(0, 3).map((h) => (
                      <span key={h} className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* WRITE TAB */}
        {activeTab === "write" && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl mb-2">{elf.emoji}</div>
              <h2 className="text-2xl font-bold north-pole-title">Write to {elf.name}!</h2>
              <p className="text-gray-400 text-sm mt-1">
                Your letter will fly all the way to the North Pole! ✈️❄️
              </p>
            </div>

            {sendSuccess && (
              <div className="bg-green-900/50 border border-green-500 rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">✈️</div>
                <p className="text-green-300 font-bold">
                  Your letter is flying to the North Pole!
                </p>
                <p className="text-green-400 text-sm">{elf.name} is writing back... check your inbox!</p>
              </div>
            )}

            <div className="christmas-card p-6">
              <div className="letter-paper rounded-xl p-4 mb-4 relative" style={{ minHeight: "300px" }}>
                <div className="text-xs text-red-700 font-bold mb-2 relative z-10">
                  Dear {elf.name},
                </div>
                <textarea
                  ref={letterRef}
                  className="w-full bg-transparent text-amber-800 resize-none outline-none text-sm leading-8 relative z-10"
                  style={{ minHeight: "240px", fontFamily: "Georgia, serif" }}
                  placeholder={`Write your magical letter to ${elf.name} here...

Tell ${elf.name} about your day, your Christmas wishes, your favorite things, or ask about life at the North Pole! 

${elf.name} loves hearing everything from you! 💝`}
                  value={letterText}
                  onChange={(e) => setLetterText(e.target.value)}
                  maxLength={1000}
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-xs">{letterText.length}/1000 characters</span>
                <button
                  onClick={sendLetter}
                  disabled={!letterText.trim() || sending}
                  className="btn-christmas px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending ? "Sending to North Pole... ✈️" : "Send My Letter! 📨"}
                </button>
              </div>
            </div>

            {/* Elf Profile */}
            <div className={`bg-gradient-to-br ${elf.bgGradient} rounded-xl p-4`}>
              <div className="flex items-center gap-3">
                <div className="text-4xl">{elf.emoji}</div>
                <div>
                  <div className="text-white font-bold">{elf.name}</div>
                  <div className="text-white/70 text-xs">{elf.christmasJob}</div>
                  <div className="text-white/60 text-xs mt-1">
                    🍬 Loves: {elf.favoriteTreats[0]}
                  </div>
                </div>
              </div>
              <div className="mt-3 bg-white/10 rounded-lg p-3">
                <div className="text-white/80 text-xs font-medium mb-1">Fun Fact:</div>
                <div className="text-white/70 text-xs">{elf.funFacts[0]}</div>
              </div>
            </div>
          </div>
        )}

        {/* INBOX TAB */}
        {activeTab === "inbox" && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl mb-2">📬</div>
              <h2 className="text-2xl font-bold north-pole-title">Your Magic Mailbox</h2>
              <p className="text-gray-400 text-sm">Letters between you and {elf.name}</p>
            </div>

            {letters.length === 0 ? (
              <div className="christmas-card p-8 text-center">
                <div className="text-5xl mb-4">✉️</div>
                <p className="text-gray-300 text-lg mb-2">No letters yet!</p>
                <p className="text-gray-500 text-sm mb-4">
                  Write your first letter to {elf.name} and the magic begins!
                </p>
                <button
                  className="btn-christmas px-6 py-3"
                  onClick={() => setActiveTab("write")}
                >
                  ✏️ Write My First Letter!
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {letters.map((letter) => (
                  <div
                    key={letter.id}
                    className={`rounded-xl overflow-hidden ${
                      letter.fromChild ? "ml-4 sm:ml-8" : "mr-4 sm:mr-8"
                    }`}
                  >
                    <div
                      className={`p-1 rounded-xl ${
                        letter.fromChild
                          ? "bg-gradient-to-br from-blue-900 to-blue-800"
                          : "bg-gradient-to-br from-red-900 to-red-800"
                      }`}
                    >
                      <div className="letter-paper rounded-lg p-4 relative">
                        <div className="flex items-center justify-between mb-2 relative z-10">
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{letter.fromChild ? "👦👧" : elf.emoji}</span>
                            <span className="text-xs font-bold text-red-700">
                              {letter.fromChild ? child.firstName : elf.name}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(letter.createdAt).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="text-sm text-amber-800 leading-relaxed whitespace-pre-line relative z-10">
                          {letter.content}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="text-center">
              <button
                className="btn-christmas px-6 py-3"
                onClick={() => setActiveTab("write")}
              >
                ✉️ Write Another Letter
              </button>
            </div>
          </div>
        )}

        {/* GAMES TAB */}
        {activeTab === "games" && (
          <div className="space-y-4">
            {selectedGame ? (
              <div>
                <button
                  className="btn-green px-4 py-2 mb-4 text-sm"
                  onClick={() => setSelectedGame(null)}
                >
                  ← Back to Games
                </button>
                <div className="christmas-card p-6 text-center">
                  <div className="text-6xl mb-4">
                    {GAMES.find((g) => g.id === selectedGame)?.icon}
                  </div>
                  <h2 className="text-2xl font-bold north-pole-title mb-2">
                    {GAMES.find((g) => g.id === selectedGame)?.name}
                  </h2>
                  <p className="text-gray-400 mb-6">
                    {GAMES.find((g) => g.id === selectedGame)?.desc}
                  </p>
                  <div className="bg-green-900/30 border border-green-500/30 rounded-xl p-8 mb-4">
                    <div className="text-4xl mb-3">🎮</div>
                    <p className="text-green-300 font-bold">Game Loading...</p>
                    <p className="text-gray-400 text-sm mt-2">
                      Full game experience coming soon! Check back for magical Christmas game updates! 🎄
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <div className="text-yellow-400 font-bold text-xl">🥇</div>
                      <div className="text-xs text-gray-400">High Score</div>
                      <div className="text-white font-bold">---</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <div className="text-yellow-400 font-bold text-xl">🎯</div>
                      <div className="text-xs text-gray-400">Attempts</div>
                      <div className="text-white font-bold">0</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3">
                      <div className="text-yellow-400 font-bold text-xl">⭐</div>
                      <div className="text-xs text-gray-400">Stars</div>
                      <div className="text-white font-bold">0/3</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <div className="text-4xl mb-2">🎮</div>
                  <h2 className="text-2xl font-bold north-pole-title">Christmas Games!</h2>
                  <p className="text-gray-400 text-sm">Play magical games and earn badges!</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {GAMES.map((game) => (
                    <div
                      key={game.id}
                      className={`game-card bg-gradient-to-br ${game.color} p-4 text-center cursor-pointer`}
                      onClick={() => setSelectedGame(game.id)}
                    >
                      <div className="text-4xl mb-2">{game.icon}</div>
                      <div className="text-white font-bold text-sm mb-1">{game.name}</div>
                      <div className="text-white/60 text-xs">{game.desc}</div>
                      <div className="mt-2 text-yellow-400 text-xs">⭐ Earn Badges!</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* VIDEOS TAB */}
        {activeTab === "videos" && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl mb-2">🎬</div>
              <h2 className="text-2xl font-bold north-pole-title">North Pole Videos!</h2>
              <p className="text-gray-400 text-sm">Watch magical videos from the North Pole!</p>
            </div>

            {activeVideo ? (
              <div>
                <button
                  className="btn-green px-4 py-2 mb-4 text-sm"
                  onClick={() => setActiveVideo(null)}
                >
                  ← Back to Videos
                </button>
                <div className="christmas-card p-6 text-center">
                  <div className="text-6xl mb-3">{VIDEOS.find((v) => v.id === activeVideo)?.thumbnail}</div>
                  <h2 className="text-xl font-bold text-yellow-300 mb-2">
                    {VIDEOS.find((v) => v.id === activeVideo)?.title}
                  </h2>
                  <p className="text-gray-400 text-sm mb-4">
                    {VIDEOS.find((v) => v.id === activeVideo)?.desc}
                  </p>
                  <div
                    className="bg-black rounded-xl flex items-center justify-center"
                    style={{ aspectRatio: "16/9" }}
                  >
                    <div className="text-center">
                      <div className="text-5xl mb-3">🎬</div>
                      <p className="text-gray-400 text-sm">
                        Magical video coming soon! 🌟
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        AI-personalized videos with your name are on the way!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {VIDEOS.map((video) => (
                  <div
                    key={video.id}
                    className="christmas-card p-4 cursor-pointer hover:scale-102 transition-transform"
                    onClick={() => setActiveVideo(video.id)}
                    style={{ border: "1px solid rgba(255,215,0,0.15)" }}
                  >
                    <div
                      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg flex items-center justify-center mb-3"
                      style={{ aspectRatio: "16/9" }}
                    >
                      <div className="text-center">
                        <div className="text-5xl">{video.thumbnail}</div>
                        <div className="text-white/50 text-xs mt-2">▶ Watch Now</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-xl">{video.emoji}</span>
                      <div>
                        <div className="text-white font-medium text-sm">{video.title}</div>
                        <div className="text-gray-400 text-xs mt-1">{video.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="christmas-card p-5 text-center">
              <div className="text-3xl mb-2">🌟</div>
              <p className="text-yellow-300 font-medium text-sm">Coming Soon: Personalized Videos!</p>
              <p className="text-gray-400 text-xs mt-1">
                {elf.name} will send you a special video just for you, {child.firstName}!
              </p>
            </div>
          </div>
        )}

        {/* CERTIFICATES TAB */}
        {activeTab === "certificates" && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="text-4xl mb-2">🏆</div>
              <h2 className="text-2xl font-bold north-pole-title">Your Awards!</h2>
              <p className="text-gray-400 text-sm">
                Earn certificates by writing letters to {elf.name}!
              </p>
              <div className="mt-2 text-yellow-400 text-sm font-medium">
                {totalSent} letters sent — keep writing!
              </div>
            </div>

            <div className="space-y-4">
              {CERTIFICATES.map((cert) => {
                const unlocked = totalSent >= cert.requirement && !cert.premium;
                const locked = totalSent < cert.requirement;

                return (
                  <div
                    key={cert.type}
                    className={`rounded-xl overflow-hidden ${locked ? "opacity-60" : ""}`}
                  >
                    {unlocked ? (
                      <div className="certificate-card p-6">
                        <div className="text-center">
                          <div className="text-5xl mb-3">{cert.icon}</div>
                          <div className="text-xs font-bold text-red-700 tracking-widest uppercase mb-1">
                            ✦ Official North Pole Certificate ✦
                          </div>
                          <div className="text-2xl font-bold text-amber-900 mb-2">{cert.title}</div>
                          <div className="text-amber-700 text-sm mb-3">
                            Awarded to <strong>{child.firstName}</strong> for magical friendship with the North Pole!
                          </div>
                          <div className="flex items-center justify-center gap-2 text-xs text-amber-600">
                            <span>🎅 Santa Claus</span>
                            <span>•</span>
                            <span>⭐ The North Pole</span>
                          </div>
                          <button className="mt-4 btn-christmas text-sm py-2 px-6">
                            🖨️ Print Certificate
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className={`bg-gradient-to-br ${cert.color} p-5 rounded-xl`}>
                        <div className="flex items-center gap-4">
                          <div className="text-4xl opacity-50">{cert.icon}</div>
                          <div className="flex-1">
                            <div className="text-white font-bold">{cert.title}</div>
                            {cert.premium ? (
                              <div className="text-yellow-400 text-xs mt-1">
                                ⭐ Premium Certificate — Ask a parent to unlock!
                              </div>
                            ) : (
                              <div className="text-white/60 text-xs mt-1">
                                🔒 Send {cert.requirement - totalSent} more letters to unlock!
                              </div>
                            )}
                          </div>
                          <div className="text-2xl opacity-50">🔒</div>
                        </div>
                        {!cert.premium && (
                          <div className="mt-3">
                            <div className="bg-white/20 rounded-full h-2">
                              <div
                                className="bg-yellow-400 rounded-full h-2 transition-all"
                                style={{ width: `${Math.min((totalSent / cert.requirement) * 100, 100)}%` }}
                              />
                            </div>
                            <div className="text-white/60 text-xs mt-1 text-right">
                              {totalSent}/{cert.requirement} letters
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* BOTTOM NAV */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-gray-950/95 border-t border-red-900/30 backdrop-filter backdrop-blur-sm">
        <div className="flex justify-around items-center py-2 max-w-4xl mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all ${
                activeTab === tab.id
                  ? "text-yellow-400 scale-110"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
