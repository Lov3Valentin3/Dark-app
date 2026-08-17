"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SnowAnimation from "@/components/SnowAnimation";
import TwinkleLights from "@/components/TwinkleLights";
import type { Elf } from "@/lib/elves";

interface Child {
  id: number;
  firstName: string;
  age: number;
  favoriteColor: string;
  favoriteChristmasActivity: string;
  elfId: number;
  username: string;
  totalLettersSent: number;
  achievements: string[];
}

interface Letter {
  id: number;
  content: string;
  fromChild: boolean;
  createdAt: string;
}

interface ChildData {
  child: Child;
  elf: Elf;
  letters: Letter[];
}

interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

interface Parent {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  subscriptionPlan: string;
  subscriptionActive: boolean;
}

interface Props {
  parent: Parent;
  childrenData: ChildData[];
  notifications: Notification[];
}

const PLANS = [
  {
    id: "monthly",
    name: "Monthly Magic",
    price: "$4.99",
    period: "/ month",
    features: ["Unlimited letters", "All 20 elves", "Games & videos", "3 certificates"],
    color: "from-blue-900 to-blue-800",
    popular: false,
  },
  {
    id: "annual",
    name: "Annual Wonder",
    price: "$39.99",
    period: "/ year",
    features: [
      "Everything in Monthly",
      "Save 33%!",
      "Priority AI responses",
      "5 premium certificates",
      "Birthday letter",
    ],
    color: "from-red-900 to-red-800",
    popular: true,
  },
  {
    id: "lifetime",
    name: "Lifetime Magic",
    price: "$99.99",
    period: "one-time",
    features: [
      "Everything forever",
      "All premium content",
      "Personalized videos",
      "Printed letters by mail",
      "Gift box upgrades",
    ],
    color: "from-purple-900 to-purple-800",
    popular: false,
  },
];

const ADDONS = [
  { id: "nice_cert", name: "Nice List Certificate", price: "$2.99", icon: "📜" },
  { id: "friendship_cert", name: "Friendship Certificate", price: "$2.99", icon: "🤝" },
  { id: "birthday_letter", name: "Birthday Letter from Elf", price: "$4.99", icon: "🎂" },
  { id: "christmas_eve", name: "Christmas Eve Letter", price: "$4.99", icon: "🌙" },
  { id: "printed_letter", name: "Printed Letter Mailed Home", price: "$9.99", icon: "📬" },
  { id: "video_message", name: "Personalized Video Message", price: "$7.99", icon: "🎬" },
];

type ParentTab = "overview" | "children" | "letters" | "subscription" | "notifications";

