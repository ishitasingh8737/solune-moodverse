import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  Heart,
  LogOut,
  MessageCircle,
  Moon,
  Music2,
  PenLine,
  Send,
  Share2,
  UserRound,
  Wind,
  X,
} from "lucide-react";

import { supabase } from "./supabase";
import AuthModal from "./AuthModal";

/* =========================================================
   SOLUNE — MOODS
   ========================================================= */

const moods = [
  {
    name: "Happy",
    icon: "☀️",
    colors: ["#FFF1A8", "#F6B94F", "#EF7845"],
    text: "#5C411E",
    visual: "sunshine · daisies · summer",
    message:
      "let yourself enjoy this. you don't have to make a good moment smaller.",
    prompt: "okay, tell me what made today feel good ✦",
    things: [
      "save one tiny memory from today",
      "play a song that makes this moment better",
      "tell someone you're glad they're here",
      "take a photo without worrying if it's perfect",
      "let yourself enjoy this without waiting for something to go wrong",
    ],
  },

  {
    name: "Calm",
    icon: "🫧",
    colors: ["#E7EEE0", "#A7C0A9", "#C6DDE0"],
    text: "#40534A",
    visual: "linen · water · open windows",
    message:
      "nothing needs to happen right now. stay here for a little while.",
    prompt: "what feels quiet inside you right now?",
    things: [
      "make something warm to drink",
      "open a window for a minute",
      "listen to the quietest song you know",
      "stretch without turning it into a workout",
      "do absolutely nothing for five minutes",
    ],
  },

  {
    name: "Sad",
    icon: "🌙",
    colors: ["#111D35", "#354F71", "#8DA1B7"],
    text: "#F1F4F6",
    visual: "rain · moonlight · blue hour",
    message:
      "you don't have to turn this feeling into a lesson. you can simply feel it.",
    prompt: "you don't have to make it sound okay. what's hurting?",
    things: [
      "put on one comforting song",
      "drink some water",
      "wrap yourself in something warm",
      "write one sentence without fixing it",
      "let today be a softer day",
    ],
  },

  {
    name: "Heartbroken",
    icon: "🥀",
    colors: ["#3C1719", "#793C37", "#C7A678"],
    text: "#F8EAD7",
    visual: "dried roses · letters · old poetry",
    message:
      "missing something doesn't mean you were wrong to let it matter.",
    prompt:
      "what do you wish you could say without actually sending it?",
    things: [
      "write the message without sending it",
      "put away one thing that keeps reopening the wound",
      "listen to something that understands",
      "don't check their page for the next hour",
      "remember that missing them and choosing yourself can coexist",
    ],
  },

  {
    name: "Anxious",
    icon: "🦋",
    colors: ["#E1E6F7", "#A7BAE2", "#CBC6DA"],
    text: "#414C69",
    visual: "butterflies · mist · slow breathing",
    message:
      "you don't need to solve the whole future from where you're standing.",
    prompt: "what thought keeps coming back?",
    things: [
      "name five things you can see",
      "put both feet on the floor",
      "take one slow breath",
      "write down the next single task",
      "remind yourself what is actually happening right now",
    ],
  },

  {
    name: "Loved",
    icon: "🌷",
    colors: ["#FFE1C7", "#EF9876", "#F4D3A6"],
    text: "#713E31",
    visual: "tulips · apricot light · handwritten notes",
    message:
      "how lovely that somewhere in this enormous world, you are someone's soft place.",
    prompt: "who or what is making you feel held today?",
    things: [
      "send a tiny thank-you",
      "save something they said",
      "take a photo of this season of your life",
      "write what you love about this feeling",
      "let yourself receive love without questioning it",
    ],
  },

  {
    name: "Dreamy",
    icon: "☁️",
    colors: ["#E9E2FF", "#A9C9EF", "#F6EEFB"],
    text: "#514D6C",
    visual: "clouds · moon · floating light",
    message:
      "you are allowed to live in the clouds for a little while.",
    prompt: "where did your mind wander off to?",
    things: [
      "put headphones on",
      "write down the strange idea",
      "look at the sky",
      "make a tiny moodboard",
      "let your imagination be useful for nothing",
    ],
  },

  {
    name: "Nostalgic",
    icon: "📷",
    colors: ["#DDC49D", "#98704C", "#584437"],
    text: "#3D2D23",
    visual: "film · polaroids · september",
    message:
      "some memories feel like places we can almost return to.",
    prompt: "what memory found you today?",
    things: [
      "play an old favourite song",
      "look at one old photo",
      "write what you remember most clearly",
      "message someone from that chapter if it feels right",
      "let the memory stay a memory without needing to recreate it",
    ],
  },

  {
    name: "Angry",
    icon: "⚡",
    colors: ["#161313", "#9D1E1E", "#EF6830"],
    text: "#FFF2E8",
    visual: "grunge · scarlet · torn paper",
    message:
      "you're allowed to feel it. let's give it somewhere to go.",
    prompt: "say it exactly how it feels. no polishing.",
    things: [
      "write it without sending it",
      "walk somewhere for ten minutes",
      "put on something loud",
      "unclench your jaw and shoulders",
      "decide what actually deserves a response",
    ],
  },

  {
    name: "Lonely",
    icon: "🌿",
    colors: ["#132C28", "#31564E", "#82958C"],
    text: "#EEF2EC",
    visual: "forest · distant lights · quiet night",
    message:
      "stay for a bit. you don't have to fill the silence right away.",
    prompt: "what has tonight felt like for you?",
    things: [
      "sit somewhere other than your bed",
      "send one low-pressure message",
      "play voices in the background",
      "make yourself something small",
      "remember that being alone tonight is not the same as being alone forever",
    ],
  },

  {
    name: "Excited",
    icon: "🪩",
    colors: ["#4311A8", "#C7FF38", "#2467FF"],
    text: "#FFFFFF",
    visual: "chrome · neon · flash photography",
    message:
      "okayyy, something good is happening. keep this feeling somewhere safe.",
    prompt: "tell me everything. what happened?? ✦",
    things: [
      "write down exactly how this feels",
      "put on your loudest good-mood song",
      "tell someone who will match your energy",
      "take a ridiculous happy photo",
      "celebrate before immediately chasing the next thing",
    ],
  },

  {
    name: "Tired",
    icon: "💤",
    colors: ["#17223C", "#536884", "#E2B96E"],
    text: "#F5EFE5",
    visual: "bedroom · lamp glow · midnight",
    message:
      "you've done enough for this moment. rest doesn't need to be earned.",
    prompt: "what has been taking the most energy from you?",
    things: [
      "lower the brightness",
      "drink water",
      "put tomorrow's problem on tomorrow's list",
      "change into something comfortable",
      "rest without negotiating with yourself",
    ],
  },

  {
    name: "Lost",
    icon: "🍂",
    colors: ["#A5A07D", "#6E795E", "#C8AD86"],
    text: "#35392F",
    visual: "fog · maps · forest paths",
    message:
      "not knowing where you're going doesn't mean you're going nowhere.",
    prompt: "what part feels the most unclear?",
    things: [
      "write what you do know",
      "choose only the next step",
      "go outside for ten minutes",
      "stop comparing your map to someone else's",
      "allow the answer to arrive slowly",
    ],
  },

  {
    name: "Overwhelmed",
    icon: "🌧️",
    colors: ["#DCE4E7", "#667F91", "#9AADB5"],
    text: "#304752",
    visual: "storm glass · rain · blurred light",
    message:
      "you don't have to figure everything out tonight. one little thing at a time.",
    prompt: "which thing is shouting the loudest right now?",
    things: [
      "write everything down",
      "circle only one thing",
      "put your phone down for five minutes",
      "take one slow breath",
      "make the next step embarrassingly small",
    ],
  },

  {
    name: "Insecure",
    icon: "💜",
    colors: ["#D8C9DF", "#A8939F", "#E7DDD2"],
    text: "#584855",
    visual: "mirrors · pearl · delicate shadows",
    message:
      "you don't have to become someone else to be worthy of taking up space.",
    prompt: "what are you being hardest on yourself about?",
    things: [
      "stop looking at the comparison for a while",
      "name one thing your body lets you experience",
      "wear something that feels like you",
      "write what you'd say to a friend feeling this way",
      "remember you see yourself from much closer than everyone else does",
    ],
  },

  {
    name: "Hopeful",
    icon: "🌱",
    colors: ["#DCE9B8", "#EFB94F", "#8FC4B4"],
    text: "#41583C",
    visual: "sprouts · sunrise · horizon",
    message:
      "maybe something beautiful is already making its way toward you.",
    prompt: "what are you quietly hoping for?",
    things: [
      "write the thing you're hoping for",
      "do one tiny thing that moves toward it",
      "look for evidence that things can change",
      "save this feeling for a harder day",
      "leave some room for surprise",
    ],
  },

  {
    name: "Empty",
    icon: "🖤",
    colors: ["#101010", "#353535", "#E8E8E8"],
    text: "#EEEEEE",
    visual: "silence · graphite · negative space",
    message:
      "you don't have to force yourself to feel something. being here is enough.",
    prompt:
      "we don't have to fill the silence. want to tell me what today was like?",
    things: [
      "drink some water",
      "change rooms",
      "put something familiar on",
      "don't demand a feeling from yourself",
      "do one small physical thing like washing your face",
    ],
  },

  {
    name: "Confident",
    icon: "🎀",
    colors: ["#F4F0E7", "#BA122B", "#121212"],
    text: "#191919",
    visual: "editorial · cherry red · flash",
    message:
      "take up the room. you were never meant to make yourself smaller.",
    prompt:
      "okay main character, what's making you feel like this?",
    things: [
      "wear the thing",
      "send the application",
      "take the picture",
      "say what you actually think",
      "don't shrink the win when you tell someone",
    ],
  },

  {
    name: "Grateful",
    icon: "🌸",
    colors: ["#E8C89B", "#C76E45", "#F0D26D"],
    text: "#67432E",
    visual: "pressed flowers · terracotta · scrapbook",
    message:
      "look around. some of the things you once wished for are already here.",
    prompt:
      "what tiny thing are you glad existed today?",
    things: [
      "write three ordinary things you loved",
      "tell someone you appreciate them",
      "take a picture of something mundane",
      "remember a wish that became normal life",
      "stay with the feeling for ten more seconds",
    ],
  },

  {
    name: "Motivated",
    icon: "✨",
    colors: ["#F4F0DC", "#214F9C", "#EF7D32"],
    text: "#173968",
    visual: "cobalt · bold type · morning energy",
    message:
      "start before you're completely ready. momentum will meet you there.",
    prompt: "what are we getting done?",
    things: [
      "choose the first 15-minute task",
      "put your phone away",
      "open the document",
      "start badly instead of waiting perfectly",
      "stop planning when it's time to move",
    ],
  },

  {
    name: "Cozy",
    icon: "🕯️",
    colors: ["#3D291F", "#A46D42", "#E0A85F"],
    text: "#FFF1DC",
    visual: "coffee · candles · books · rain",
    message:
      "the world can wait outside for a while.",
    prompt:
      "what would make tonight feel even softer?",
    things: [
      "make something warm",
      "turn off the big light",
      "put on rain sounds",
      "read something familiar",
      "let tonight be small",
    ],
  },

  {
    name: "Curious",
    icon: "🪐",
    colors: ["#12163D", "#6638A3", "#20B7B5"],
    text: "#F3F0FF",
    visual: "space · ultraviolet · strange ideas",
    message:
      "follow the thing that makes you wonder what happens next.",
    prompt:
      "what rabbit hole are we going down today?",
    things: [
      "look up the strange question",
      "save the idea",
      "read about something completely unrelated",
      "ask why one more time",
      "make something just to see what happens",
    ],
  },

  {
    name: "Romantic",
    icon: "💌",
    colors: ["#33152E", "#8B5673", "#D8BD83"],
    text: "#FFF2E7",
    visual: "plum · champagne · candlelight",
    message:
      "maybe ordinary life deserves to be romanticised a little.",
    prompt:
      "what feels beautiful to you right now?",
    things: [
      "play the song",
      "light the candle",
      "wear perfume for no reason",
      "write the tiny love note",
      "make an ordinary evening feel intentional",
    ],
  },

  {
    name: "Free",
    icon: "🌊",
    colors: ["#D9F0E9", "#158DA5", "#E7D6AD"],
    text: "#205F69",
    visual: "ocean · linen · endless sky",
    message:
      "you don't have to know where you're going to enjoy the open road.",
    prompt:
      "what do you wish you could drop everything and do?",
    things: [
      "go somewhere without a productivity goal",
      "put your phone away",
      "play music with the window open",
      "take a different route",
      "let yourself change your mind",
    ],
  },
];

