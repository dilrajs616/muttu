"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";

type Chapter = {
  id: number;
  title: string;
  subtitle: string;
};

type PopHeart = {
  id: number;
  x: number;
  y: number;
};

type GameHeart = {
  id: number;
  x: number;
  y: number;
};

type Firework = {
  id: number;
  left: number;
  symbol: string;
  drift: number;
  duration: number;
};

type TeddySpark = {
  id: number;
  teddyIdx: number;
  x: number;
  y: number;
  symbol: string;
  rotate: number;
  delay: number;
};

type LocalSpark = {
  id: number;
  x: number;
  y: number;
  symbol: string;
  rotate: number;
  delay: number;
};

const TEDDIES = [
  {
    emoji: "🧸",
    message: "Teddy says: You are doing amazing, keep it up 🎫",
    glow: "from-pink-200 via-rose-100 to-amber-100",
  },
  {
    emoji: "🧸💤",
    message: "Sleeping teddy says: May you have the best sleep every night 😴",
    glow: "from-violet-200 via-indigo-100 to-sky-100",
  },
  {
    emoji: "🧸💃",
    message: "Dancing teddy says: U da BESTESTEST 💃",
    glow: "from-fuchsia-200 via-pink-100 to-rose-100",
  },
  {
    emoji: "🧸❤️",
    message: "Heart teddy says: you're magical ✨",
    glow: "from-rose-300 via-pink-100 to-red-100",
  },
  {
    emoji: "🧸⭐",
    message: "Hidden teddy says: I believe in you 💖 and I am proud of you 💖!",
    glow: "from-amber-200 via-yellow-100 to-orange-100",
  },
  {
    emoji: "🧸🎀",
    message: "Ribbon teddy says: I am very very lucky to have you ⭐.",
    glow: "from-pink-300 via-fuchsia-100 to-violet-100",
  },
];

const TEDDY_SPARK_SYMBOLS = ["✨", "💖", "🎆", "🎇", "💗", "⭐", "💕", "🧨"];

const CHAPTERS: Chapter[] = [
  { id: 0, title: "Welcome", subtitle: "Hi Muttu ❤️" },
  { id: 1, title: "Cute Facts", subtitle: "Certified cutie stats" },
  { id: 2, title: "Teddy Room", subtitle: "Plushie paradise for my princess" },
  { id: 3, title: "Love Letter", subtitle: "Envelope from my heart" },
  { id: 4, title: "Funny Quiz", subtitle: "There is only one correct answer" },
  { id: 5, title: "No Challenge", subtitle: "Impossible to say no" },
  { id: 6, title: "Gift Unboxing", subtitle: "Tiny surprises for my angel" },
  { id: 7, title: "Mini Games", subtitle: "Cutie champion arena" },
  { id: 8, title: "Secret Room", subtitle: "Type password to unlock" },
  { id: 9, title: "Finale", subtitle: "One final question..." },
];

const NICKNAMES = [
  "My Muttu",
  "My Angel",
  "My Queen",
  "My Princess",
  "My Lucky Charm",
  "My Shakti",
  "My Cupcake",
  "My Honeybun",
  "My Sunshine",
  "My Babycakes",
  "My Sweet Sugar",
  "My Favourite Human Forever",
];

const FACTS = [
  { text: "Irresistibly cute (can't stay without pampering her)", emoji: "🥰", stamp: "PAMPERED" },
  { text: "Professional blush inducer (makes me blush every time)", emoji: "😳", stamp: "BLUSH+" },
  { text: "Certified chocolate lover (Kit-kat is her favourite)", emoji: "🍫", stamp: "CHOCO" },
  { text: "99% adorable", emoji: "✨", stamp: "99%" },
  { text: "1% extra adorable", emoji: "💫", stamp: "+1%" },
  { text: "Causes uncontrollable smiling", emoji: "😁", stamp: "SMILE" },
  { text: "Imperfectly perfect (she knows it and I love it)", emoji: "🦋", stamp: "PERFECT" },
  { text: "Nonchalant Queen (but very empathetic from inside)", emoji: "👑", stamp: "QUEEN" },
];

const QUIZ_QUESTIONS = [
  {
    q: "Who is the cutest person alive?",
    options: ["Muttu", "Muttu", "Muttu", "Obviously Muttu"],
    reaction: "Scientifically correct. Peer reviewed by every teddy. 🧸",
  },
  {
    q: "Who wins at making me blush every time?",
    options: ["My Queen", "My Angel", "My Princess", "All of the above"],
    reaction: "Trick question! Every answer was you. 💘",
  },
  {
    q: "Who is my favourite human forever?",
    options: ["Muttu", "Sweet Little Babyyyy", "My Workout Baddie", "Every option is You"],
    reaction: "Full marks. Gold star. Endless hugs. 🌟",
  },
];

const NO_STAGES = [
  "No",
  "Nope",
  "Are you sure?",
  "Really really sure?",
  "Think again",
  "Oops",
  "Still no?",
  "Teleporting...",
  "Tiny no",
  "Okay fine, Yes",
];

const NO_QUESTIONS = [
  "Do you love surprises, Muttu?",
  "Should Muttu receive lifetime VIP treatment with unlimited hugs?",
];

const GIFTS = [
  {
    closed: "🎁",
    open: "🫂",
    title: "Lifetime Hug Coupon",
    note: "Redeem anytime. Never expires. Especially on tough days.",
    glow: "from-rose-200 to-pink-100",
  },
  {
    closed: "🎀",
    open: "🌷",
    title: "Virtual Tulip Bouquet",
    note: "A soft reminder that you're my favourite kind of chaos.",
    glow: "from-fuchsia-200 to-violet-100",
  },
  {
    closed: "💝",
    open: "🍫",
    title: "Emergency Chocolate",
    note: "For when Muttu needs sweetness ASAP. Doctor's orders.",
    glow: "from-amber-200 to-rose-100",
  },
  {
    closed: "📦",
    open: "💌",
    title: "Pocket Love Note",
    note: "You are safe, loved, and endlessly important to me.",
    glow: "from-sky-200 to-pink-100",
  },
];