export default function ParentDashboardClient({ parent, childrenData, notifications }: Props) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ParentTab>("overview");
  const [selectedChild, setSelectedChild] = useState<number>(childrenData[0]?.child.id ?? 0);
  const [shareMessage, setShareMessage] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  const selectedChildData = childrenData.find((cd) => cd.child.id === selectedChild);
  const totalLetters = childrenData.reduce((sum, cd) => sum + cd.letters.length, 0);

  function shareToSocial(platform: string) {
    const text = `🎄 My child has a magical North Pole pen pal! They're exchanging letters with ${selectedChildData?.elf.name} the Elf! Join the magic at ElfMail ✨ #ElfMail #NorthPole #ChristmasMagic`;
    if (platform === "twitter") {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`);
    } else if (platform === "facebook") {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin)}`);
    }
    setShareMessage(true);
    setTimeout(() => setShareMessage(false), 3000);
  }

  const tabs: { id: ParentTab; icon: string; label: string }[] = [
    { id: "overview", icon: "📊", label: "Overview" },
    { id: "children", icon: "👶", label: "Children" },
    { id: "letters", icon: "📬", label: "Letters" },
    { id: "subscription", icon: "💳", label: "Plans" },
    { id: "notifications", icon: "🔔", label: "Alerts" },
  ];

  return (
    <div className="min-h-screen relative pb-24">
      <SnowAnimation />
      <div className="fixed top-0 left-0 right-0 z-50"><TwinkleLights /></div>

      {/* TOP NAV */}
      <nav className="dashboard-nav sticky top-0 z-40 px-4 py-3 flex items-center justify-between mt-5">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🎅</div>
          <div>
            <div className="font-bold text-yellow-300 text-sm">
              {parent.firstName || "Parent"}&apos;s Portal
            </div>
            <div className="text-xs text-gray-300">
              {parent.subscriptionPlan === "free" ? "Free Plan" : `${parent.subscriptionPlan} Plan ✨`}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs text-gray-300 hidden sm:block">
            {childrenData.length} child{childrenData.length !== 1 ? "ren" : ""}
          </div>
          <button
            onClick={logout}
            className="text-xs text-gray-400 hover:text-red-400 transition-colors bg-black/20 px-3 py-1 rounded-full"
          >
            Log Out
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="christmas-card p-6">
              <h1 className="text-2xl font-bold north-pole-title mb-1">
                Welcome, {parent.firstName || "Parent"}! 🎄
              </h1>
              <p className="text-gray-400 text-sm">Manage your family&apos;s North Pole magic</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Children", value: childrenData.length, icon: "👶" },
                { label: "Total Letters", value: totalLetters, icon: "📬" },
                { label: "Elf Friends", value: new Set(childrenData.map((cd) => cd.child.elfId)).size, icon: "🧝" },
                { label: "Certificates", value: childrenData.reduce((s, cd) => s + (cd.child.totalLettersSent >= 1 ? 1 : 0), 0), icon: "🏆" },
              ].map((stat) => (
                <div key={stat.label} className="christmas-card p-4 text-center">
                  <div className="text-3xl mb-1">{stat.icon}</div>
                  <div className="text-2xl font-bold text-yellow-300">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Children Quick View */}
            {childrenData.length > 0 ? (
              <div className="space-y-3">
                <h2 className="text-lg font-bold text-yellow-300">Your Children</h2>
                {childrenData.map(({ child, elf, letters: childLetters }) => (
                  <div key={child.id} className="christmas-card p-4">
                    <div className="flex items-center gap-4">
                      <div className={`bg-gradient-to-br ${elf.bgGradient} rounded-xl p-3 text-3xl`}>
                        {elf.emoji}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-white">{child.firstName}</div>
                        <div className="text-xs text-gray-400">
                          Age {child.age} • Pen Pal: {elf.name}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          {child.totalLettersSent} letters sent
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-400">Last letter</div>
                        <div className="text-xs text-yellow-400">
                          {childLetters[0]
                            ? new Date(childLetters[0].createdAt).toLocaleDateString()
                            : "No letters yet"}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="christmas-card p-8 text-center">
                <div className="text-5xl mb-4">🧝</div>
                <p className="text-gray-300 mb-4">No children added yet!</p>
                <p className="text-gray-500 text-sm mb-4">
                  Add a child so they can start their magical elf pen pal journey!
                </p>
                <Link href="/kid/register" className="btn-christmas px-6 py-3 inline-block">
                  ✨ Add a Child
                </Link>
              </div>
            )}

            {/* Share Section */}
            <div className="christmas-card p-6">
              <h2 className="text-lg font-bold text-yellow-300 mb-3">🌟 Share the Magic!</h2>
              <p className="text-gray-400 text-sm mb-4">
                Tell your friends about Elf Mail and spread the Christmas magic!
              </p>
              {shareMessage && (
                <div className="bg-green-900/50 border border-green-500 rounded-lg p-3 text-green-300 text-sm text-center mb-3">
                  ✨ Share link opened! Spread the magic! 🎄
                </div>
              )}
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => shareToSocial("twitter")}
                  className="btn-green text-sm py-2 px-4 flex items-center gap-2"
                >
                  🐦 Share on X/Twitter
                </button>
                <button
                  onClick={() => shareToSocial("facebook")}
                  className="btn-christmas text-sm py-2 px-4 flex items-center gap-2"
                >
                  📘 Share on Facebook
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CHILDREN TAB */}
        {activeTab === "children" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold north-pole-title">Your Children</h2>
              <Link href="/kid/register" className="btn-christmas text-sm py-2 px-4">
                + Add Child
              </Link>
            </div>

            {childrenData.length === 0 ? (
              <div className="christmas-card p-8 text-center">
                <div className="text-5xl mb-4">🧝</div>
                <p className="text-gray-300 mb-2">No children added yet</p>
                <Link href="/kid/register" className="btn-christmas px-6 py-3 inline-block mt-4">
                  ✨ Add First Child
                </Link>
              </div>
            ) : (
              childrenData.map(({ child, elf, letters: childLetters }) => (
                <div key={child.id} className="christmas-card p-6">
                  <div className={`bg-gradient-to-br ${elf.bgGradient} rounded-xl p-4 mb-4`}>
                    <div className="flex items-center gap-4">
                      <div className="text-5xl">{elf.emoji}</div>
                      <div>
                        <div className="text-2xl font-bold text-white">{child.firstName}</div>
                        <div className="text-white/70 text-sm">Age {child.age}</div>
                        <div className="text-white/60 text-sm">🧝 Pen Pal: {elf.name}</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                      <div className="text-yellow-400 font-bold">{child.totalLettersSent}</div>
                      <div className="text-xs text-gray-400">Letters Sent</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                      <div className="text-green-400 font-bold">{childLetters.length}</div>
                      <div className="text-xs text-gray-400">Total Letters</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                      <div className="text-blue-400 font-bold capitalize">{child.favoriteColor || "N/A"}</div>
                      <div className="text-xs text-gray-400">Fav Color</div>
                    </div>
                    <div className="bg-gray-800/50 rounded-lg p-3 text-center">
                      <div className="text-pink-400 font-bold text-xs">{child.favoriteChristmasActivity || "N/A"}</div>
                      <div className="text-xs text-gray-400">Fav Activity</div>
                    </div>
                  </div>

                  <div className="bg-gray-800/30 rounded-lg p-3 text-sm text-gray-400">
                    <span className="text-gray-500">Username: </span>
                    <span className="text-yellow-400 font-mono">{child.username}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* LETTERS TAB */}
        {activeTab === "letters" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold north-pole-title">All Letters</h2>
            </div>

            {childrenData.length > 1 && (
              <div className="flex gap-2 flex-wrap">
                {childrenData.map(({ child }) => (
                  <button
                    key={child.id}
                    onClick={() => setSelectedChild(child.id)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      selectedChild === child.id
                        ? "bg-yellow-400 text-black font-bold"
                        : "bg-gray-800 text-gray-300"
                    }`}
                  >
                    {child.firstName}
                  </button>
                ))}
              </div>
            )}

            {selectedChildData ? (
              <div>
                <div className="christmas-card p-4 mb-4">
                  <p className="text-gray-300 text-sm">
                    Viewing all letters for{" "}
                    <strong className="text-yellow-400">{selectedChildData.child.firstName}</strong>{" "}
                    and their elf{" "}
                    <strong className="text-yellow-400">{selectedChildData.elf.name}</strong>.
                    As a parent, you can read every letter to ensure safety.
                  </p>
                </div>

                {selectedChildData.letters.length === 0 ? (
                  <div className="christmas-card p-8 text-center">
                    <div className="text-4xl mb-3">📭</div>
                    <p className="text-gray-400">No letters yet for {selectedChildData.child.firstName}</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedChildData.letters.map((letter) => (
                      <div key={letter.id} className="christmas-card p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg">
                            {letter.fromChild ? "👦👧" : selectedChildData.elf.emoji}
                          </span>
                          <span className="font-medium text-sm text-yellow-300">
                            {letter.fromChild ? selectedChildData.child.firstName : selectedChildData.elf.name}
                          </span>
                          <span className="text-xs text-gray-500 ml-auto">
                            {new Date(letter.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                          {letter.content}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${
                              letter.fromChild
                                ? "bg-blue-900/50 text-blue-300"
                                : "bg-green-900/50 text-green-300"
                            }`}
                          >
                            {letter.fromChild ? "Child wrote" : "Elf replied"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="christmas-card p-8 text-center">
                <p className="text-gray-400">No children added yet</p>
              </div>
            )}
          </div>
        )}

        {/* SUBSCRIPTION TAB */}
        {activeTab === "subscription" && (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-4xl mb-2">💳</div>
              <h2 className="text-2xl font-bold north-pole-title">Subscription Plans</h2>
              <p className="text-gray-400 text-sm">Choose the perfect plan for your family&apos;s magic</p>
            </div>

            {/* Current Plan */}
            <div className="christmas-card p-4 text-center">
              <div className="text-sm text-gray-400">Current Plan:</div>
              <div className="text-xl font-bold text-yellow-300 capitalize">
                {parent.subscriptionPlan} {parent.subscriptionActive ? "✅" : ""}
              </div>
            </div>

            {/* Plans */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PLANS.map((plan) => (
                <div
                  key={plan.id}
                  className={`bg-gradient-to-br ${plan.color} rounded-xl p-5 relative border ${
                    plan.popular ? "border-yellow-400" : "border-white/10"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                      MOST POPULAR ⭐
                    </div>
                  )}
                  <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                  <div className="mb-3">
                    <span className="text-3xl font-bold text-white">{plan.price}</span>
                    <span className="text-white/60 text-sm"> {plan.period}</span>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {plan.features.map((f) => (
                      <li key={f} className="text-sm text-white/80 flex items-start gap-2">
                        <span className="text-green-400">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <button className="btn-gold w-full py-2 text-sm">
                    Choose {plan.name}
                  </button>
                </div>
              ))}
            </div>

            {/* Add-ons */}
            <div>
              <h3 className="text-lg font-bold text-yellow-300 mb-3">✨ Premium Add-Ons</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ADDONS.map((addon) => (
                  <div key={addon.id} className="christmas-card p-4 flex items-center gap-3">
                    <span className="text-2xl">{addon.icon}</span>
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">{addon.name}</div>
                      <div className="text-yellow-400 text-sm font-bold">{addon.price}</div>
                    </div>
                    <button className="btn-christmas text-xs py-1.5 px-3">
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* NOTIFICATIONS TAB */}
        {activeTab === "notifications" && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold north-pole-title">Notifications 🔔</h2>

            {notifications.length === 0 ? (
              <div className="christmas-card p-8 text-center">
                <div className="text-4xl mb-3">🔔</div>
                <p className="text-gray-400">No notifications yet</p>
                <p className="text-gray-500 text-sm mt-2">
                  You&apos;ll be notified when your child gets a new letter or earns a certificate!
                </p>
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`christmas-card p-4 border-l-4 ${
                    notif.isRead ? "border-gray-600" : "border-yellow-400"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl">
                      {notif.type === "letter" ? "📬" : notif.type === "certificate" ? "🏆" : "🔔"}
                    </span>
                    <div className="flex-1">
                      <div className="font-medium text-white text-sm">{notif.title}</div>
                      <div className="text-gray-400 text-xs mt-1">{notif.message}</div>
                      <div className="text-gray-500 text-xs mt-1">
                        {new Date(notif.createdAt).toLocaleString()}
                      </div>
                    </div>
                    {!notif.isRead && (
                      <div className="w-2 h-2 rounded-full bg-yellow-400 mt-1 flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))
            )}

            {/* Notification Settings */}
            <div className="christmas-card p-5">
              <h3 className="text-lg font-bold text-yellow-300 mb-3">Notification Settings</h3>
              <div className="space-y-3">
                {[
                  { label: "New letter from elf", enabled: true },
                  { label: "Child earns a certificate", enabled: true },
                  { label: "New video available", enabled: true },
                  { label: "Christmas countdown events", enabled: false },
                ].map((setting) => (
                  <div key={setting.label} className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm">{setting.label}</span>
                    <div
                      className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${
                        setting.enabled ? "bg-green-600" : "bg-gray-600"
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                          setting.enabled ? "right-1" : "left-1"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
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