/* =========================================================
   MAIN APP
   ========================================================= */

export default function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [previewMood, setPreviewMood] = useState(null);

  const [finderOpen, setFinderOpen] = useState(false);
  const [spaceOpen, setSpaceOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const [user, setUser] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);

  const preview = previewMood || {
    colors: ["#D8DFC7", "#91AA72", "#EEE2C5"],
  };

  /* =======================================================
     SUPABASE SESSION
     ======================================================= */

  useEffect(() => {
    let mounted = true;

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!mounted) return;

        if (error) {
          console.error(
            "Session error:",
            error
          );
        }

        setUser(
          data.session?.user ??
            null
        );

        setSessionLoading(false);
      });

    const {
      data: {
        subscription,
      },
    } =
      supabase.auth.onAuthStateChange(
        (_event, session) => {
          if (!mounted) return;

          setUser(
            session?.user ??
              null
          );

          setSessionLoading(false);
        }
      );

    return () => {
      mounted = false;

      subscription.unsubscribe();
    };
  }, []);

  /* =======================================================
     MOOD WORLD
     ======================================================= */

  if (selectedMood) {
    return (
      <>
        <style>{styles}</style>

        <MoodWorld
          mood={selectedMood}
          user={user}
          onNeedAuth={() =>
            setAuthOpen(true)
          }
          onBack={() =>
            setSelectedMood(null)
          }
        />

        <AnimatePresence>
          {authOpen && (
            <AuthModal
              onClose={() =>
                setAuthOpen(false)
              }
            />
          )}
        </AnimatePresence>
      </>
    );
  }

  /* =======================================================
     HOME
     ======================================================= */

  return (
    <>
      <style>{styles}</style>

      <main
        className="solune"
        style={{
          "--preview1":
            preview.colors[0],

          "--preview2":
            preview.colors[1],

          "--preview3":
            preview.colors[2],
        }}
      >
        <div className="grain" />

        <nav className="navigation">
          <button
            className="logo"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior:
                  "smooth",
              })
            }
          >
            solune.
          </button>

          <div className="nav-links">
            <a href="#feelings">
              feelings
            </a>

            <button
              className="account-nav"
              disabled={
                sessionLoading
              }
              onClick={() => {
                if (user) {
                  setSpaceOpen(
                    true
                  );
                } else {
                  setAuthOpen(
                    true
                  );
                }
              }}
            >
              <UserRound
                size={13}
                strokeWidth={1.3}
              />

              {sessionLoading
                ? "..."
                : user
                ? "my space"
                : "log in"}
            </button>

            <Moon
              size={15}
              strokeWidth={1.3}
            />
          </div>
        </nav>

        <section className="hero">
          <WindowScene />

          <motion.div
            className="hero-content"
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
          >
            <span className="hero-moon">
              ☾
            </span>

            <p className="overline">
              A LITTLE CORNER OF THE
              UNIVERSE
            </p>

            <h1>solune.</h1>

            <p className="hero-question">
              how are you, really?
            </p>

            <p className="handwriting">
              a little space for
              whatever today is.
            </p>

            <FloatingMoods
              setPreviewMood={
                setPreviewMood
              }
              setSelectedMood={
                setSelectedMood
              }
            />

            <a
              className="explore"
              href="#feelings"
            >
              explore all feelings

              <ChevronDown
                size={14}
              />
            </a>
          </motion.div>
        </section>

        <section
          className="feelings"
          id="feelings"
        >
          <div className="section-heading">
            <p>
              01 — YOUR INNER
              WEATHER
            </p>

            <h2>
              what does today feel
              like?
            </h2>

            <span>
              hover around. take
              your time. choose
              whatever feels
              closest.
            </span>
          </div>

          <div className="mood-grid">
            {moods.map(
              (mood, index) => (
                <motion.button
                  key={
                    mood.name
                  }
                  className="mood-card"
                  style={{
                    "--m1":
                      mood
                        .colors[0],

                    "--m2":
                      mood
                        .colors[1],

                    "--m3":
                      mood
                        .colors[2],

                    "--mt":
                      mood.text,
                  }}
                  onMouseEnter={() =>
                    setPreviewMood(
                      mood
                    )
                  }
                  onMouseLeave={() =>
                    setPreviewMood(
                      null
                    )
                  }
                  onClick={() =>
                    setSelectedMood(
                      mood
                    )
                  }
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay:
                      (index %
                        4) *
                      0.04,
                  }}
                  whileHover={{
                    y: -7,
                  }}
                >
                  <span className="number">
                    {String(
                      index +
                        1
                    ).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <span className="mood-icon">
                    {
                      mood.icon
                    }
                  </span>

                  <strong>
                    {mood.name.toLowerCase()}
                  </strong>

                  <p>
                    {
                      mood.visual
                    }
                  </p>

                  <small>
                    enter ↗
                  </small>
                </motion.button>
              )
            )}
          </div>

          <div className="unknown">
            <p>
              can't quite name it?
            </p>

            <button
              onClick={() =>
                setFinderOpen(
                  true
                )
              }
            >
              i don't know what i'm
              feeling
            </button>
          </div>

          <footer>
            <Moon
              size={15}
              strokeWidth={1.2}
            />

            <p>
              there's room here for
              whatever you're
              feeling.
            </p>

            <small>
              solune · made for the
              in-between moments
            </small>
          </footer>
        </section>

        <AnimatePresence>
          {finderOpen && (
            <FeelingFinder
              onClose={() =>
                setFinderOpen(
                  false
                )
              }
              onSelect={(
                mood
              ) => {
                setFinderOpen(
                  false
                );

                setSelectedMood(
                  mood
                );
              }}
            />
          )}

          {spaceOpen &&
            user && (
              <MySpace
                user={user}
                onClose={() =>
                  setSpaceOpen(
                    false
                  )
                }
              />
            )}

          {authOpen && (
            <AuthModal
              onClose={() =>
                setAuthOpen(
                  false
                )
              }
            />
          )}
        </AnimatePresence>
      </main>
    </>
  );
}