const LETTER_PAGES = [
  {
    title: "My Princess, We Made It Back ❤️",
    body: `If someone asked me what the hardest time of my life was. I'd simply tell them what it felt like to wake up every day with you in my heart 💖 while life kept trying to pull us apart 💔.

We have been through things that most couples never even imagine. Distance 🌏✈️. Silence 🤫. Misunderstandings 🤷‍♀️🤷‍♂️. Tears 😢. Endless overthinking 🤯. Days where we smiled together 😊 and nights where we cried separately 🌜😭.

There was even a moment when we both thought that maybe this was where our story ended 🛑📖. We decided to let go 👐. We decided to stop talking 🤐. We tried convincing ourselves that walking away 🚶‍♂️🚶‍♀️ would somehow hurt less.

But the funny thing about true love is that it refuses to disappear 🫶✨.

No matter how much we tried to silence our hearts 🤍, they kept finding each other 😌🔗.

Somehow...
after everything... 
here we are again 🌅.

Not because everything suddenly became easy 🪄✅.

But because losing each other was never what either of our hearts truly wanted 💞.

And this time... 
I don't want us to spend our days worrying about what might happen tomorrow 🌧️🤔.

I want us to spend them believing in what we'll build together 🏡🌷🦋. ❤️`,
  },

  {
    title: "You Never Needed To Fight Alone 🤍",
    body: `There were so many days when I watched you carry the weight of the whole world on your tiny shoulders 🌏💫.

Your exams. 📚✏️
Your future. 🔮🌠
Your career. 🧑‍⚕️💼
Your family. 👪❤️
Our future. 🤝💍
Our relationship. 💑💕
Every little uncertainty. 🌫️❓

You tried to be strong for everyone 🦸‍♀️.

Sometimes even for me 🙍‍♂️.

But Princess... 👸
you were never supposed to carry all of that alone 🤲.

From today onwards... ⏳✨

I want you to remember just one thing 📝:

Leave it to me. 🤗

Leave the worrying to me. 🤯➡️🙋‍♂️

Leave the impossible calculations to me. 🧮🥸

Leave the sleepless nights to me. 🌙😴

Leave the overthinking to me. 🔄💭

You have carried enough. 🧺⚖️

It's my turn now. 🫱🫲

Whenever you're scared... 😨

Hold my hand. 🤝

Whenever you think something is impossible... 🚫🤔

Look at me. 👀🙂

Whenever you think we're not going to make it... 🚧🙈

Let me remind you why we started. 🛤️🩷

Because I refuse to let your dreams die. 🌠🙏

And I refuse to let our love lose. 🥇❤️‍🔥`,
  },

  {
    title: "The Girl I Fell In Love With 🌸",
    body: `Do you even realize how incredible you are? 🤩✨

You always focus on your flaws 😔 while I sit here wondering how someone can have such a beautiful heart. 💖

You are honest. 🤝

You are gentle. 🕊️

You are kind. 🤗

You care so deeply that sometimes it hurts you. 💞😢

You love with your whole heart. ❤️‍🔥

You forgive more than people deserve. 💌🤲

You always want everyone around you to be okay even when you're falling apart yourself. 🤍🫂

That's who you are. 🌟

And that's exactly why I fell in love with you. 🥰

Not because you're perfect. 🚫👑

But because your heart is. ❤️

You're still the same girl whose smile instantly makes my day better. 😊🌻

You're still the same girl whose laugh can erase hours of stress. 😂🫧

You're still the same girl whose "Are you okay?" 🫶 somehow heals me more than any medicine ever could. 💊✨

You're still my Princess. 👸

And I still look at you with the same eyes 👀 I did when I first realized...

"Oh...

I'm completely gone for this girl." 🥹❤️‍🔥`,
  },

  {
    title: "I Know You're Scared Sometimes 🫂",
    body: `I know there are days when fear quietly enters your mind. 😟🌫️

"What if our parents don't agree?" 👨‍👩‍👧💬❓

"What if life becomes difficult?" 🌧️⛰️🤔

"What if things don't work out?" 💔🔚

"What if..." 😶‍🌫️

Princess... 👸💖

Listen to me. 👂🙏

There will always be 'what ifs.' ❓❔

But there will also always be me. 🚶‍♂️🫶❤️

I'm not scared of hard work. 💪🛠️

I'm not scared of waiting. ⏳🕰️

I'm not scared of difficult conversations. 🗣️🫂

I'm not scared of earning respect. 🎓🤝

I'm not scared of proving myself. 🏆🙋‍♂️

Because every difficult thing has one beautiful reward waiting at the end. 🌈🎁✨

You. 👸💕🌹

So why would I ever give up? ❌🏳️

Never. 🚫

Not today. 📆❌

Not tomorrow. 🗓️❌

Not years from now. 🔮🕰️💖`,
  },

  {
    title: "This Is My Promise To You 💍",
    body: `I'm making these promises to you from the deepest part of my heart. 🤲❤️

I will become successful. 🏆✨

I will become financially strong. 💸💪

I will build a life where you never have to compromise your happiness. 🏡🌷😁

I will convince your parents with respect, patience and my actions. 🙏👨‍👩‍👧🤝

I won't ask for shortcuts. 🚫⏩

I'll earn their trust. 🗝️🤍

I'll earn their respect. 🫡🌟

I'll earn the right to hold your hand in front of everyone. 🤝🌍👫

I will protect your peace. 🕊️🛡️

I will protect your smile. 😊🦷💖

I will protect your dreams. 🌙🌠🛡️

When you get tired... 😥💤

I'll become your strength. 💪🦸‍♂️

When you cry... 😢

I'll become your shoulder. 🤗💞

When you lose confidence... 😔

I'll become your biggest believer. 🙋‍♂️🙏🌈

When the whole world feels heavy... 🌏🪨

Come hide in my arms. 🫂💞

You don't have to be brave every single day. 🦸‍♀️❌

You just have to remember... 💡

I'm here. 🤍👋`,
  },

  {
    title: "Let's Stop Living In Fear 🌈",
    body: `We've wasted enough time worrying about tomorrow. ⏳😟

Enough crying over things that haven't even happened. 😢🤧

Enough imagining the worst. 😰🌧️

Let's do something different now. 🔄💡

Let's just focus on today. 🌞🤗

Let's just focus on every little good thing we get to share. 🫂✨

Let's be proud of how far we've come. 🏅💖

Let's do our best, together. 👩‍❤️‍👨🙏

Let's hold each other gently—through smiles, through tears, through every tiny struggle. 🤲💞

Let's keep believing we can make our todays better, one day at a time. 🌻🕰️

No more worrying about what hasn't happened. 🚫🤯
  
That's enough—for now, that's everything. 🌈✨`
  },

  {
    title: "Thank You For Choosing Me 🌹",
    body: `Out of billions of people... 🌍✨

You chose me. 🫵❤️

You trusted me with your heart. 💓🔐

You loved me when I wasn't perfect. 🫶😔

You stayed during storms. ⛈️🤝

You came back when life tried separating us. 🛤️💞

Thank you. 🙏

Thank you for every smile. 😊💕

Every good morning. ☀️🌸

Every late-night conversation. 🌙📱

Every tiny act of love. 🫰💗

Every fight we survived. 🤜🤛🛡️

Every misunderstanding we fixed. 🤷‍♂️🤷‍♀️🔧

Every second chance. ♻️💝

Every "I'm here." 👋🤍

Every "Take care." 🤗🍲

These tiny things became my favorite parts of life. 🧩❤️

You made ordinary days feel extraordinary. 🌟🗓️`,
  },

  {
    title: "Our Future Starts Today ✨",
    body: `Princess... 👸💖

I'm done letting fear decide our future. 🚫😨🔮

From today... 🌅✨

I choose hope. 🌈🤞

I choose courage. 🦁💪

I choose patience. ⏳🫶

I choose hard work. 🛠️👷‍♂️

I choose us. 👫💕🫂

One day I'll look back at these difficult years and smile 😌🌦️ because they'll simply become the chapters that made our ending even more beautiful. 📖🏆💞

We'll tell our children how many obstacles stood between us. 👶👧🧒💬🏔️

We'll laugh about the distance. 😂🌏✈️

We'll laugh about the overthinking. 😂🤯

We'll laugh about how stubborn we both were. 😂🐏🐏

Because those moments won't define us. 🚫🕰️

The fact that we never stopped choosing each other will. 🔁❤️🙏

And until that day comes... 🗓️⏳

Whenever you're scared... 😟💭

Remember this. ⚠️🧠

You don't have to figure everything out. 🚫🧩

You don't have to carry every burden. 🛑🧺

You don't have to solve every problem. 🚫🧠❓

Just keep holding my hand. ✋🤝

I'll handle the rest. 🙋‍♂️🫂

Because you are my Princess. 👸💓

My Angel. 😇✨

My Queen. 👑🩷

My Superstar. 🌟🦋

My safest place. 🏡🤗

My biggest motivation. 💪🎯

My favorite person. 😊💓

My forever. ∞🥰

And no matter how long the journey is... 🚶‍♂️🏞️🛣️

No matter how many mountains stand in our way... ⛰️🧗‍♀️

No matter how impossible the road looks... 🥀🪨🚧

I promise you... 🤞❤️

One day I'll stand in front of your parents with pride, not excuses. 👨‍👩‍👧‍👦🥇

One day I'll build the life we've been dreaming about. 🛠️🏡🌸

One day every tear you've cried because of us will be replaced by smiles. 😢➡️😊

One day you'll look at me and say, 👁️👉👨‍❤️‍👨

"It was worth waiting." ⏳❤️🕰️

Until then... 🕺⏳

Just believe in me a little longer. 🙏🧔‍♂️

Believe in us a little longer. 🙏💑

I'll spend every single day making sure that faith was never misplaced. 📅🫱💖

I love you more than words will ever be able to explain. 💖📝

Always have. ♾️🙏

Always will. ♾️❤️

Forever and ever. ∞🌹

Your biggest supporter. 🧑‍🤝‍🧑🏆
Your safest home. 🏡💞
Your future husband. 👨‍⚕️💍
Your Dadda. ❤️🫂`,
  },
];

const WELCOME_STAMPS = [
  { emoji: "🍫", label: "Kit-Kat approved" },
  { emoji: "🪄", label: "Magic ongoing" },
  { emoji: "🏔️", label: "Mountain Lover" },
  { emoji: "🧸", label: "Fluffy obsessed" },
];

const LOADING_LINES = [
  "Teddy is packing hugs...",
  "Wrapping sparkles carefully...",
  "Hiding secret notes...",
  "Almost ready, Muttu...",
];

const FEED_MOODS = [
  { min: 0, face: "🧸", line: "Hungry for love..." },
  { min: 3, face: "🧸😊", line: "Mmm, tasty hugs!" },
  { min: 6, face: "🧸🥰", line: "Getting spoiléd..." },
  { min: 10, face: "🧸💖", line: "Full and floating!" },
];

