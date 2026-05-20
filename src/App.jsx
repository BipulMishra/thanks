import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, PartyPopper, Send, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const particles = Array.from({ length: 26 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 19 + 11) % 100}%`,
  size: 4 + (index % 5) * 2,
  delay: (index % 7) * 0.45,
  duration: 6 + (index % 6),
}));

const confetti = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  angle: (index / 34) * 360,
  distance: 120 + (index % 5) * 24,
  rotate: index * 43,
  color: ["#8ff7ff", "#ffb86b", "#ffffff", "#d7b4ff", "#ff8fb8"][index % 5],
}));

function FloatingBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-cyan-300/24 blur-3xl sm:h-96 sm:w-96"
        animate={{ x: [0, 38, 10], y: [0, 18, -8], scale: [1, 1.08, 0.98] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-fuchsia-300/18 blur-3xl sm:h-[30rem] sm:w-[30rem]"
        animate={{ x: [0, -42, -10], y: [0, 36, 6], scale: [1, 0.95, 1.06] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-7rem] left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-orange-300/20 blur-3xl sm:h-[34rem] sm:w-[34rem]"
        animate={{ y: [0, -28, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute right-[12%] top-[18%] h-28 w-28 rounded-[42%_58%_48%_52%] bg-[linear-gradient(135deg,#fff7ed_0%,#fff7ed_45%,#fb923c_46%,#f97316_100%)] opacity-70 blur-[1px]"
        animate={{ y: [0, -18, 0], rotate: [8, -6, 8] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[16%] left-[7%] h-20 w-20 rounded-[55%_45%_52%_48%] bg-[linear-gradient(145deg,#ffffff_0%,#ffffff_48%,#ff9f43_49%,#ff7a18_100%)] opacity-55"
        animate={{ y: [0, 20, 0], rotate: [-10, 8, -10] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="sparkle absolute rounded-full bg-white/75"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{ opacity: [0.18, 0.88, 0.18], y: [0, -22, 0], scale: [0.8, 1.25, 0.8] }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function SoundToggle({ enabled, onToggle }) {
  const Icon = enabled ? Volume2 : VolumeX;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.05, y: -1 }}
      whileTap={{ scale: 0.96 }}
      aria-label={enabled ? "Mute sound" : "Enable sound"}
      className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/18 bg-white/10 text-white/80 shadow-xl backdrop-blur-md transition hover:bg-white/16 focus:outline-none focus:ring-2 focus:ring-cyan-200/70 sm:right-6 sm:top-6"
      title={enabled ? "Mute sound" : "Enable sound"}
    >
      <Icon size={18} />
    </motion.button>
  );
}

function IntroScreen({ onSubmit }) {
  const [value, setValue] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(value.trim() || "anything");
  };

  return (
    <motion.section
      key="intro"
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -28, scale: 0.98 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-dvh w-full items-center justify-center px-4 py-20"
    >
      <div className="glass w-full max-w-[35rem] rounded-[2rem] p-5 sm:p-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.58 }}
          className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-white/14 text-cyan-100 shadow-2xl"
        >
          <Sparkles size={26} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.58 }}
          className="font-display text-center text-5xl font-extrabold tracking-normal text-white sm:text-6xl"
        >
          Hey Harini 👋
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          className="mx-auto mt-4 max-w-sm text-center text-sm font-medium leading-6 text-slate-200/78 sm:text-base"
        >
          A tiny interactive thank-you note is waiting very politely.
        </motion.p>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.58, duration: 0.55 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Type anything..."
            className="min-h-14 flex-1 rounded-2xl border border-white/16 bg-slate-950/35 px-5 text-base font-semibold text-white outline-none transition placeholder:text-slate-300/55 focus:border-cyan-200/70 focus:bg-slate-950/46 focus:ring-4 focus:ring-cyan-200/15"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-300 via-sky-300 to-fuchsia-300 px-6 font-accent text-sm font-bold text-slate-950 shadow-[0_18px_40px_rgba(103,232,249,0.24)] transition focus:outline-none focus:ring-4 focus:ring-cyan-200/30"
          >
            <span>Launch</span>
            <Send size={17} />
          </motion.button>
        </motion.form>
      </div>
    </motion.section>
  );
}

function ConfettiBurst() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-[24%] z-20 h-4 w-4 -translate-x-1/2">
      {confetti.map((piece) => {
        const x = Math.cos((piece.angle * Math.PI) / 180) * piece.distance;
        const y = Math.sin((piece.angle * Math.PI) / 180) * piece.distance;

        return (
          <motion.span
            key={piece.id}
            className="absolute h-2.5 w-1.5 rounded-full"
            style={{ backgroundColor: piece.color }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.8 }}
            animate={{ x, y, opacity: [1, 1, 0], rotate: piece.rotate, scale: [1, 1.1, 0.7] }}
            transition={{ duration: 1.35, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}

function TypeText({ text }) {
  const shouldReduceMotion = useReducedMotion();
  const [shown, setShown] = useState(shouldReduceMotion ? text.length : 0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setShown(text.length);
      return undefined;
    }

    setShown(0);
    const timer = window.setInterval(() => {
      setShown((current) => {
        if (current >= text.length) {
          window.clearInterval(timer);
          return current;
        }

        return current + 1;
      });
    }, 28);

    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, text]);

  return <span className={shown < text.length ? "typing-caret" : ""}>{text.slice(0, shown)}</span>;
}

function RevealScreen({ typedValue, onReset }) {
  const message = "Just wanted to officially thank you for the Kinder Joy 😄\nSmall chocolate. Big happiness.";

  return (
    <motion.section
      key="reveal"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-dvh w-full items-center justify-center px-4 py-20"
    >
      <ConfettiBurst />
      <div className="glass relative w-full max-w-[42rem] overflow-hidden rounded-[2rem] p-5 text-center sm:p-9">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-orange-300 via-cyan-200 to-fuchsia-300" />

        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -18 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ delay: 0.18, type: "spring", stiffness: 210, damping: 14 }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-[1.65rem] bg-gradient-to-br from-orange-200 via-white to-orange-400 text-slate-950 shadow-[0_22px_60px_rgba(251,146,60,0.28)]"
        >
          <PartyPopper size={34} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-6 inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-100/18 bg-cyan-100/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-100"
        >
          <Check size={15} />
          <span>Mission accomplished</span>
        </motion.div>

        <h2 className="text-balance mx-auto mt-7 min-h-[10.5rem] max-w-[34rem] whitespace-pre-line font-display text-3xl font-extrabold leading-tight tracking-normal text-white sm:min-h-[11rem] sm:text-5xl">
          <TypeText text={message} />
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.55, duration: 0.5 }}
          className="mt-6 text-sm font-semibold text-slate-200/78 sm:text-base"
        >
          HR-approved gratitude message ✔
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.85, duration: 0.5 }}
          className="mx-auto mt-7 flex max-w-md flex-col items-center justify-center gap-3 rounded-3xl border border-white/14 bg-white/[0.07] px-4 py-4 sm:flex-row"
        >
          <span className="max-w-full truncate text-sm font-medium text-slate-300/80">
            Submitted input: <span className="font-bold text-white">{typedValue}</span>
          </span>
          <motion.button
            type="button"
            onClick={onReset}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className="rounded-full border border-white/18 bg-white/12 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/18 focus:outline-none focus:ring-4 focus:ring-cyan-200/20"
          >
            Replay
          </motion.button>
        </motion.div>
      </div>
    </motion.section>
  );
}

function playPop() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) {
    return;
  }

  const context = new AudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(420, context.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(820, context.currentTime + 0.08);
  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.18, context.currentTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.18);

  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.2);
}

export default function App() {
  const [stage, setStage] = useState("intro");
  const [typedValue, setTypedValue] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const hasRevealed = useRef(false);

  const pageLabel = useMemo(() => (stage === "intro" ? "Intro" : "Thank you revealed"), [stage]);

  const handleSubmit = (value) => {
    setTypedValue(value);
    setStage("reveal");
  };

  useEffect(() => {
    if (stage === "reveal" && soundEnabled && !hasRevealed.current) {
      hasRevealed.current = true;
      playPop();
    }

    if (stage === "intro") {
      hasRevealed.current = false;
    }
  }, [soundEnabled, stage]);

  return (
    <main
      aria-label={pageLabel}
      className="relative min-h-dvh overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(125,249,255,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(244,114,182,0.14),transparent_32%),linear-gradient(135deg,#080a17_0%,#111830_45%,#0a1021_100%)]"
    >
      <FloatingBackground />
      <SoundToggle enabled={soundEnabled} onToggle={() => setSoundEnabled((current) => !current)} />

      <AnimatePresence mode="wait">
        {stage === "intro" ? (
          <IntroScreen onSubmit={handleSubmit} />
        ) : (
          <RevealScreen typedValue={typedValue} onReset={() => setStage("intro")} />
        )}
      </AnimatePresence>
    </main>
  );
}