/* =========================================================
   WINDOW SCENE
   ========================================================= */

function WindowScene() {
  return (
    <div className="window-scene">
      <div className="sky" />

      <div className="far-trees" />

      <div className="meadow" />

      <div className="sunbeam" />

      <motion.div
        className="curtain left-curtain"
        animate={{
          rotate: [
            -2,
            1,
            -2,
          ],

          x: [
            0,
            5,
            0,
          ],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="curtain right-curtain"
        animate={{
          rotate: [
            2,
            -1,
            2,
          ],

          x: [
            0,
            -5,
            0,
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="frame frame-left" />

      <div className="frame frame-right" />

      <div className="frame frame-top" />

      <motion.div
        className="flowers"
        animate={{
          y: [
            0,
            -4,
            0,
          ],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
      >
        ❀　✿　❁　✿　❀
      </motion.div>
    </div>
  );
}

/* =========================================================
   FLOATING MOODS
   ========================================================= */

function FloatingMoods({
  setPreviewMood,
  setSelectedMood,
}) {
  const featured = [
    moods[6],
    moods[0],
    moods[9],
    moods[4],
    moods[15],
    moods[20],
    moods[2],
    moods[7],
  ];

  return (
    <div className="floating-moods">
      {featured.map(
        (mood, index) => (
          <motion.button
            key={mood.name}
            className={`floating-mood float-${index}`}
            onMouseEnter={() =>
              setPreviewMood(
                mood
              )
            }
            onMouseLeave={() =>
              setPreviewMood(
                null
              )
            }
            onClick={() =>
              setSelectedMood(
                mood
              )
            }
            animate={{
              y: [
                0,
                index % 2 ===
                0
                  ? -8
                  : 8,
                0,
              ],
            }}
            transition={{
              duration:
                4 +
                index *
                  0.4,

              repeat:
                Infinity,

              ease:
                "easeInOut",
            }}
          >
            {mood.icon}{" "}
            {mood.name.toLowerCase()}
          </motion.button>
        )
      )}
    </div>
  );
}

/* =========================================================
   MOOD WORLD
   ========================================================= */

function MoodWorld({
  mood,
  user,
  onNeedAuth,
  onBack,
}) {
  const [panel, setPanel] =
    useState(null);

  return (
    <motion.main
      className={`world world-${mood.name.toLowerCase()}`}
      style={{
        "--c1":
          mood.colors[0],

        "--c2":
          mood.colors[1],

        "--c3":
          mood.colors[2],

        "--text":
          mood.text,
      }}
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        duration: 0.7,
      }}
    >
      <div className="world-grain" />

      <div className="world-glow glow-one" />

      <div className="world-glow glow-two" />

      <nav className="world-nav">
        <button onClick={onBack}>
          <ArrowLeft
            size={15}
          />

          feelings
        </button>

        <span>solune.</span>

        <p>
          {mood.icon}{" "}
          {mood.name.toLowerCase()}
        </p>
      </nav>

      <section className="world-hero">
        <motion.div
          initial={{
            opacity: 0,
            y: 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
          }}
        >
          <span className="world-icon">
            {mood.icon}
          </span>

          <p className="world-label">
            RIGHT NOW, YOU'RE
            FEELING
          </p>

          <h2>
            {mood.name.toLowerCase()}.
          </h2>

          <blockquote>
            “{mood.message}”
          </blockquote>

          <p className="world-vibe">
            {mood.visual}
          </p>
        </motion.div>
      </section>

      <section className="stay">
        <p className="stay-title">
          STAY HERE FOR A LITTLE
          WHILE
        </p>

        <div className="features">
          <Feature
            icon={
              <Music2 />
            }
            title="listen"
            description="a soundtrack for right now"
            onClick={() =>
              setPanel(
                "listen"
              )
            }
          />

          <Feature
            icon={
              <MessageCircle />
            }
            title="talk"
            description="someone's here"
            onClick={() =>
              setPanel(
                "talk"
              )
            }
          />

          <Feature
            icon={<Wind />}
            title="breathe"
            description="take one quiet minute"
            onClick={() =>
              setPanel(
                "breathe"
              )
            }
          />

          <Feature
            icon={
              <PenLine />
            }
            title="write"
            description={
              user
                ? "save it to your space"
                : "leave something here"
            }
            onClick={() => {
              if (!user) {
                onNeedAuth();
                return;
              }

              setPanel(
                "write"
              );
            }}
          />

          <Feature
            icon={<Heart />}
            title="little things"
            description="something gentle for now"
            onClick={() =>
              setPanel(
                "things"
              )
            }
          />

          <Feature
            icon={
              <Share2 />
            }
            title="capture"
            description="keep this atmosphere"
            onClick={() =>
              setPanel(
                "capture"
              )
            }
          />
        </div>
      </section>

      <AnimatePresence>
        {panel && (
          <Panel
            mood={mood}
            user={user}
            type={panel}
            close={() =>
              setPanel(null)
            }
          />
        )}
      </AnimatePresence>
    </motion.main>
  );
}

function Feature({
  icon,
  title,
  description,
  onClick,
}) {
  return (
    <motion.button
      className="feature"
      onClick={onClick}
      whileHover={{
        y: -6,
      }}
      whileTap={{
        scale: 0.98,
      }}
    >
      <span className="feature-icon">
        {icon}
      </span>

      <h3>{title}</h3>

      <p>
        {description}
      </p>

      <small>↗</small>
    </motion.button>
  );
}

/* =========================================================
   PANEL
   ========================================================= */

function Panel({
  mood,
  user,
  type,
  close,
}) {
  return (
    <motion.div
      className="backdrop"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      onClick={close}
    >
      <motion.section
        className={`panel panel-${type}`}
        initial={{
          y: 60,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        exit={{
          y: 60,
          opacity: 0,
        }}
        onClick={(
          event
        ) =>
          event.stopPropagation()
        }
      >
        <button
          className="close"
          onClick={close}
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {type ===
          "listen" && (
          <Listen
            mood={mood}
          />
        )}

        {type ===
          "talk" && (
          <Talk
            mood={mood}
          />
        )}

        {type ===
          "breathe" && (
          <Breathe />
        )}

        {type ===
          "write" &&
          user && (
            <Journal
              mood={mood}
              user={user}
            />
          )}

        {type ===
          "things" && (
          <LittleThings
            mood={mood}
          />
        )}

        {type ===
          "capture" && (
          <Capture
            mood={mood}
          />
        )}
      </motion.section>
    </motion.div>
  );
}

/* =========================================================
   LISTEN
   ========================================================= */

function Listen({ mood }) {
  const query =
    encodeURIComponent(
      `${mood.name} aesthetic playlist`
    );

  return (
    <>
      <p className="panel-label">
        LISTEN
      </p>

      <h3 className="panel-title">
        soundtrack for{" "}
        {mood.name.toLowerCase()}.
      </h3>

      <p className="panel-description">
        something that sounds
        like {mood.visual}.
      </p>

      <div className="playlist">
        <div>
          <span>01</span>

          <section>
            <strong>
              songs for this
              exact feeling
            </strong>

            <small>
              solune mood mix
            </small>
          </section>
        </div>

        <div>
          <span>02</span>

          <section>
            <strong>
              {mood.visual}
            </strong>

            <small>
              atmospheric
              selection
            </small>
          </section>
        </div>

        <div>
          <span>03</span>

          <section>
            <strong>
              stay here awhile
            </strong>

            <small>
              late night mix
            </small>
          </section>
        </div>
      </div>

      <a
        className="primary"
        href={`https://open.spotify.com/search/${query}`}
        target="_blank"
        rel="noreferrer"
      >
        <Music2
          size={15}
        />

        open in Spotify ↗
      </a>
    </>
  );
}

/* =========================================================
   TALK — GEMINI
   ========================================================= */

function Talk({ mood }) {
  const [
    messages,
    setMessages,
  ] = useState([
    {
      from: "solune",
      text: mood.prompt,
    },
  ]);

  const [input, setInput] =
    useState("");

  const [
    thinking,
    setThinking,
  ] = useState(false);

  const send = async () => {
    const clean =
      input.trim();

    if (
      !clean ||
      thinking
    ) {
      return;
    }

    const userMessage = {
      from: "you",
      text: clean,
    };

    const conversation = [
      ...messages,
      userMessage,
    ];

    setMessages(
      conversation
    );

    setInput("");

    setThinking(true);

    try {
      const response =
        await fetch(
          "/api/chat",
          {
            method:
              "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body:
              JSON.stringify(
                {
                  mood:
                    mood.name,

                  messages:
                    conversation,
                }
              ),
          }
        );

      const data =
        await response.json();

      if (
        !response.ok
      ) {
        throw new Error(
          data.error ||
            "Solune could not respond."
        );
      }

      setMessages(
        (old) => [
          ...old,
          {
            from:
              "solune",

            text:
              data.reply,
          },
        ]
      );
    } catch (error) {
      console.error(
        "Solune AI:",
        error
      );

      setMessages(
        (old) => [
          ...old,
          {
            from:
              "solune",

            text:
              "something went quiet on my side for a moment. try sending that again? ☾",
          },
        ]
      );
    } finally {
      setThinking(false);
    }
  };

  const keyboard = (
    event
  ) => {
    if (
      event.key ===
        "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();

      send();
    }
  };

  return (
    <>
      <p className="panel-label">
        TALK
      </p>

      <h3 className="panel-title">
        someone's here.
      </h3>

      <p className="panel-description">
        say it however it comes
        out. it doesn't have to
        sound organised.
      </p>

      <div className="chat">
        {messages.map(
          (
            message,
            index
          ) => (
            <motion.div
              key={`${message.from}-${index}`}
              className={`message ${
                message.from ===
                "solune"
                  ? "solune-message"
                  : "you"
              }`}
              initial={{
                opacity: 0,
                y: 7,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
            >
              <span>
                {message.from ===
                "solune"
                  ? "solune ✦"
                  : "you"}
              </span>

              <p>
                {
                  message.text
                }
              </p>
            </motion.div>
          )
        )}

        {thinking && (
          <motion.div
            className="message solune-message"
            initial={{
              opacity: 0,
              y: 7,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
          >
            <span>
              solune ✦
            </span>

            <p className="thinking">
              thinking

              <motion.span
                animate={{
                  opacity: [
                    0.2,
                    1,
                    0.2,
                  ],
                }}
                transition={{
                  duration:
                    1.1,

                  repeat:
                    Infinity,
                }}
              >
                {" "}
                · · ·
              </motion.span>
            </p>
          </motion.div>
        )}
      </div>

      <div className="chat-box">
        <textarea
          value={input}
          onChange={(
            event
          ) =>
            setInput(
              event.target
                .value
            )
          }
          onKeyDown={
            keyboard
          }
          placeholder={
            thinking
              ? "solune is thinking..."
              : "say whatever is on your mind..."
          }
          disabled={
            thinking
          }
        />

        <button
          onClick={send}
          disabled={
            !input.trim() ||
            thinking
          }
          aria-label="Send message"
        >
          <Send
            size={16}
          />
        </button>
      </div>

      <small className="mood-chat">
        {mood.icon} talking
        from your{" "}
        {mood.name.toLowerCase()}{" "}
        space
      </small>
    </>
  );
}

/* =========================================================
   CLOUD JOURNAL
   ========================================================= */

function Journal({
  mood,
  user,
}) {
  const [text, setText] =
    useState("");

  const [
    entries,
    setEntries,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    saving,
    setSaving,
  ] = useState(false);

  const [
    error,
    setError,
  ] = useState("");

  const loadEntries =
    async () => {
      setLoading(true);

      setError("");

      const {
        data,
        error:
          loadError,
      } = await supabase
        .from(
          "journal_entries"
        )
        .select(
          "id, content, mood, mood_icon, created_at"
        )
        .order(
          "created_at",
          {
            ascending:
              false,
          }
        );

      if (loadError) {
        console.error(
          loadError
        );

        setError(
          "your journal couldn't load right now."
        );

        setLoading(false);

        return;
      }

      setEntries(
        data || []
      );

      setLoading(false);
    };

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    loadEntries();
  }, [user?.id]);

  const save = async () => {
    const clean =
      text.trim();

    if (
      !clean ||
      saving
    ) {
      return;
    }

    setSaving(true);

    setError("");

    const {
      data,
      error:
        saveError,
    } = await supabase
      .from(
        "journal_entries"
      )
      .insert({
        user_id:
          user.id,

        content:
          clean,

        mood:
          mood.name,

        mood_icon:
          mood.icon,
      })
      .select(
        "id, content, mood, mood_icon, created_at"
      )
      .single();

    if (saveError) {
      console.error(
        saveError
      );

      setError(
        "that thought couldn't be saved. try once more."
      );

      setSaving(false);

      return;
    }

    setEntries(
      (old) => [
        data,
        ...old,
      ]
    );

    setText("");

    setSaving(false);
  };

  const remove =
    async (id) => {
      const {
        error:
          deleteError,
      } = await supabase
        .from(
          "journal_entries"
        )
        .delete()
        .eq(
          "id",
          id
        );

      if (
        deleteError
      ) {
        console.error(
          deleteError
        );

        setError(
          "that entry couldn't be removed."
        );

        return;
      }

      setEntries(
        (old) =>
          old.filter(
            (entry) =>
              entry.id !==
              id
          )
      );
    };

  return (
    <>
      <p className="panel-label">
        WRITE
      </p>

      <h3 className="panel-title">
        your thoughts.
      </h3>

      <p className="panel-description">
        leave something here.
        it'll be waiting in your
        space when you come back.
      </p>

      <textarea
        className="journal-input"
        value={text}
        onChange={(
          event
        ) =>
          setText(
            event.target
              .value
          )
        }
        placeholder="write without fixing the words..."
      />

      <button
        className="primary"
        onClick={save}
        disabled={
          !text.trim() ||
          saving
        }
      >
        <PenLine
          size={14}
        />

        {saving
          ? "keeping it..."
          : "keep it ♡"}
      </button>

      {error && (
        <p className="journal-error">
          {error}
        </p>
      )}

      <div className="previous">
        <span>
          PREVIOUSLY, YOU WROTE
        </span>

        <small>
          cloud journal
        </small>
      </div>

      <div className="journal-stack">
        {loading ? (
          <p className="no-entries">
            gathering your
            thoughts...
          </p>
        ) : entries.length ===
          0 ? (
          <p className="no-entries">
            nothing here yet.
            your first thought can
            live here.
          </p>
        ) : (
          entries.map(
            (entry) => {
              const date =
                new Date(
                  entry.created_at
                );

              return (
                <motion.article
                  key={
                    entry.id
                  }
                  className="journal-card"
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                >
                  <div className="journal-top">
                    <span>
                      {date.toLocaleDateString(
                        [],
                        {
                          day:
                            "2-digit",

                          month:
                            "short",

                          year:
                            "numeric",
                        }
                      )}{" "}
                      ·{" "}
                      {date.toLocaleTimeString(
                        [],
                        {
                          hour:
                            "2-digit",

                          minute:
                            "2-digit",
                        }
                      )}
                    </span>

                    <button
                      onClick={() =>
                        remove(
                          entry.id
                        )
                      }
                      aria-label="Delete journal entry"
                    >
                      ×
                    </button>
                  </div>

                  <p>
                    “
                    {
                      entry.content
                    }
                    ”
                  </p>

                  <small>
                    {
                      entry.mood_icon
                    }{" "}
                    {entry.mood.toLowerCase()}
                  </small>
                </motion.article>
              );
            }
          )
        )}
      </div>
    </>
  );
}

/* =========================================================
   BREATHE
   ========================================================= */

function Breathe() {
  return (
    <>
      <p className="panel-label">
        BREATHE
      </p>

      <h3 className="panel-title">
        just one minute.
      </h3>

      <p className="panel-description">
        nothing else needs your
        attention for the next few
        breaths.
      </p>

      <motion.div
        className="breathing"
        animate={{
          scale: [
            1,
            1.45,
            1.45,
            1,
          ],

          opacity: [
            0.55,
            1,
            1,
            0.55,
          ],
        }}
        transition={{
          duration: 10,

          repeat:
            Infinity,

          times: [
            0,
            0.4,
            0.6,
            1,
          ],
        }}
      >
        breathe
      </motion.div>

      <p className="breathing-text">
        breathe in slowly · hold ·
        let it go
      </p>
    </>
  );
}

/* =========================================================
   LITTLE THINGS
   ========================================================= */

function LittleThings({
  mood,
}) {
  return (
    <>
      <p className="panel-label">
        LITTLE THINGS
      </p>

      <h3 className="panel-title">
        maybe, just for now...
      </h3>

      <div className="little-things">
        {mood.things.map(
          (
            thing,
            index
          ) => (
            <p key={thing}>
              <span>
                {String(
                  index + 1
                ).padStart(
                  2,
                  "0"
                )}
              </span>

              {thing}
            </p>
          )
        )}
      </div>
    </>
  );
}

/* =========================================================
   CAPTURE
   ========================================================= */

function Capture({
  mood,
}) {
  const share =
    async () => {
      const text =
        `currently feeling ${mood.name.toLowerCase()} — ${mood.message} · solune`;

      if (
        navigator.share
      ) {
        try {
          await navigator.share(
            {
              title:
                "solune",

              text,
            }
          );
        } catch {
          // user cancelled
        }
      } else {
        alert(
          "Screenshot your Solune card to share it ♡"
        );
      }
    };

  return (
    <>
      <p className="panel-label">
        CAPTURE
      </p>

      <h3 className="panel-title">
        keep this atmosphere.
      </h3>

      <div className="capture">
        <Moon
          size={21}
          strokeWidth={1}
        />

        <span>
          currently feeling
        </span>

        <strong>
          {mood.icon}

          <br />

          {mood.name.toLowerCase()}.
        </strong>

        <p>
          “{mood.message}”
        </p>

        <small>
          solune · right now
        </small>
      </div>

      <button
        className="primary"
        onClick={share}
      >
        <Share2
          size={14}
        />

        share this feeling
      </button>
    </>
  );
}

/* =========================================================
   FEELING FINDER
   ========================================================= */

function FeelingFinder({
  onClose,
  onSelect,
}) {
  const [step, setStep] =
    useState(0);

  const [
    answers,
    setAnswers,
  ] = useState([]);

  const questions = [
    {
      text:
        "does your mind feel quiet or loud?",

      options: [
        "quiet",
        "loud",
      ],
    },

    {
      text:
        "does the feeling feel light or heavy?",

      options: [
        "light",
        "heavy",
      ],
    },

    {
      text:
        "do you want to sit with it or get it out?",

      options: [
        "sit with it",
        "get it out",
      ],
    },
  ];

  const suggestions =
    useMemo(() => {
      const value =
        answers.join(" ");

      if (
        value.includes(
          "loud"
        ) &&
        value.includes(
          "heavy"
        )
      ) {
        return [
          "Overwhelmed",
          "Anxious",
          "Angry",
        ];
      }

      if (
        value.includes(
          "quiet"
        ) &&
        value.includes(
          "heavy"
        )
      ) {
        return [
          "Sad",
          "Lonely",
          "Empty",
        ];
      }

      if (
        value.includes(
          "light"
        )
      ) {
        return [
          "Calm",
          "Hopeful",
          "Dreamy",
        ];
      }

      return [
        "Lost",
        "Calm",
        "Curious",
      ];
    }, [answers]);

  const choose = (
    answer
  ) => {
    setAnswers(
      (old) => [
        ...old,
        answer,
      ]
    );

    setStep(
      (old) =>
        old + 1
    );
  };

  return (
    <motion.div
      className="backdrop"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
    >
      <motion.section
        className="finder"
        initial={{
          y: 40,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
      >
        <button
          className="close"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        {step <
        questions.length ? (
          <>
            <p className="panel-label">
              A TINY CHECK-IN ·{" "}
              {step + 1}/
              {questions.length}
            </p>

            <h3>
              {
                questions[
                  step
                ].text
              }
            </h3>

            <div className="finder-options">
              {questions[
                step
              ].options.map(
                (
                  option
                ) => (
                  <button
                    key={
                      option
                    }
                    onClick={() =>
                      choose(
                        option
                      )
                    }
                  >
                    {option}
                  </button>
                )
              )}
            </div>
          </>
        ) : (
          <>
            <p className="panel-label">
              MAYBE YOU'RE
              SOMEWHERE AROUND...
            </p>

            <h3>
              see if one of these
              feels close.
            </h3>

            <div className="finder-options">
              {suggestions.map(
                (
                  name
                ) => {
                  const mood =
                    moods.find(
                      (
                        item
                      ) =>
                        item.name ===
                        name
                    );

                  return (
                    <button
                      key={
                        name
                      }
                      onClick={() =>
                        onSelect(
                          mood
                        )
                      }
                    >
                      {
                        mood.icon
                      }{" "}
                      {name.toLowerCase()}
                    </button>
                  );
                }
              )}
            </div>
          </>
        )}
      </motion.section>
    </motion.div>
  );
}

/* =========================================================
   MY SPACE — CLOUD DATA
   ========================================================= */

function MySpace({
  user,
  onClose,
}) {
  const [
    entries,
    setEntries,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");

  useEffect(() => {
    let active = true;

    const load =
      async () => {
        setLoading(true);

        const {
          data,
          error:
            loadError,
        } = await supabase
          .from(
            "journal_entries"
          )
          .select(
            "id, content, mood, mood_icon, created_at"
          )
          .order(
            "created_at",
            {
              ascending:
                false,
            }
          );

        if (!active) {
          return;
        }

        if (
          loadError
        ) {
          console.error(
            loadError
          );

          setError(
            "your space couldn't load right now."
          );

          setLoading(false);

          return;
        }

        setEntries(
          data || []
        );

        setLoading(false);
      };

    load();

    return () => {
      active = false;
    };
  }, [user.id]);

  const logout =
    async () => {
      await supabase.auth.signOut();

      onClose();
    };

  const moodCount =
    new Set(
      entries.map(
        (entry) =>
          entry.mood
      )
    ).size;

  return (
    <motion.div
      className="backdrop"
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      onClick={onClose}
    >
      <motion.section
        className="finder my-space"
        initial={{
          y: 40,
          opacity: 0,
        }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        onClick={(
          event
        ) =>
          event.stopPropagation()
        }
      >
        <button
          className="close"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <p className="panel-label">
          MY SPACE
        </p>

        <h3>
          little pieces of you.
        </h3>

        <p className="panel-description">
          your thoughts are saved
          to your Solune account.
        </p>

        <div className="account-row">
          <span>
            {user.email}
          </span>

          <button
            className="logout-button"
            onClick={logout}
          >
            <LogOut
              size={13}
            />

            log out
          </button>
        </div>

        <div className="space-stats">
          <div>
            <strong>
              {entries.length}
            </strong>

            <span>
              thoughts
            </span>
          </div>

          <div>
            <strong>
              {moodCount}
            </strong>

            <span>
              moods
            </span>
          </div>
        </div>

        {error && (
          <p className="journal-error">
            {error}
          </p>
        )}

        <div className="space-journal">
          {loading ? (
            <p className="no-entries">
              gathering your
              space...
            </p>
          ) : entries.length ===
            0 ? (
            <p className="no-entries">
              your space is still
              quiet. write
              something inside a
              mood world and it'll
              appear here.
            </p>
          ) : (
            entries.map(
              (
                entry
              ) => {
                const date =
                  new Date(
                    entry.created_at
                  );

                return (
                  <article
                    key={
                      entry.id
                    }
                    className="space-entry"
                  >
                    <small>
                      {date.toLocaleDateString(
                        [],
                        {
                          day:
                            "2-digit",

                          month:
                            "short",

                          year:
                            "numeric",
                        }
                      )}{" "}
                      ·{" "}
                      {date.toLocaleTimeString(
                        [],
                        {
                          hour:
                            "2-digit",

                          minute:
                            "2-digit",
                        }
                      )}
                    </small>

                    <p>
                      “
                      {
                        entry.content
                      }
                      ”
                    </p>

                    <span>
                      {
                        entry.mood_icon
                      }{" "}
                      {entry.mood.toLowerCase()}
                    </span>
                  </article>
                );
              }
            )
          )}
        </div>
      </motion.section>
    </motion.div>
  );
}

/* =========================================================
   STYLES
   ========================================================= */

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500&family=DM+Sans:wght@300;400;500&family=Italiana&display=swap');

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  font-family: 'DM Sans', sans-serif;
}

button,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: default;
  opacity: .45;
}

.solune {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  color: #2e3027;

  background:
    radial-gradient(
      circle at 15% 20%,
      var(--preview1),
      transparent 32%
    ),
    radial-gradient(
      circle at 85% 35%,
      var(--preview2),
      transparent 30%
    ),
    #f1ede2;

  transition: background .8s ease;
}

.grain,
.world-grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 50;
  opacity: .035;

  background-image:
    url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.7'/%3E%3C/svg%3E");
}

/* NAVIGATION */

.navigation {
  height: 78px;
  padding: 0 max(5vw, 25px);

  display: flex;
  align-items: center;
  justify-content: space-between;

  position: relative;
  z-index: 30;
}

.logo {
  border: 0;
  background: transparent;
  color: inherit;

  font-family: 'Italiana', serif;
  font-size: 26px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 25px;
}

.nav-links a,
.nav-links button {
  border: 0;
  background: transparent;
  color: inherit;
  text-decoration: none;

  font-size: 10px;
  letter-spacing: .12em;
}

.account-nav {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

/* HERO */

.hero {
  min-height: 850px;

  display: grid;
  place-items: center;

  padding: 70px 20px 110px;

  position: relative;
}

.window-scene {
  position: absolute;

  width: min(900px, 82vw);
  height: 680px;

  left: 50%;
  top: 25px;

  transform: translateX(-50%);

  overflow: hidden;

  border-radius: 300px 300px 32px 32px;

  box-shadow:
    0 40px 100px rgba(45, 65, 35, .14);
}

.sky {
  position: absolute;
  inset: 0;

  background:
    linear-gradient(
      #c9d7aa 0%,
      #e9dda8 35%,
      #719458 60%
    );
}

.far-trees {
  position: absolute;
  inset: 30% 0 0;

  background:
    radial-gradient(
      ellipse at 10% 50%,
      #315b35 0 19%,
      transparent 20%
    ),
    radial-gradient(
      ellipse at 30% 45%,
      #416d3a 0 23%,
      transparent 24%
    ),
    radial-gradient(
      ellipse at 70% 45%,
      #315a34 0 25%,
      transparent 26%
    ),
    radial-gradient(
      ellipse at 95% 48%,
      #244c2e 0 25%,
      transparent 26%
    );
}

.meadow {
  position: absolute;

  left: 0;
  right: 0;
  bottom: 0;

  height: 42%;

  background:
    linear-gradient(
      #7fa253,
      #557c3e
    );
}

.sunbeam {
  position: absolute;
  inset: 0;

  background:
    linear-gradient(
      120deg,
      transparent 25%,
      rgba(255, 251, 205, .48) 46%,
      transparent 62%
    );
}

.curtain {
  position: absolute;

  top: -20px;

  width: 37%;
  height: 105%;

  z-index: 4;

  opacity: .84;

  background:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 245, .82) 0 17px,
      rgba(232, 235, 216, .43) 17px 38px
    );
}

.left-curtain {
  left: -10%;
  border-radius: 0 0 90% 0;
  transform-origin: top left;
}

.right-curtain {
  right: -10%;
  border-radius: 0 0 0 90%;
  transform-origin: top right;
}

.frame {
  position: absolute;

  z-index: 6;

  background: #64513d;

  opacity: .74;
}

.frame-left {
  left: 7%;
  width: 14px;
  height: 100%;
}

.frame-right {
  right: 7%;
  width: 14px;
  height: 100%;
}

.frame-top {
  top: 0;
  width: 100%;
  height: 13px;
}

.flowers {
  position: absolute;

  left: 0;
  right: 0;
  bottom: 12px;

  z-index: 7;

  text-align: center;

  color: #fff4cf;

  font-size: 29px;
  letter-spacing: 25px;

  opacity: .85;
}

.hero-content {
  width: min(800px, 100%);

  position: relative;
  z-index: 10;

  text-align: center;
}

.hero-moon {
  font-size: 30px;
}

.overline {
  margin-top: 20px;

  font-size: 8px;
  letter-spacing: .32em;
}

.hero h1 {
  margin: 30px 0 25px;

  font-family: 'Italiana', serif;

  font-size:
    clamp(
      90px,
      13vw,
      170px
    );

  font-weight: 400;
  line-height: .85;
  letter-spacing: -.04em;

  text-shadow:
    0 4px 25px rgba(255, 255, 255, .38);
}

.hero-question {
  margin: 0;

  font-family: 'Italiana', serif;

  font-size: 30px;
}

.handwriting {
  margin-top: 8px;

  font-family: 'Caveat', cursive;

  font-size: 22px;
}

/* FLOATING MOODS */

.floating-moods {
  height: 190px;
  margin-top: 20px;
  position: relative;
}

.floating-mood {
  position: absolute;

  padding: 10px 16px;

  border:
    1px solid rgba(255, 255, 255, .48);

  border-radius: 100px;

  background:
    rgba(250, 248, 239, .58);

  backdrop-filter: blur(12px);

  color: #34372e;

  box-shadow:
    0 8px 25px rgba(40, 50, 30, .08);

  transition:
    background .25s,
    transform .25s;
}

.floating-mood:hover {
  background:
    rgba(255, 255, 255, .92);

  transform: scale(1.06);
}

.float-0 {
  left: 3%;
  top: 32%;
}

.float-1 {
  left: 20%;
  top: 2%;
}

.float-2 {
  right: 3%;
  top: 38%;
}

.float-3 {
  right: 20%;
  top: 4%;
}

.float-4 {
  left: 12%;
  bottom: 2%;
}

.float-5 {
  right: 13%;
  bottom: 2%;
}

.float-6 {
  left: 42%;
  bottom: 12%;
}

.float-7 {
  left: 43%;
  top: 4%;
}

.explore {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 7px 3px;

  color: inherit;
  text-decoration: none;

  border-bottom:
    1px solid rgba(40, 40, 30, .35);

  font-size: 10px;
  letter-spacing: .13em;
}

/* FEELINGS */

.feelings {
  position: relative;
  z-index: 10;

  padding:
    120px max(6vw, 25px);

  background:
    rgba(244, 240, 231, .9);

  backdrop-filter: blur(18px);
}

.section-heading {
  max-width: 1260px;
  margin: 0 auto 60px;
}

.section-heading > p {
  font-size: 9px;
  letter-spacing: .28em;
  opacity: .45;
}

.section-heading h2 {
  margin: 12px 0;

  font-family: 'Italiana', serif;

  font-size:
    clamp(
      42px,
      5vw,
      68px
    );

  font-weight: 400;
}

.section-heading span {
  font-family: 'Caveat', cursive;

  font-size: 20px;
  opacity: .65;
}

.mood-grid {
  max-width: 1260px;
  margin: auto;

  display: grid;

  grid-template-columns:
    repeat(4, 1fr);
}

.mood-card {
  min-height: 245px;

  margin: -1px 0 0 -1px;

  padding: 22px;

  position: relative;

  overflow: hidden;

  text-align: left;

  color: #2d3027;

  background:
    rgba(255, 255, 255, .13);

  border:
    1px solid rgba(45, 40, 30, .13);

  transition:
    background .35s,
    color .35s;
}

.mood-card:hover {
  color: var(--mt);

  background:
    radial-gradient(
      circle at 75% 20%,
      var(--m2),
      transparent 45%
    ),
    linear-gradient(
      140deg,
      var(--m1),
      var(--m3)
    );
}

.number {
  font-size: 8px;
  opacity: .4;
}

.mood-icon {
  display: block;
  margin-top: 58px;
  font-size: 31px;
}

.mood-card strong {
  display: block;
  margin-top: 8px;

  font-family: 'Italiana', serif;

  font-size: 28px;
  font-weight: 400;
}

.mood-card p {
  max-width: 175px;

  margin-top: 7px;

  font-size: 9px;
  line-height: 1.5;

  opacity: .55;
}

.mood-card small {
  position: absolute;
  right: 20px;
  bottom: 22px;

  font-size: 9px;
  opacity: .45;
}

.unknown {
  margin: 70px auto;
  text-align: center;
}

.unknown p {
  font-family: 'Caveat', cursive;
  font-size: 21px;
}

.unknown button {
  padding: 12px 20px;

  color: inherit;
  background: transparent;

  border:
    1px solid rgba(40, 40, 30, .25);

  border-radius: 100px;
}

footer {
  margin-top: 120px;
  text-align: center;
  opacity: .55;
}

footer p {
  font-family: 'Italiana', serif;
  font-size: 20px;
}

footer small {
  font-size: 8px;
  letter-spacing: .15em;
}

/* WORLD */

.world {
  min-height: 100vh;

  position: relative;

  overflow: hidden;

  color: var(--text);

  background:
    radial-gradient(
      circle at 15% 20%,
      var(--c2),
      transparent 35%
    ),
    radial-gradient(
      circle at 85% 75%,
      var(--c3),
      transparent 36%
    ),
    var(--c1);
}

.world-glow {
  position: fixed;

  width: 420px;
  height: 420px;

  border-radius: 50%;

  filter: blur(100px);

  opacity: .25;

  pointer-events: none;
}

.glow-one {
  right: -100px;
  top: -100px;
  background: var(--c3);
}

.glow-two {
  left: -150px;
  bottom: -150px;
  background: var(--c2);
}

.world-nav {
  height: 82px;

  padding:
    0 max(5vw, 25px);

  display: flex;

  align-items: center;

  justify-content:
    space-between;

  position: relative;

  z-index: 5;

  border-bottom:
    1px solid
    color-mix(
      in srgb,
      var(--text) 16%,
      transparent
    );
}

.world-nav button {
  display: flex;
  align-items: center;
  gap: 7px;

  border: 0;
  background: transparent;

  color: inherit;

  font-size: 10px;
}

.world-nav > span {
  font-family: 'Italiana', serif;
  font-size: 25px;
}

.world-nav p {
  font-size: 10px;
}

.world-hero {
  min-height: 680px;

  padding: 80px 20px;

  display: grid;

  place-items: center;

  position: relative;

  z-index: 3;

  text-align: center;
}

.world-icon {
  font-size: 55px;
}

.world-label {
  margin-top: 28px;

  font-size: 8px;
  letter-spacing: .3em;
}

.world-hero h2 {
  margin: 22px 0 35px;

  font-family: 'Italiana', serif;

  font-size:
    clamp(
      75px,
      12vw,
      155px
    );

  font-weight: 400;
  line-height: .85;
}

.world-hero blockquote {
  max-width: 650px;

  margin: auto;

  font-family: 'Italiana', serif;

  font-size:
    clamp(
      20px,
      2.3vw,
      30px
    );

  line-height: 1.5;
}

.world-vibe {
  margin-top: 28px;

  font-family: 'Caveat', cursive;

  font-size: 20px;

  opacity: .65;
}

/* FEATURES */

.stay {
  padding:
    80px
    max(6vw, 25px)
    130px;

  position: relative;
  z-index: 3;
}

.stay-title {
  margin-bottom: 40px;

  text-align: center;

  font-size: 8px;
  letter-spacing: .28em;
}

.features {
  max-width: 1100px;
  margin: auto;

  display: grid;

  grid-template-columns:
    repeat(3, 1fr);
}

.feature {
  min-height: 230px;

  margin: -1px 0 0 -1px;

  padding: 27px;

  position: relative;

  text-align: left;

  color: inherit;

  background:
    rgba(255, 255, 255, .07);

  border:
    1px solid
    color-mix(
      in srgb,
      var(--text) 15%,
      transparent
    );
}

.feature:hover {
  background:
    rgba(255, 255, 255, .15);
}

.feature-icon svg {
  width: 19px;
  stroke-width: 1.2;
}

.feature h3 {
  margin: 70px 0 8px;

  font-family: 'Italiana', serif;

  font-size: 30px;
  font-weight: 400;
}

.feature p {
  font-size: 10px;
  opacity: .55;
}

.feature small {
  position: absolute;

  top: 24px;
  right: 24px;

  opacity: .5;
}

/* MODALS */

.backdrop {
  position: fixed;
  inset: 0;

  z-index: 100;

  display: grid;
  place-items: center;

  padding: 20px;

  background:
    rgba(20, 20, 20, .27);

  backdrop-filter: blur(15px);
}

.panel,
.finder {
  width: min(720px, 94vw);

  max-height: 84vh;

  overflow-y: auto;

  position: relative;

  padding: 50px;

  border-radius: 25px;

  background:
    color-mix(
      in srgb,
      var(--c1, #f5f0e7)
      90%,
      white
    );

  color:
    var(--text, #302d28);
}

.finder {
  background: #f5f0e7;
  color: #302d28;
}

.close {
  position: absolute;

  right: 22px;
  top: 22px;

  border: 0;
  background: transparent;
  color: inherit;
}

.panel-label {
  margin: 0;

  font-size: 8px;
  letter-spacing: .28em;

  opacity: .5;
}

.panel-title,
.finder h3 {
  margin: 14px 0 18px;

  font-family: 'Italiana', serif;

  font-size: 42px;
  font-weight: 400;
}

.panel-description {
  max-width: 520px;

  margin-bottom: 24px;

  line-height: 1.7;

  opacity: .6;
}

.primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  padding: 13px 18px;

  border: 0;

  text-decoration: none;

  background:
    var(--text, #302d28);

  color:
    var(--c1, #f5f0e7);

  font-size: 10px;
  letter-spacing: .08em;
}

/* PLAYLIST */

.playlist {
  margin: 30px 0;

  border-top:
    1px solid
    color-mix(
      in srgb,
      var(--text) 15%,
      transparent
    );
}

.playlist > div {
  display: grid;

  grid-template-columns:
    45px 1fr;

  padding: 17px 0;

  border-bottom:
    1px solid
    color-mix(
      in srgb,
      var(--text) 15%,
      transparent
    );
}

.playlist > div > span {
  font-size: 8px;
  opacity: .4;
}

.playlist section {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.playlist strong {
  font-family: 'Italiana', serif;

  font-size: 18px;
  font-weight: 400;
}

.playlist small {
  opacity: .45;
}

/* TALK */

.panel-talk {
  width: min(650px, 92vw);

  max-height: 78vh;

  padding: 42px;
}

.chat {
  width: 100%;

  max-height: 290px;

  margin: 20px 0 18px;

  padding: 2px 5px 2px 0;

  display: flex;

  flex-direction: column;

  align-items: stretch;

  gap: 11px;

  overflow-y: auto;
}

.message {
  width: fit-content;

  min-width: 0;

  max-width: 74%;

  height: auto;

  min-height: 0;

  flex: 0 0 auto;

  padding: 11px 15px;

  border:
    1px solid
    color-mix(
      in srgb,
      var(--text) 15%,
      transparent
    );

  border-radius: 16px;

  background:
    rgba(255, 255, 255, .10);
}

.message.solune-message {
  align-self: flex-start;

  border-radius:
    16px 16px 16px 4px;
}

.message.you {
  align-self: flex-end;

  border-radius:
    16px 16px 4px 16px;

  background:
    color-mix(
      in srgb,
      var(--text) 9%,
      transparent
    );
}

.message span {
  display: block;

  margin: 0 0 5px;

  font-size: 7px;
  letter-spacing: .12em;

  opacity: .45;
}

.message p {
  margin: 0;

  font-size: 14px;
  line-height: 1.5;
}

.thinking {
  font-family: 'Caveat', cursive;

  font-size: 17px !important;
}

.chat-box {
  width: 100%;

  display: grid;

  grid-template-columns:
    minmax(0, 1fr) 48px;

  gap: 8px;
}

.chat-box textarea {
  width: 100%;

  height: 52px;

  min-height: 52px;

  max-height: 100px;

  padding: 14px;

  resize: vertical;

  outline: none;

  color: inherit;

  background:
    rgba(255, 255, 255, .10);

  border:
    1px solid
    color-mix(
      in srgb,
      var(--text) 20%,
      transparent
    );

  border-radius: 12px;
}

.chat-box button {
  width: 48px;
  height: 52px;

  display: grid;

  place-items: center;

  border: 0;

  border-radius: 12px;

  background: var(--text);

  color: var(--c1);
}

.mood-chat {
  display: block;

  margin-top: 12px;

  font-size: 9px;

  opacity: .42;
}

/* JOURNAL */

.journal-input {
  width: 100%;

  min-height: 140px;

  margin: 15px 0;

  padding: 16px;

  resize: vertical;

  outline: none;

  color: inherit;

  background:
    rgba(255, 255, 255, .12);

  border:
    1px solid
    color-mix(
      in srgb,
      var(--text) 20%,
      transparent
    );
}

.previous {
  margin-top: 55px;

  padding-bottom: 10px;

  display: flex;

  justify-content: space-between;

  border-bottom:
    1px solid
    color-mix(
      in srgb,
      var(--text) 16%,
      transparent
    );

  font-size: 8px;
  letter-spacing: .16em;
}

.previous small {
  opacity: .45;
}

.journal-stack {
  padding-top: 18px;
}

.journal-card {
  margin-bottom: 12px;

  padding: 20px;

  background:
    rgba(255, 255, 255, .12);

  border:
    1px solid
    color-mix(
      in srgb,
      var(--text) 15%,
      transparent
    );
}

.journal-top {
  display: flex;

  justify-content: space-between;

  font-size: 8px;
  letter-spacing: .1em;

  opacity: .5;
}

.journal-top button {
  border: 0;

  background: transparent;

  color: inherit;
}

.journal-card > p {
  font-family: 'Italiana', serif;

  font-size: 19px;

  line-height: 1.5;
}

.journal-card > small {
  opacity: .5;
}

.no-entries {
  font-family: 'Caveat', cursive;

  font-size: 20px;

  opacity: .5;
}

.journal-error {
  margin-top: 15px;

  font-size: 10px;

  line-height: 1.5;

  opacity: .75;
}

/* BREATHING */

.breathing {
  width: 150px;
  height: 150px;

  margin: 70px auto;

  display: grid;

  place-items: center;

  border-radius: 50%;

  background: var(--c2);

  border:
    1px solid
    color-mix(
      in srgb,
      var(--text) 15%,
      transparent
    );

  font-family: 'Italiana', serif;
}

.breathing-text {
  text-align: center;

  opacity: .55;
}

/* LITTLE THINGS */

.little-things p {
  margin: 0;

  padding: 18px 0;

  display: grid;

  grid-template-columns:
    45px 1fr;

  border-bottom:
    1px solid
    color-mix(
      in srgb,
      var(--text) 15%,
      transparent
    );

  font-family: 'Italiana', serif;

  font-size: 18px;
}

.little-things span {
  font-family: 'DM Sans', sans-serif;

  font-size: 8px;

  opacity: .4;
}

/* CAPTURE */

.capture {
  width: min(380px, 100%);

  min-height: 460px;

  margin: 30px auto;

  padding: 40px;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;

  text-align: center;

  background:
    radial-gradient(
      circle at 25% 20%,
      var(--c2),
      transparent 40%
    ),
    var(--c1);

  border:
    1px solid
    color-mix(
      in srgb,
      var(--text) 16%,
      transparent
    );
}

.capture > span {
  margin-top: 40px;

  font-size: 8px;

  letter-spacing: .2em;

  text-transform: uppercase;

  opacity: .5;
}

.capture strong {
  margin: 18px 0;

  font-family: 'Italiana', serif;

  font-size: 45px;

  font-weight: 400;
}

.capture p {
  font-family: 'Italiana', serif;

  line-height: 1.5;
}

.capture small {
  margin-top: 30px;

  opacity: .45;
}

/* FINDER */

.finder-options {
  display: flex;

  flex-wrap: wrap;

  gap: 10px;

  margin-top: 25px;
}

.finder-options button {
  padding: 13px 18px;

  border:
    1px solid
    rgba(40, 40, 30, .2);

  border-radius: 100px;

  background: transparent;

  color: inherit;
}

/* MY SPACE */

.my-space {
  width: min(820px, 96vw);
}

.account-row {
  margin: 25px 0 5px;

  padding: 14px 0;

  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 20px;

  border-top:
    1px solid rgba(40, 40, 30, .14);

  border-bottom:
    1px solid rgba(40, 40, 30, .14);

  font-size: 10px;
}

.account-row > span {
  overflow: hidden;

  text-overflow: ellipsis;

  white-space: nowrap;

  opacity: .55;
}

.logout-button {
  display: inline-flex;

  align-items: center;

  gap: 6px;

  flex-shrink: 0;

  padding: 6px 2px;

  border: 0;

  border-bottom:
    1px solid rgba(40, 40, 30, .25);

  background: transparent;

  color: inherit;

  font-size: 9px;

  letter-spacing: .12em;
}

.space-stats {
  display: grid;

  grid-template-columns:
    repeat(2, 1fr);

  margin: 35px 0;

  border-top:
    1px solid rgba(40, 40, 30, .14);

  border-left:
    1px solid rgba(40, 40, 30, .14);
}

.space-stats div {
  padding: 25px;

  border-right:
    1px solid rgba(40, 40, 30, .14);

  border-bottom:
    1px solid rgba(40, 40, 30, .14);
}

.space-stats strong {
  display: block;

  font-family: 'Italiana', serif;

  font-size: 45px;

  font-weight: 400;
}

.space-stats span {
  font-size: 9px;

  letter-spacing: .12em;

  opacity: .5;
}

.space-entry {
  padding: 20px 0;

  border-bottom:
    1px solid rgba(40, 40, 30, .14);
}

.space-entry small {
  font-size: 8px;

  opacity: .45;
}

.space-entry p {
  font-family: 'Italiana', serif;

  font-size: 19px;

  line-height: 1.5;
}

.space-entry span {
  font-size: 10px;

  opacity: .55;
}

/* UNIQUE MOODS */

.world-empty .world-hero {
  min-height: 780px;
}

.world-empty .world-hero h2 {
  letter-spacing: .08em;
}

.world-confident .world-hero h2 {
  text-transform: uppercase;

  letter-spacing: -.04em;
}

.world-excited .world-hero h2 {
  transform: rotate(-2deg);
}

.world-nostalgic {
  filter: sepia(.08);
}

.world-angry .world-hero h2 {
  font-family: 'DM Sans', sans-serif;

  font-weight: 500;

  letter-spacing: -.07em;
}

.world-cozy .world-hero blockquote {
  font-family: 'Caveat', cursive;

  font-size:
    clamp(
      27px,
      3vw,
      40px
    );
}

/* RESPONSIVE */

@media (max-width: 900px) {
  .mood-grid {
    grid-template-columns:
      repeat(2, 1fr);
  }

  .features {
    grid-template-columns:
      repeat(2, 1fr);
  }

  .window-scene {
    width: 94vw;
  }
}

@media (max-width: 600px) {
  .nav-links a {
    display: none;
  }

  .hero {
    min-height: 800px;

    padding-top: 50px;
  }

  .window-scene {
    width: 94vw;

    height: 620px;

    border-radius:
      180px 180px
      25px 25px;
  }

  .hero h1 {
    font-size: 90px;
  }

  .hero-question {
    font-size: 25px;
  }

  .floating-moods {
    height: 230px;
  }

  .floating-mood {
    font-size: 11px;

    padding: 9px 12px;
  }

  .float-0 {
    left: 2%;
    top: 20%;
  }

  .float-1 {
    left: 15%;
    top: 2%;
  }

  .float-2 {
    right: 0;
    top: 42%;
  }

  .float-3 {
    right: 5%;
    top: 8%;
  }

  .float-4 {
    left: 3%;
    bottom: 15%;
  }

  .float-5 {
    right: 5%;
    bottom: 5%;
  }

  .float-6 {
    left: 35%;
    bottom: 1%;
  }

  .float-7 {
    left: 40%;
    top: 31%;
  }

  .mood-grid,
  .features {
    grid-template-columns: 1fr;
  }

  .mood-card {
    min-height: 190px;
  }

  .panel,
  .finder {
    padding: 40px 23px 28px;
  }

  .panel-talk {
    width: 94vw;

    padding: 38px 22px 25px;
  }

  .panel-title,
  .finder h3 {
    font-size: 35px;
  }

  .world-nav p {
    display: none;
  }

  .world-hero {
    min-height: 600px;
  }

  .message {
    max-width: 84%;
  }

  .chat {
    max-height: 270px;
  }

  .chat-box {
    grid-template-columns:
      minmax(0, 1fr) 45px;
  }

  .chat-box button {
    width: 45px;
  }

  .space-stats {
    grid-template-columns:
      1fr 1fr;
  }

  .account-row {
    align-items: flex-start;

    flex-direction: column;
  }
}
`;