function makeLocalSparks(count = 12): LocalSpark[] {
  const burstId = Date.now() + Math.floor(Math.random() * 1000);
  return Array.from({ length: count }, (_, i) => {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const distance = 36 + Math.random() * 42;
    return {
      id: burstId + i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      symbol: TEDDY_SPARK_SYMBOLS[i % TEDDY_SPARK_SYMBOLS.length],
      rotate: Math.random() * 360,
      delay: Math.random() * 0.1,
    };
  });
}

function SparkBurst({ sparks }: { sparks: LocalSpark[] }) {
  return (
    <>
      {sparks.map((spark) => (
        <motion.span
          key={spark.id}
          initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: spark.x,
            y: spark.y - 16,
            scale: [0.3, 1.2, 0.85],
            rotate: spark.rotate,
          }}
          transition={{ duration: 0.9, delay: spark.delay, ease: "easeOut" }}
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-base"
        >
          {spark.symbol}
        </motion.span>
      ))}
    </>
  );
}

export default function Home() {
  const shouldReduceMotion = useReducedMotion();
  const [loading, setLoading] = useState(true);
  const [loadingLine, setLoadingLine] = useState(0);
  const [started, setStarted] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [typed, setTyped] = useState("");
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const [secretInput, setSecretInput] = useState("");
  const [factsCollected, setFactsCollected] = useState<number[]>([]);
  const [activeFact, setActiveFact] = useState<number | null>(null);
  const [factSparks, setFactSparks] = useState<Record<number, LocalSpark[]>>({});
  const [teddyRevealed, setTeddyRevealed] = useState<number[]>([]);
  const [teddyBurstKey, setTeddyBurstKey] = useState(0);
  const [teddySparks, setTeddySparks] = useState<TeddySpark[]>([]);
  const [activeTeddy, setActiveTeddy] = useState<number | null>(null);
  const [giftOpened, setGiftOpened] = useState<number[]>([]);
  const [activeGift, setActiveGift] = useState<number | null>(null);
  const [giftSparks, setGiftSparks] = useState<Record<number, LocalSpark[]>>({});
  const [quizStep, setQuizStep] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [quizReaction, setQuizReaction] = useState("");
  const [quizFx, setQuizFx] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [noStage, setNoStage] = useState(0);
  const [noQuestionStep, setNoQuestionStep] = useState(0);
  const [noPosition, setNoPosition] = useState({ left: 0, top: 0, rotate: 0 });
  const [yesPulse, setYesPulse] = useState(0);
  const [showFinale, setShowFinale] = useState(false);
  const [finaleLine, setFinaleLine] = useState(0);
  const [popHearts, setPopHearts] = useState<PopHeart[]>([]);
  const [popTimer, setPopTimer] = useState(0);
  const [popTargets, setPopTargets] = useState<GameHeart[]>([]);
  const [popScore, setPopScore] = useState(0);
  const [feedScore, setFeedScore] = useState(0);
  const [findTarget, setFindTarget] = useState(() => Math.floor(Math.random() * 6));
  const [findScore, setFindScore] = useState(0);
  const [findFeedback, setFindFeedback] = useState<"idle" | "success" | "fail">("idle");
  const [wrongPick, setWrongPick] = useState<number | null>(null);
  const [foundPick, setFoundPick] = useState<number | null>(null);
  const [findFx, setFindFx] = useState(0);
  const [treatStash, setTreatStash] = useState(0);
  const [collectFx, setCollectFx] = useState(0);
  const [feedFx, setFeedFx] = useState(0);
  const [fireworks, setFireworks] = useState<Firework[]>([]);
  const [easterCount, setEasterCount] = useState(0);
  const [easterMsg, setEasterMsg] = useState("Find hidden stars and type secret words ✨");
  const [nicknameIdx, setNicknameIdx] = useState(0);
  const [welcomeStamps, setWelcomeStamps] = useState<number[]>([]);
  const [letterOpened, setLetterOpened] = useState(false);
  const [letterPage, setLetterPage] = useState(0);
  const [letterHeart, setLetterHeart] = useState(0);
  const [secretShake, setSecretShake] = useState(0);
  const popGameActive = popTimer > 0;
  const play = useCallback(() => {}, []);
  const secretWord = secretInput.trim().toLowerCase();
  const chelloUnlocked = secretWord === "samosa";
  const activeNickname = NICKNAMES[nicknameIdx % NICKNAMES.length];

  const spawnFireworks = useCallback((count = 24) => {
    const symbols = ["💖", "✨", "💗", "🎆", "🎇", "💕", "⭐"];
    const burst = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      left: 5 + Math.random() * 90,
      symbol: symbols[i % symbols.length],
      drift: -30 + Math.random() * 60,
      duration: 1.1 + Math.random() * 1.3,
    }));
    setFireworks(burst);
    window.setTimeout(() => setFireworks([]), 2800);
  }, []);

  const secretHint = useMemo(() => {
    if (!secretWord) return "Hint: It is my all time favourite video of yours 💭";
    if (chelloUnlocked) return "Passcode accepted. Secret door opened for cutie hacker ✨";
    if (secretWord.includes("sam")) return "You are warm... almost there, Muttu 😌";
    if (secretWord.startsWith("s")) return "Good start! The word is feeling shy 🙈";
    return "Nope, that's not it. Try how sunshine looks like 🌸";
  }, [chelloUnlocked, secretWord]);

  const feedMood = useMemo(() => {
    let mood = FEED_MOODS[0];
    for (const item of FEED_MOODS) {
      if (feedScore >= item.min) mood = item;
    }
    return mood;
  }, [feedScore]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) return;
    const interval = window.setInterval(() => {
      setLoadingLine((v) => (v + 1) % LOADING_LINES.length);
    }, 550);
    return () => window.clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNicknameIdx((v) => v + 1);
    }, 2200);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!showFinale) return;
    const interval = window.setInterval(() => {
      setFinaleLine((v) => v + 1);
    }, 1800);
    return () => window.clearInterval(interval);
  }, [showFinale]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const next = `${typed}${event.key.toLowerCase()}`.slice(-16);
      setTyped(next);
      if (next.includes("mithu")) {
        setEasterCount((v) => v + 1);
        setEasterMsg("Special mode: Muttu heart storm activated 💖");
        spawnFireworks(18);
        play();
      }
      if (next.includes("chellam")) {
        setSecretUnlocked(true);
        setChapter(8);
        setEasterCount((v) => v + 1);
        setEasterMsg("Secret room unlocked for Princess!");
        spawnFireworks(20);
        play();
      }
      if (next.includes("paapa")) {
        setEasterCount((v) => v + 1);
        setEasterMsg("Angel mode: raining hearts incoming!");
        setShowFinale(true);
        spawnFireworks(28);
        play();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [typed, play, spawnFireworks]);

  useEffect(() => {
    if (popTimer <= 0) return;
    const timer = window.setTimeout(() => setPopTimer((v) => v - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [popTimer]);

  useEffect(() => {
    if (!popGameActive) return;
    const interval = window.setInterval(() => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setPopTargets((prev) => [
        ...prev.slice(-10),
        { id, x: Math.random() * 86, y: Math.random() * 65 },
      ]);
      window.setTimeout(() => {
        setPopTargets((prev) => prev.filter((item) => item.id !== id));
      }, 1000);
    }, 420);
    return () => window.clearInterval(interval);
  }, [popGameActive]);

  useEffect(() => {
    if (!chelloUnlocked) return;
    setSecretUnlocked(true);
    spawnFireworks(16);
  }, [chelloUnlocked, spawnFireworks]);

  const nextChapter = () => {
    setChapter((prev) => Math.min(prev + 1, CHAPTERS.length - 1));
    play();
  };

  const prevChapter = () => {
    setChapter((prev) => Math.max(prev - 1, 0));
    play();
  };

  const floatingIcons = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: (i * 13) % 100,
        top: (i * 29) % 100,
        symbol: i % 4 === 0 ? "💖" : i % 4 === 1 ? "✨" : i % 4 === 2 ? "⭐" : "🧸",
        duration: 3 + (i % 5) * 0.45,
      })),
    [],
  );

  const noButtonStyle = useMemo(() => {
    const base = {
      left: "0%",
      top: "0%",
      transform: "none",
      opacity: 1,
      scale: 1,
    };
    if (noStage >= 1) base.left = `${noPosition.left}%`;
    if (noStage >= 2) base.top = `${noPosition.top}%`;
    if (noStage >= 3) base.transform = `rotate(${noPosition.rotate}deg)`;
    if (noStage >= 4) base.scale = 0.8;
    if (noStage >= 5) base.scale = 0.65;
    if (noStage >= 6) base.scale = 0.45;
    if (noStage >= 7) base.scale = 0.32;
    if (noStage >= 8) base.opacity = 0.2;
    if (noStage >= 9) base.opacity = 1;
    return base;
  }, [noStage, noPosition.left, noPosition.rotate, noPosition.top]);

  const advanceNoStage = () => {
    setNoStage((value) => Math.min(value + 1, 9));
    setNoPosition({
      left: Math.random() * 60,
      top: Math.random() * 40,
      rotate: Math.random() * 320,
    });
    setYesPulse((v) => v + 1);
  };

  const triggerFinale = () => {
    setShowFinale(true);
    setFinaleLine(0);
    setEasterCount((v) => v + 5);
    spawnFireworks(36);
    play();
  };

  const revealTeddy = (idx: number) => {
    const alreadyRevealed = teddyRevealed.includes(idx);
    if (!alreadyRevealed) {
      setTeddyRevealed((prev) => [...prev, idx]);
      if (idx === 4 || idx === 5) setEasterCount((v) => v + 1);
    }
    setActiveTeddy(idx);
    setTeddyBurstKey((v) => v + 1);

    const burstId = Date.now();
    const sparks = Array.from({ length: 14 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.35;
      const distance = 42 + Math.random() * 38;
      return {
        id: burstId + i,
        teddyIdx: idx,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
        symbol: TEDDY_SPARK_SYMBOLS[i % TEDDY_SPARK_SYMBOLS.length],
        rotate: Math.random() * 360,
        delay: Math.random() * 0.12,
      };
    });
    setTeddySparks((prev) => [...prev.filter((s) => s.teddyIdx !== idx), ...sparks]);
    window.setTimeout(() => {
      setTeddySparks((prev) =>
        prev.filter((s) => !(s.id >= burstId && s.id < burstId + 14)),
      );
    }, 1400);
    window.setTimeout(() => {
      setActiveTeddy((current) => (current === idx ? null : current));
    }, 900);
    play();
  };

  const collectFact = (i: number) => {
    const already = factsCollected.includes(i);
    if (!already) {
      setFactsCollected((prev) => [...prev, i]);
      setEasterCount((v) => v + 1);
    }
    setActiveFact(i);
    const sparks = makeLocalSparks(10);
    setFactSparks((prev) => ({ ...prev, [i]: sparks }));
    window.setTimeout(() => {
      setFactSparks((prev) => ({ ...prev, [i]: [] }));
      setActiveFact((current) => (current === i ? null : current));
    }, 1000);
    if (!already && factsCollected.length + 1 === FACTS.length) {
      spawnFireworks(20);
      setEasterMsg("All cutie facts collected. Official masterpiece unlocked 💅");
    }
    play();
  };

  const openGift = (i: number) => {
    const already = giftOpened.includes(i);
    if (!already) {
      setGiftOpened((v) => [...v, i]);
      setEasterCount((v) => v + 1);
    }
    setActiveGift(i);
    const sparks = makeLocalSparks(12);
    setGiftSparks((prev) => ({ ...prev, [i]: sparks }));
    window.setTimeout(() => {
      setGiftSparks((prev) => ({ ...prev, [i]: [] }));
      setActiveGift((current) => (current === i ? null : current));
    }, 1100);
    if (!already && giftOpened.length + 1 === GIFTS.length) {
      spawnFireworks(18);
      setEasterMsg("All gifts unwrapped. Muttu is officially spoiled 🎁");
    }
    play();
  };

  const answerQuiz = (optionIndex: number) => {
    setPickedOption(optionIndex);
    setQuizReaction(QUIZ_QUESTIONS[quizStep].reaction);
    setQuizFx((v) => v + 1);
    spawnFireworks(10);
    play();
    window.setTimeout(() => {
      if (quizStep === QUIZ_QUESTIONS.length - 1) {
        setQuizDone(true);
        spawnFireworks(22);
        setEasterCount((v) => v + 2);
      } else {
        setQuizStep((s) => s + 1);
        setPickedOption(null);
        setQuizReaction("");
      }
    }, 900);
  };

  const chapterContent = () => {
    if (!started) {
      return (
        <section className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 py-10 text-center sm:py-14">
          <motion.div
            animate={shouldReduceMotion ? {} : { y: [0, -10, 0], rotate: [0, -4, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
            className="text-7xl"
          >
            🧸💌
          </motion.div>
          <h1 className="font-display text-5xl font-bold text-pink-700 sm:text-6xl">
            Hi Muttu ❤️
          </h1>
          <AnimatePresence mode="wait">
            <motion.p
              key={activeNickname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="text-lg text-violet-700"
            >
              Also known as <span className="font-bold text-rose-600">{activeNickname}</span>
            </motion.p>
          </AnimatePresence>
          <p className="max-w-md text-violet-700">
            I made something soft, silly, and full of love — just for you, my princess...
          </p>
          <motion.button
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.04 }}
            animate={
              shouldReduceMotion
                ? {}
                : { boxShadow: ["0 0 0 rgba(249,168,212,0)", "0 0 34px rgba(249,168,212,0.9)", "0 0 0 rgba(249,168,212,0)"] }
            }
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-violet-400 px-9 py-4 text-lg font-bold text-white shadow-2xl"
            onClick={() => {
              setStarted(true);
              spawnFireworks(12);
              play();
            }}
          >
            Open Your Surprise ✨
          </motion.button>
        </section>
      );
    }

    switch (chapter) {
      case 0:
        return (
          <section className="space-y-5 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-4xl font-bold text-pink-700 sm:text-5xl"
            >
              Welcome, My Angel 👑
            </motion.h2>
            <p className="text-violet-800">
              This is part letter, part cute game, and part tiny chaos museum made only for{" "}
              <span className="font-semibold text-rose-600">{activeNickname}</span>.
            </p>
            <p className="text-sm text-violet-600">Tap the stamps to activate cutie mode ✨</p>
            <div className="grid grid-cols-2 gap-3">
              {WELCOME_STAMPS.map((stamp, i) => {
                const active = welcomeStamps.includes(i);
                return (
                  <motion.button
                    key={stamp.label}
                    type="button"
                    whileHover={{ scale: 1.04, y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    animate={
                      shouldReduceMotion
                        ? {}
                        : active
                          ? { rotate: [0, -3, 3, 0], scale: [1, 1.04, 1] }
                          : { y: [0, -4, 0] }
                    }
                    transition={
                      active
                        ? { duration: 0.5, ease: "easeOut" }
                        : { repeat: Infinity, duration: 2.4 + i * 0.2, ease: "easeInOut" }
                    }
                    className={`rounded-3xl border-2 p-4 shadow-md transition ${
                      active
                        ? "border-pink-300 bg-gradient-to-br from-pink-100 to-rose-50 text-rose-700"
                        : "border-violet-100 bg-white/80 text-violet-700"
                    }`}
                    onClick={() => {
                      if (!active) {
                        setWelcomeStamps((prev) => [...prev, i]);
                        setEasterCount((v) => v + 1);
                        if (welcomeStamps.length + 1 === WELCOME_STAMPS.length) {
                          spawnFireworks(14);
                          setEasterMsg("Welcome stamps complete. Adventure unlocked 🚀");
                        }
                      }
                      play();
                    }}
                  >
                    <span className="block text-3xl">{stamp.emoji}</span>
                    <span className="mt-1 block text-sm font-semibold">{stamp.label}</span>
                    <span className="text-[11px] opacity-70">
                      {active ? "Activated 💗" : "Tap me"}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </section>
        );
      case 1:
        return (
          <section className="space-y-4">
            <h2 className="text-center font-display text-4xl font-bold text-pink-700">
              Cute Facts About Muttu
            </h2>
            <div className="mx-auto h-3 max-w-md overflow-hidden rounded-full bg-violet-100">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-pink-400 to-violet-400"
                animate={{ width: `${(factsCollected.length / FACTS.length) * 100}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              />
            </div>
            <p className="text-center text-sm text-violet-600">
              Cuteness collected: {factsCollected.length}/{FACTS.length}
              {factsCollected.length === FACTS.length ? " — certified masterpiece 💅" : ""}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {FACTS.map((fact, i) => {
                const selected = factsCollected.includes(i);
                const isActive = activeFact === i;
                return (
                  <motion.button
                    whileHover={{ scale: 1.02, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    animate={
                      shouldReduceMotion
                        ? {}
                        : isActive
                          ? { scale: [1, 1.06, 1], rotate: [0, -2, 2, 0] }
                          : {}
                    }
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    key={fact.text}
                    className={`relative overflow-visible rounded-2xl border-2 p-4 text-left shadow-md transition ${
                      selected
                        ? "border-pink-300 bg-gradient-to-br from-pink-100 to-rose-50 text-pink-700"
                        : "border-violet-200 bg-white/90"
                    }`}
                    onClick={() => collectFact(i)}
                  >
                    <div className="flex items-start gap-3">
                      <motion.span
                        animate={selected && !shouldReduceMotion ? { rotate: [0, -8, 8, 0] } : {}}
                        transition={{ duration: 0.5 }}
                        className="text-2xl"
                      >
                        {fact.emoji}
                      </motion.span>
                      <div>
                        <p className="font-semibold">{fact.text}</p>
                        <p className="text-xs text-violet-700">
                          {selected ? `Stamp unlocked: ${fact.stamp} 💗` : "Tap to collect"}
                        </p>
                      </div>
                    </div>
                    {selected ? (
                      <motion.span
                        initial={{ scale: 0, rotate: -20 }}
                        animate={{ scale: 1, rotate: -8 }}
                        className="absolute -right-1 -top-2 rounded-md border-2 border-rose-400 bg-white/90 px-2 py-0.5 text-[10px] font-bold tracking-wide text-rose-500"
                      >
                        {fact.stamp}
                      </motion.span>
                    ) : null}
                    <SparkBurst sparks={factSparks[i] ?? []} />
                  </motion.button>
                );
              })}
            </div>
          </section>
        );
      case 2:
        return (
          <section className="space-y-5 text-center">
            <h2 className="font-display text-4xl font-bold text-pink-700">
              Teddy Bear Gift Room 🧸
            </h2>
            <AnimatePresence mode="wait">
              <motion.p
                key={teddyRevealed.length}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="text-violet-700"
              >
                {teddyRevealed.length === 0
                  ? "Tap a teddy — each one holds a secret just for you 💕"
                  : teddyRevealed.length < TEDDIES.length
                    ? `${teddyRevealed.length}/${TEDDIES.length} teddies hugged. Keep going, Muttu ✨`
                    : "All teddies hugged! You're officially spoiled 🧸💖"}
              </motion.p>
            </AnimatePresence>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {TEDDIES.map((teddy, idx) => {
                const revealed = teddyRevealed.includes(idx);
                const isActive = activeTeddy === idx;
                const sparks = teddySparks.filter((s) => s.teddyIdx === idx);
                return (
                  <motion.button
                    key={idx}
                    type="button"
                    whileHover={
                      shouldReduceMotion || revealed
                        ? {}
                        : { scale: 1.06, rotate: idx % 2 === 0 ? -3 : 3 }
                    }
                    animate={
                      shouldReduceMotion
                        ? {}
                        : isActive
                          ? {
                              scale: [1, 1.18, 0.94, 1.08, 1],
                              rotate: [0, -12, 10, -6, 0],
                            }
                          : revealed
                            ? { scale: 1 }
                            : { y: [0, -5, 0] }
                    }
                    transition={
                      isActive
                        ? { duration: 0.7, ease: "easeOut" }
                        : revealed
                          ? { duration: 0.3 }
                          : { repeat: Infinity, duration: 2.2 + (idx % 3) * 0.25, ease: "easeInOut" }
                    }
                    className={`relative min-h-28 overflow-visible rounded-3xl border-2 p-3 shadow-lg transition sm:min-h-32 ${
                      revealed
                        ? `border-pink-300 bg-gradient-to-br ${teddy.glow} shadow-pink-200/80`
                        : "border-white/70 bg-white/85 hover:border-pink-200"
                    }`}
                    onClick={() => revealTeddy(idx)}
                  >
                    <AnimatePresence mode="wait">
                      {revealed ? (
                        <motion.span
                          key={`msg-${idx}`}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, scale: 0.4, rotateY: 90, filter: "blur(6px)" }
                          }
                          animate={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : isActive
                                ? { opacity: 1, scale: [1, 1.08, 1], rotateY: 0, filter: "blur(0px)" }
                                : { opacity: 1, scale: 1, rotateY: 0, filter: "blur(0px)" }
                          }
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={
                            isActive
                              ? { duration: 0.45, ease: "easeOut" }
                              : { type: "spring", stiffness: 260, damping: 18 }
                          }
                          className="relative z-10 block px-1 text-sm font-semibold leading-snug text-rose-800 sm:text-[0.95rem]"
                        >
                          {teddy.message}
                        </motion.span>
                      ) : (
                        <motion.span
                          key={`emoji-${idx}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, scale: 1.6, rotate: 25, filter: "blur(4px)" }
                          }
                          transition={{ duration: 0.28 }}
                          className="relative z-10 block text-4xl sm:text-5xl"
                        >
                          {teddy.emoji}
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {isActive && !shouldReduceMotion ? (
                      <motion.span
                        key={`ring-${idx}-${teddyBurstKey}`}
                        initial={{ opacity: 0.7, scale: 0.6 }}
                        animate={{ opacity: 0, scale: 2.1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="pointer-events-none absolute inset-0 z-0 rounded-3xl ring-4 ring-pink-300/70"
                      />
                    ) : null}

                    {sparks.map((spark) => (
                      <motion.span
                        key={spark.id}
                        initial={{ opacity: 0, x: 0, y: 0, scale: 0.3, rotate: 0 }}
                        animate={{
                          opacity: [0, 1, 1, 0],
                          x: spark.x,
                          y: spark.y - 18,
                          scale: [0.3, 1.25, 0.9],
                          rotate: spark.rotate,
                        }}
                        transition={{
                          duration: 0.95,
                          delay: spark.delay,
                          ease: "easeOut",
                        }}
                        className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-lg"
                      >
                        {spark.symbol}
                      </motion.span>
                    ))}
                  </motion.button>
                );
              })}
            </div>
          </section>
        );
      case 3:
        return (
          <section className="space-y-4 text-center">
            <h2 className="font-display text-4xl font-bold text-pink-700">Confession Room 💌</h2>
            {!letterOpened ? (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                animate={
                  shouldReduceMotion
                    ? {}
                    : { y: [0, -8, 0], rotate: [0, -1.5, 1.5, 0] }
                }
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                className="mx-auto flex w-full max-w-sm flex-col items-center gap-3 rounded-3xl border-2 border-rose-200 bg-gradient-to-br from-rose-100 via-white to-pink-100 p-8 shadow-xl"
                onClick={() => {
                  setLetterOpened(true);
                  setEasterCount((v) => v + 1);
                  spawnFireworks(10);
                  play();
                }}
              >
                <span className="text-6xl">✉️</span>
                <p className="font-display text-3xl text-rose-600">A letter for {activeNickname}</p>
                <p className="text-sm text-violet-600">Tap to open the envelope 💕</p>
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, rotateX: 18, scale: 0.96 }}
                animate={{ opacity: 1, rotateX: 0, scale: 1 }}
                className="relative overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-b from-white to-rose-50 p-6 text-left shadow-xl"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="text-sm text-rose-400">
                    Dear{" "}
                    <span className="font-semibold text-rose-600">{activeNickname}</span>,
                  </p>
                  <p className="text-xs text-violet-500">
                    Page {letterPage + 1}/{LETTER_PAGES.length}
                  </p>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={letterPage}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.28 }}
                  >
                    <h3 className="mb-2 font-display text-2xl text-pink-700">
                      {LETTER_PAGES[letterPage].title}
                    </h3>
                    <p className="whitespace-pre-line leading-relaxed text-violet-800">
                      {LETTER_PAGES[letterPage].body}
                    </p>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={letterPage === 0}
                    onClick={() => setLetterPage((v) => Math.max(0, v - 1))}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow disabled:opacity-40"
                  >
                    ← Back
                  </button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    animate={shouldReduceMotion ? {} : { scale: [1, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 1.4 }}
                    className="text-2xl"
                    onClick={() => {
                      setLetterHeart((v) => v + 1);
                      const id = Date.now();
                      setPopHearts((prev) => [...prev, { id, x: 45 + Math.random() * 10, y: 55 }]);
                      window.setTimeout(() => {
                        setPopHearts((prev) => prev.filter((item) => item.id !== id));
                      }, 700);
                      play();
                    }}
                  >
                    💗
                  </motion.button>
                  {letterPage < LETTER_PAGES.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setLetterPage((v) => v + 1);
                        play();
                      }}
                      className="rounded-full bg-pink-400 px-4 py-2 text-sm font-bold text-white shadow"
                    >
                      Keep reading →
                    </button>
                  ) : (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm font-semibold text-rose-500"
                    >
                      Forever rooting for you ❤️ {letterHeart > 0 ? `×${letterHeart}` : ""}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            )}
          </section>
        );
      case 4:
        return (
          <section className="space-y-4 text-center">
            <h2 className="font-display text-4xl font-bold text-pink-700">
              Cutuu Quiz 😌
            </h2>
            <div className="flex justify-center gap-2">
              {QUIZ_QUESTIONS.map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    scale: quizStep === i && !quizDone ? 1.2 : 1,
                    backgroundColor:
                      quizDone || i < quizStep ? "#fb7185" : quizStep === i ? "#c4b5fd" : "#ede9fe",
                  }}
                  className="h-2.5 w-8 rounded-full"
                />
              ))}
            </div>
            {!quizDone ? (
              <div className="rounded-3xl bg-white/90 p-5 shadow-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={quizStep}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                  >
                    <p className="font-semibold text-violet-800">{QUIZ_QUESTIONS[quizStep].q}</p>
                    <div className="mt-4 grid gap-2">
                      {QUIZ_QUESTIONS[quizStep].options.map((option, optionIndex) => {
                        const picked = pickedOption === optionIndex;
                        return (
                          <motion.button
                            key={`${option}-${optionIndex}`}
                            whileHover={{ scale: 1.02, x: 4 }}
                            whileTap={{ scale: 0.98 }}
                            animate={
                              picked
                                ? { scale: [1, 1.05, 1], backgroundColor: "#fecdd3" }
                                : {}
                            }
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            disabled={pickedOption !== null}
                            onClick={() => answerQuiz(optionIndex)}
                            className="rounded-xl bg-pink-100 px-3 py-3 font-medium text-pink-700 shadow-sm disabled:cursor-default"
                          >
                            {picked ? `✅ ${option}` : option}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>
                <AnimatePresence mode="wait">
                  {quizReaction ? (
                    <motion.p
                      key={`react-${quizFx}`}
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 text-sm font-semibold text-emerald-700"
                    >
                      {quizReaction}
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-3xl bg-gradient-to-br from-emerald-100 to-pink-100 p-6 shadow-lg"
              >
                <p className="font-display text-3xl font-bold text-emerald-700">Perfect score! 💯</p>
                <p className="mt-2 text-violet-700">
                  Sweet {activeNickname} officially passed the only quiz that matters.
                </p>
                <motion.div
                  animate={shouldReduceMotion ? {} : { rotate: [0, -8, 8, 0], scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="mt-3 text-4xl"
                >
                  🏆💖
                </motion.div>
              </motion.div>
            )}
          </section>
        );
      case 5:
        return (
          <section className="relative min-h-80 space-y-4 overflow-hidden text-center">
            <h2 className="font-display text-4xl font-bold text-pink-700">
              Impossible To Say No 😏
            </h2>
            <AnimatePresence mode="wait">
              <motion.p
                key={noQuestionStep}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="text-lg text-violet-700"
              >
                {NO_QUESTIONS[noQuestionStep]}
              </motion.p>
            </AnimatePresence>
            <div className="relative flex min-h-40 items-center justify-center gap-4 pt-6">
              <motion.button
                key={`yes-${yesPulse}`}
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        scale: 1 + Math.min(noStage, 8) * 0.04,
                        boxShadow: [
                          "0 10px 20px rgba(52,211,153,0.25)",
                          "0 14px 30px rgba(52,211,153,0.45)",
                          "0 10px 20px rgba(52,211,153,0.25)",
                        ],
                      }
                }
                transition={{ duration: 0.45, ease: "easeOut" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="z-20 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 px-8 py-4 text-lg font-bold text-white shadow-xl"
                onClick={() => {
                  spawnFireworks(14);
                  if (noQuestionStep < NO_QUESTIONS.length - 1) {
                    setNoQuestionStep((v) => v + 1);
                    setNoStage(0);
                    setNoPosition({ left: 0, top: 0, rotate: 0 });
                    setEasterMsg("Nice answer. One more impossible question...");
                    play();
                    return;
                  }
                  setEasterMsg("Correct answer detected. Hug protocol enabled.");
                  setEasterCount((v) => v + 3);
                  setNoQuestionStep(0);
                  setNoStage(0);
                  setNoPosition({ left: 0, top: 0, rotate: 0 });
                  nextChapter();
                  play();
                }}
              >
                YES{noStage > 3 ? "!!" : ""}
              </motion.button>
              <motion.button
                animate={noStage >= 9 ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.4 }}
                style={{
                  position: noStage === 0 ? "relative" : "absolute",
                  ...noButtonStyle,
                  transform: `${noButtonStyle.transform} scale(${noButtonStyle.scale})`,
                  opacity: noButtonStyle.opacity,
                }}
                onMouseEnter={advanceNoStage}
                onClick={advanceNoStage}
                className="z-20 rounded-full bg-rose-300 px-8 py-4 text-lg font-bold text-rose-800 shadow-xl transition"
              >
                {NO_STAGES[noStage]}
              </motion.button>
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={noStage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-violet-500"
              >
                {noStage === 0
                  ? "Both buttons look fair... for now 😈"
                  : noStage < 5
                    ? "The No button is getting nervous..."
                    : noStage < 9
                      ? "Chaos mode unlocked. Yes is winning."
                      : "Even No became Yes. Destiny. 💘"}
              </motion.p>
            </AnimatePresence>
          </section>
        );
      case 6:
        return (
          <section className="space-y-4 text-center">
            <h2 className="font-display text-4xl font-bold text-pink-700">
              Virtual Gift Unboxing 🎁
            </h2>
            <p className="text-sm text-violet-600">
              {giftOpened.length}/{GIFTS.length} gifts unwrapped
              {giftOpened.length === GIFTS.length ? " — treasure complete!" : ""}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {GIFTS.map((gift, i) => {
                const open = giftOpened.includes(i);
                const isActive = activeGift === i;
                return (
                  <motion.button
                    key={gift.title}
                    whileHover={{ scale: 1.03, y: -3 }}
                    animate={
                      shouldReduceMotion
                        ? {}
                        : isActive
                          ? { rotate: [0, -8, 8, -4, 0], scale: [1, 1.08, 1] }
                          : open
                            ? {}
                            : { y: [0, -5, 0] }
                    }
                    transition={
                      isActive
                        ? { duration: 0.55, ease: "easeOut" }
                        : { repeat: Infinity, duration: 2.3 + i * 0.15, ease: "easeInOut" }
                    }
                    className={`relative overflow-visible rounded-3xl border-2 p-5 text-left shadow-lg ${
                      open
                        ? `border-pink-300 bg-gradient-to-br ${gift.glow}`
                        : "border-white/80 bg-white/90"
                    }`}
                    onClick={() => openGift(i)}
                  >
                    <AnimatePresence mode="wait">
                      {open ? (
                        <motion.div
                          key="open"
                          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                          animate={{ opacity: 1, scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 220, damping: 16 }}
                        >
                          <span className="text-4xl">{gift.open}</span>
                          <p className="mt-2 font-bold text-rose-700">{gift.title}</p>
                          <p className="mt-1 text-sm text-violet-700">{gift.note}</p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="closed"
                          exit={{ opacity: 0, scale: 1.4, rotate: 12 }}
                          className="text-center"
                        >
                          <span className="text-5xl">{gift.closed}</span>
                          <p className="mt-2 text-sm font-semibold text-violet-700">
                            Tap to unwrap
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <SparkBurst sparks={giftSparks[i] ?? []} />
                  </motion.button>
                );
              })}
            </div>
          </section>
        );
      case 7:
        return (
          <section className="space-y-4">
            <h2 className="text-center font-display text-4xl font-bold text-pink-700">
              Mini Games 🎮
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-3xl bg-white/90 p-4 shadow-lg">
                <p className="font-semibold text-violet-800">Find Muttu</p>
                <p className="text-xs text-violet-600">Keep tapping until you find Muttu.</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <motion.button
                      key={i}
                      animate={
                        wrongPick === i
                          ? { x: [0, -6, 6, -4, 4, 0] }
                          : foundPick === i
                            ? { scale: [1, 1.2, 1], rotate: [0, -8, 8, 0] }
                            : { y: [0, -3, 0] }
                      }
                      transition={
                        wrongPick === i || foundPick === i
                          ? { duration: 0.35, ease: "easeOut" }
                          : { repeat: Infinity, duration: 2 + (i % 3) * 0.2, ease: "easeInOut" }
                      }
                      onClick={() => {
                        if (i === findTarget) {
                          setFindScore((v) => v + 1);
                          setEasterMsg("You found Muttu plushie!");
                          setEasterCount((v) => v + 1);
                          setFindFeedback("success");
                          setFoundPick(i);
                          setFindFx((v) => v + 1);
                          const id = Date.now();
                          setPopHearts((prev) => [...prev, { id, x: 46, y: 62 }]);
                          window.setTimeout(() => {
                            setPopHearts((prev) => prev.filter((item) => item.id !== id));
                            setFoundPick(null);
                            setFindTarget(Math.floor(Math.random() * 6));
                          }, 700);
                          play();
                        } else {
                          setWrongPick(i);
                          setFindFeedback("fail");
                          setFindFx((v) => v + 1);
                          window.setTimeout(() => setWrongPick(null), 250);
                          play();
                        }
                      }}
                      className={`rounded-xl p-3 text-2xl shadow-sm ${
                        foundPick === i ? "bg-emerald-100" : "bg-violet-100"
                      }`}
                    >
                      {foundPick === i ? "👑🧸" : "🧸"}
                    </motion.button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  {findFeedback === "success" ? (
                    <motion.p
                      key={`find-ok-${findFx}`}
                      initial={{ opacity: 0, y: 8, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mt-2 text-sm font-semibold text-emerald-700"
                    >
                      🎉 Muttu found! Bonus cuteness unlocked.
                    </motion.p>
                  ) : findFeedback === "fail" ? (
                    <motion.p
                      key={`find-fail-${findFx}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mt-2 text-sm font-semibold text-rose-700"
                    >
                      🙈 Not Muttu. Try another teddy!
                    </motion.p>
                  ) : null}
                </AnimatePresence>
                <div className="mt-2 flex items-center justify-between">
                  <button
                    className="rounded-lg bg-violet-200 px-3 py-1 text-sm text-violet-800"
                    onClick={() => {
                      setFindScore(0);
                      setFindFeedback("idle");
                      setFindTarget(Math.floor(Math.random() * 6));
                    }}
                  >
                    Reset
                  </button>
                  <p className="text-sm font-semibold text-violet-700">Score: {findScore}</p>
                </div>
              </article>

              <article className="rounded-3xl bg-white/90 p-4 shadow-lg">
                <p className="font-semibold text-violet-800">Pop The Hearts</p>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  className="mt-2 rounded-xl bg-gradient-to-r from-rose-300 to-pink-400 px-4 py-2 font-semibold text-white shadow"
                  onClick={() => {
                    setPopScore(0);
                    setPopTargets([]);
                    setPopTimer(12);
                    play();
                  }}
                >
                  {popGameActive ? `Popping... ${popTimer}s` : "Start Pop Rush 💗"}
                </motion.button>
                <div className="relative mt-3 h-40 overflow-hidden rounded-2xl bg-gradient-to-b from-rose-50 to-pink-100">
                  {popTargets.map((heart) => (
                    <motion.button
                      key={heart.id}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [0.6, 1.15, 1], opacity: 1, y: [8, 0] }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
                      className="absolute text-2xl"
                      onClick={() => {
                        setPopScore((v) => v + 1);
                        setPopTargets((prev) => prev.filter((item) => item.id !== heart.id));
                        const id = Date.now();
                        setPopHearts((prev) => [...prev, { id, x: heart.x, y: heart.y }]);
                        window.setTimeout(() => {
                          setPopHearts((prev) => prev.filter((item) => item.id !== id));
                        }, 600);
                        play();
                      }}
                    >
                      💗
                    </motion.button>
                  ))}
                  {!popGameActive && popScore > 0 ? (
                    <p className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-rose-600">
                      Round over! You popped {popScore} 💕
                    </p>
                  ) : null}
                </div>
                <p className="mt-2 text-sm font-semibold text-violet-700">
                  Popped: {popScore}
                  {popScore >= 15 ? " — heart ninja!" : ""}
                </p>
              </article>

              <article className="rounded-3xl bg-white/90 p-4 shadow-lg sm:col-span-2">
                <p className="font-semibold text-violet-800">Feed The Teddy</p>
                <p className="text-xs text-violet-600">Collect treats, then feed teddy until bliss.</p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-6">
                  <div className="text-center">
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      whileHover={{ scale: 1.05 }}
                      className="rounded-xl bg-pink-100 px-4 py-2 font-semibold text-pink-700 shadow"
                      onClick={() => {
                        setTreatStash((v) => v + 1);
                        setCollectFx((v) => v + 1);
                        play();
                      }}
                    >
                      Collect Treat ❤️
                    </motion.button>
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      className="ml-2 mt-2 rounded-xl bg-amber-100 px-4 py-2 font-semibold text-amber-700 shadow disabled:opacity-45"
                      disabled={treatStash === 0}
                      onClick={() => {
                        setTreatStash((v) => Math.max(v - 1, 0));
                        setFeedScore((v) => v + 1);
                        setFeedFx((v) => v + 1);
                        if (feedScore + 1 === 10) spawnFireworks(14);
                        play();
                      }}
                    >
                      Feed Teddy 🧸
                    </motion.button>
                    <p className="mt-2 text-sm text-violet-700">
                      Stash: {treatStash} • Fed: {feedScore}
                    </p>
                  </div>
                  <div className="relative min-w-40 text-center">
                    <motion.div
                      key={`teddy-${feedFx}`}
                      animate={
                        feedFx > 0
                          ? { scale: [1, 1.2, 1], rotate: [0, -6, 6, 0] }
                          : shouldReduceMotion
                            ? {}
                            : { y: [0, -6, 0] }
                      }
                      transition={
                        feedFx > 0
                          ? { duration: 0.45, ease: "easeOut" }
                          : { repeat: Infinity, duration: 2, ease: "easeInOut" }
                      }
                      className="text-5xl"
                    >
                      {feedMood.face}
                    </motion.div>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={feedMood.line}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="mt-2 text-sm font-semibold text-rose-600"
                      >
                        {feedMood.line}
                      </motion.p>
                    </AnimatePresence>
                    <div className="mx-auto mt-2 h-2 w-36 overflow-hidden rounded-full bg-rose-100">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-pink-400 to-rose-400"
                        animate={{ width: `${Math.min(feedScore, 10) * 10}%` }}
                        transition={{ type: "spring", stiffness: 120, damping: 18 }}
                      />
                    </div>
                  </div>
                </div>
                <AnimatePresence mode="wait">
                  {collectFx > feedFx ? (
                    <motion.p
                      key={`collect-${collectFx}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mt-2 text-center text-sm font-semibold text-pink-700"
                    >
                      ✨ Treat collected!
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </article>
            </div>
          </section>
        );
      case 8:
        return (
          <section className="space-y-4 text-center">
            <h2 className="font-display text-4xl font-bold text-pink-700">
              Secret Message Room 🔐
            </h2>
            <p className="text-violet-800">
              {secretUnlocked || chelloUnlocked
                ? "Unlocked! You are officially the cutest hacker."
                : "Hint: There was a very cute video of yours where a snapchat filter is applied to your face. What did you turn into?"}
            </p>
            <motion.div
              animate={
                secretShake > 0 && !chelloUnlocked
                  ? { x: [0, -8, 8, -6, 6, 0] }
                  : {}
              }
              transition={{ duration: 0.4 }}
              className={`rounded-3xl p-4 text-left shadow-lg ${
                chelloUnlocked
                  ? "bg-gradient-to-br from-emerald-50 to-pink-50"
                  : "bg-violet-50"
              }`}
            >
              <label
                htmlFor="secret-word"
                className="mb-2 block text-sm font-semibold text-violet-700"
              >
                Type the passcode to unlock the final page:
              </label>
              <input
                id="secret-word"
                type="text"
                value={secretInput}
                onChange={(event) => {
                  setSecretInput(event.target.value);
                  setSecretShake((v) => v + 1);
                }}
                placeholder="It was a food item 🌸"
                className="w-full rounded-xl border border-violet-200 bg-white px-3 py-3 text-violet-800 outline-none focus:border-pink-300"
              />
              <AnimatePresence mode="wait">
                <motion.p
                  key={secretHint}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-2 text-xs ${chelloUnlocked ? "text-emerald-700" : "text-violet-600"}`}
                >
                  {secretHint}
                </motion.p>
              </AnimatePresence>
            </motion.div>
            <motion.div
              animate={
                chelloUnlocked
                  ? { scale: [0.98, 1.02, 1], filter: ["blur(4px)", "blur(0px)"] }
                  : { filter: "blur(3px)" }
              }
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`rounded-3xl p-5 shadow-lg ${
                chelloUnlocked
                  ? "bg-gradient-to-br from-white to-rose-50"
                  : "bg-white/70"
              }`}
            >
              {chelloUnlocked ? (
                <>
                  <p className="font-display text-2xl text-rose-600">Secret unlocked ✨</p>
                  <p className="mt-2 font-semibold text-rose-700">
                    Hidden Message: You are my hot chai on tough days and my chocolate on fun days.
                  </p>
                  <p className="mt-2 text-sm text-violet-600">
                    Door open. Next surprise waiting for you, {activeNickname}.
                  </p>
                </>
              ) : (
                <p className="font-semibold text-violet-500">
                  🔒 Secret message is shy until the passcode is right...
                </p>
              )}
            </motion.div>
          </section>
        );
      default:
        return (
          <section className="space-y-5 text-center">
            <h2 className="font-display text-4xl font-bold text-pink-700">
              Final Grand Finale 🎆
            </h2>
            <div className="space-y-2 text-violet-800">
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
              >
                After all these pages...
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                After all these surprises...
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="font-semibold"
              >
                I have one final question...
              </motion.p>
            </div>
            <motion.article
              animate={shouldReduceMotion ? {} : { scale: [1, 1.02, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="rounded-3xl bg-gradient-to-br from-white via-rose-50 to-violet-50 p-6 shadow-xl"
            >
              <p className="font-display text-3xl font-bold text-rose-700 sm:text-4xl">
                Will you be my lucky charm forever? 🙈💕           
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {["YES", "ABSOLUTELY YES", "FOREVER YES"].map((answer, i) => (
                  <motion.button
                    key={answer}
                    whileHover={{ scale: 1.06, y: -3 }}
                    whileTap={{ scale: 0.96 }}
                    animate={
                      shouldReduceMotion
                        ? {}
                        : { y: [0, -4, 0] }
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 1.8 + i * 0.2,
                      ease: "easeInOut",
                    }}
                    onClick={triggerFinale}
                    className="rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-violet-400 px-6 py-3 font-bold text-white shadow-lg"
                  >
                    {answer}
                  </motion.button>
                ))}
              </div>
            </motion.article>
            <AnimatePresence>
              {showFinale ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="rounded-3xl bg-gradient-to-br from-emerald-100 via-pink-100 to-violet-100 p-6 shadow-xl"
                >
                  <p className="font-display text-3xl font-bold text-emerald-700">
                    Happiest ending unlocked ❤️
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={finaleLine}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="mt-2 text-violet-700"
                    >
                      {
                        [
                          `Thank you for being my ${activeNickname}.`,
                          "You are my soft place and my favourite chaos.",
                          "Unlimited hugs protocol: forever active.",
                          "I am very lucky to have you. 🧸💖",
                        ][finaleLine % 4]
                      }
                    </motion.p>
                  </AnimatePresence>
                  <motion.div
                    animate={shouldReduceMotion ? {} : { scale: [1, 1.15, 1], rotate: [0, -6, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="mt-3 text-4xl"
                  >
                    🧸💘✨
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </section>
        );
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-pink-100 via-violet-100 to-sky-100 px-4 py-6 text-slate-800">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(251,207,232,0.55),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(196,181,253,0.4),transparent_30%),radial-gradient(circle_at_50%_80%,rgba(254,205,211,0.45),transparent_40%)]" />

      {floatingIcons.map((icon) => (
        <motion.span
          key={icon.id}
          animate={shouldReduceMotion ? {} : { y: [0, -18, 0], rotate: [0, 8, -8, 0] }}
          transition={{ repeat: Infinity, duration: icon.duration, ease: "easeInOut" }}
          className="pointer-events-none absolute text-xl opacity-35"
          style={{ left: `${icon.left}%`, top: `${icon.top}%` }}
        >
          {icon.symbol}
        </motion.span>
      ))}

      {popHearts.map((heart) => (
        <motion.span
          key={heart.id}
          initial={{ scale: 0.2, opacity: 1, x: `${heart.x}vw`, y: `${heart.y}vh` }}
          animate={{ scale: 1.5, opacity: 0, y: `${heart.y - 12}vh` }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="pointer-events-none absolute z-40 text-3xl"
        >
          💗
        </motion.span>
      ))}

      {fireworks.map((item) => (
        <motion.span
          key={item.id}
          initial={{ opacity: 0, y: "88vh", x: `${item.left}vw`, scale: 0.6 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: "8vh",
            x: `${item.left + item.drift / 10}vw`,
            scale: [0.6, 1.25, 1],
          }}
          transition={{ duration: item.duration, ease: "easeOut" }}
          className="pointer-events-none absolute z-50 text-3xl"
        >
          {item.symbol}
        </motion.span>
      ))}

      <div className="relative z-10 mx-auto max-w-4xl">
        <header className="mb-5 flex items-center justify-between gap-3 rounded-2xl bg-white/70 p-3 shadow-md backdrop-blur">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-pink-600">For Muttu 💖</p>
            <p className="truncate text-xs text-violet-700">
              Easter Eggs found: {easterCount} / 15+ • {easterMsg}
            </p>
          </div>
          <motion.span
            animate={shouldReduceMotion ? {} : { scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="shrink-0 rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700"
          >
            Soft mode 🌙
          </motion.span>
        </header>

        {started && !loading ? (
          <div className="mb-4 flex items-center gap-1.5 overflow-x-auto pb-1">
            {CHAPTERS.map((item, i) => (
              <motion.div
                key={item.id}
                animate={{
                  scale: chapter === i ? 1.05 : 1,
                  opacity: chapter === i ? 1 : i < chapter ? 0.85 : 0.45,
                }}
                className={`h-2 rounded-full transition-all ${
                  chapter === i ? "w-8 bg-pink-400" : i < chapter ? "w-4 bg-rose-300" : "w-3 bg-violet-200"
                }`}
                title={item.title}
              />
            ))}
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.section
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[65vh] flex-col items-center justify-center gap-4 text-center"
            >
              <motion.div
                animate={shouldReduceMotion ? {} : { y: [0, -14, 0], rotate: [0, -6, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                className="text-7xl"
              >
                🧸💝
              </motion.div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={loadingLine}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="text-lg font-semibold text-violet-700"
                >
                  {LOADING_LINES[loadingLine]}
                </motion.p>
              </AnimatePresence>
              <div className="h-2 w-48 overflow-hidden rounded-full bg-violet-100">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-pink-400 to-violet-400"
                  initial={{ width: "8%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2.1, ease: "easeInOut" }}
                />
              </div>
            </motion.section>
          ) : (
            <motion.section
              key={`${chapter}-${started}`}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={{ duration: 0.28 }}
              className="rounded-3xl border border-pink-200 bg-gradient-to-b from-white/85 to-rose-50/75 p-5 shadow-xl backdrop-blur sm:p-8"
            >
              {started ? (
                <div className="mb-5 rounded-2xl bg-violet-50/90 p-3 text-center">
                  <p className="text-sm font-semibold text-violet-700">
                    Chapter {chapter + 1}: {CHAPTERS[chapter].title}
                  </p>
                  <p className="text-xs text-violet-500">{CHAPTERS[chapter].subtitle}</p>
                </div>
              ) : null}
              {chapterContent()}
            </motion.section>
          )}
        </AnimatePresence>

        {!loading && started ? (
          <nav className="mt-5 flex items-center justify-between gap-3">
            <motion.button
              whileHover={{ scale: 1.03, x: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={prevChapter}
              disabled={chapter === 0}
              className="rounded-full bg-white/80 px-5 py-2 font-semibold text-violet-700 shadow disabled:opacity-40"
            >
              ← Back
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04, x: 2 }}
              whileTap={{ scale: 0.97 }}
              onClick={nextChapter}
              disabled={chapter >= CHAPTERS.length - 1 || (chapter === 8 && !chelloUnlocked)}
              className="rounded-full bg-gradient-to-r from-pink-400 to-rose-400 px-6 py-2 font-bold text-white shadow-lg disabled:opacity-40"
            >
              {chapter === 8 && !chelloUnlocked ? "Unlock to continue 🔐" : "Next Surprise →"}
            </motion.button>
          </nav>
        ) : null}
      </div>
    </main>
  );
}
