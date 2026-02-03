import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "./components/Layout";
import { GlassCard } from "./components/GlassCard";
import { Button } from "./components/Button";

// Asset paths
const ASSETS = {
  firstSaree: "/assets/first_image.jpg",
  firstTogether: "/assets/together.png",
  secondSaree: "/assets/saree.jpg",
};

export default function App() {
  const [step, setStep] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Phase logic
  const getPhase = () => {
    if (step < 6) return "annoying";
    if (step === 6) return "transition";
    if (step < 10) return "emotional";
    return "final";
  };

  const nextStep = () => setStep((s) => s + 1);

  // Fake loading effect for step 5
  useEffect(() => {
    if (step === 5) {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress > 92) {
          progress = 92; // Freeze
          clearInterval(interval);
          setTimeout(() => {
            setLoadingProgress(100);
            setTimeout(nextStep, 500);
          }, 1200);
        }
        setLoadingProgress(progress);
      }, 200);
      return () => clearInterval(interval);
    }
  }, [step]);

  // Transition auto-advance for step 6
  useEffect(() => {
    if (step === 6) {
      const timer = setTimeout(nextStep, 2500); // 1.5s text + pause
      return () => clearTimeout(timer);
    }
  }, [step]);

  // Confetti celebration for Step 11
  useEffect(() => {
    if (step === 11) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [step]);

  const renderContent = () => {
    switch (step) {
      // SCREEN 1: ENTRY
      case 0:
        return (
          <GlassCard>
            <h1 className="text-2xl font-bold mb-2">Just a quick quiz.</h1>
            <p className="text-sm text-gray-500 mb-6">Please don't get annoyed.</p>
            <Button onClick={nextStep} animateType="wobble">Start 🙄</Button>
          </GlassCard>
        );

      // SCREEN 2: COFFEE OR TEA
      case 1:
        return (
          <GlassCard>
            <h2 className="text-xl font-medium mb-6">Coffee or tea?</h2>
            <div className="flex gap-4 justify-center">
              <Button onClick={nextStep} variant="secondary">Coffee ☕</Button>
              <Button onClick={nextStep} variant="secondary">Tea 🍵</Button>
            </div>
            <p className="mt-4 text-xs text-gray-400">Choice does nothing meaningful.</p>
          </GlassCard>
        );

      // SCREEN 3: WORSE OPTION
      case 2:
        return (
          <GlassCard>
            <h2 className="text-xl font-medium mb-6">Pick the worse option:</h2>
            <div className="flex flex-col gap-3">
              <Button onClick={nextStep} variant="secondary" className="text-sm">Alarm ringing in a dream</Button>
              <Button onClick={nextStep} variant="secondary" className="text-sm">Phone at 2% with no charger</Button>
            </div>
          </GlassCard>
        );

      // SCREEN 4: OVERTHINKING
      case 3:
        return (
          <GlassCard>
            <h2 className="text-xl font-medium mb-6">Do you overthink questions like this?</h2>
            <div className="flex gap-4 justify-center">
              <Button onClick={nextStep} variant="secondary" animateType="none">No</Button>
              <Button onClick={nextStep} variant="secondary" animateType="none">Also no</Button>
            </div>
          </GlassCard>
        );

      // SCREEN 5: ANNOYING CONFIRMATION
      case 4:
        return (
          <GlassCard>
            <h2 className="text-xl font-medium mb-6">Are you absolutely sure about your previous answer?</h2>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => { }} animateType="shake" variant="secondary">Yes</Button>
              <Button onClick={nextStep} variant="primary">Yes (final)</Button>
            </div>
          </GlassCard>
        );

      // SCREEN 6: FAKE LOADING
      case 5:
        return (
          <GlassCard>
            <h2 className="text-xl font-medium mb-4">Calculating results...</h2>
            <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mb-2 overflow-hidden">
              <motion.div
                className="bg-blue-600 h-2.5 rounded-full"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            <p className="text-xs text-gray-500">Please wait. This is important.</p>
          </GlassCard>
        );

      // SCREEN 7: TRANSITION
      case 6:
        return (
          <GlassCard className="bg-white/10 dark-mode-adjust border-none shadow-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-white text-center"
            >
              <p className="text-xl mb-4">Okay.</p>
              <p className="text-xl mb-8">I'll stop being annoying now.</p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="text-2xl font-light italic"
              >
                Just memories.
              </motion.p>
            </motion.div>
          </GlassCard>
        );

      // SCREEN 8: FIRST SAREE
      case 7:
        return (
          <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="relative p-2 bg-white/30 backdrop-blur-md rounded-xl shadow-2xl mb-6"
            >
              <img src={ASSETS.firstSaree} alt="First Saree" className="rounded-lg w-full max-h-[60vh] object-cover" />
            </motion.div>
            <GlassCard className="max-w-xs bg-white/80">
              <p className="text-lg font-medium leading-relaxed">
                This was the first picture you ever sent me.
              </p>
              <div className="h-4" />
              <p className="text-md text-gray-700">
                I don't think you realised it then,<br />
                but this is where it started for me.
              </p>
              <div className="mt-8 animate-bounce text-gray-500 cursor-pointer" onClick={nextStep}>
                ↓
              </div>
            </GlassCard>
          </div>
        );

      // SCREEN 9: FIRST PHOTO TOGETHER
      case 8:
        return (
          <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5 }}
              className="relative p-2 bg-white/30 backdrop-blur-md rounded-xl shadow-2xl mb-6 transform rotate-[-2deg]"
            >
              <img src={ASSETS.firstTogether} alt="First Together" className="rounded-lg w-full max-h-[60vh] object-cover" />
            </motion.div>
            <GlassCard className="max-w-xs">
              <p className="text-lg italic text-gray-800">
                And this…<br />
                was the first time “you” became “us”.
              </p>
              <p className="mt-2 text-xs text-gray-500">I remember this moment more clearly than I should.</p>
              <div className="mt-4 animate-bounce text-gray-500 cursor-pointer" onClick={nextStep}>
                ↓
              </div>
            </GlassCard>
          </div>
        );

      // SCREEN 10: SECOND SAREE
      case 9:
        return (
          <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto">
            <motion.div
              className="rounded-full overflow-hidden w-64 h-64 border-4 border-white/50 shadow-[0_0_40px_rgba(255,215,0,0.3)] mb-8"
            >
              <img src={ASSETS.secondSaree} alt="Second Saree" className="w-full h-full object-cover" />
            </motion.div>
            <GlassCard>
              <p className="text-lg font-medium">
                Somehow, you just kept getting prettier.
              </p>
              <p className="mt-4 text-md text-gray-600">
                And I kept falling a little more.
              </p>
              <div className="mt-6 animate-bounce text-gray-500 cursor-pointer" onClick={nextStep}>
                ↓
              </div>
            </GlassCard>
          </div>
        );

      // SCREEN 11: FINAL QUESTION
      case 10:
        return (
          <GlassCard className="bg-black/40 border-white/10 text-white overflow-hidden relative">
            {/* Background floating hearts */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
            >
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-rose-500/20 text-4xl"
                  initial={{ y: 300, x: Math.random() * 300 - 150, opacity: 0 }}
                  animate={{ y: -300, opacity: [0, 1, 0] }}
                  transition={{
                    duration: 4 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "linear"
                  }}
                  style={{ left: "50%" }}
                >
                  ❤️
                </motion.div>
              ))}
            </motion.div>

            <p className="text-xl mb-4 text-white/80">So I guess there’s only one question left.</p>

            <motion.div
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 1.5, times: [0, 0.2, 0.8] }}
              className="text-4xl mb-4 h-8"
              onAnimationComplete={() => console.log("dots done")}
            >
              ...
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.8, type: "spring", bounce: 0.4 }}
            >
              <h1 className="text-4xl font-bold mb-8 leading-tight bg-gradient-to-r from-rose-300 to-rose-500 bg-clip-text text-transparent drop-shadow-sm">
                Will you go out with me<br />this Valentine’s Day?
              </h1>

              <div className="flex flex-col gap-5">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    scale: [1, 1.05, 1],
                    boxShadow: [
                      "0 0 0 rgba(244, 63, 94, 0.4)",
                      "0 0 20px rgba(244, 63, 94, 0.8)",
                      "0 0 0 rgba(244, 63, 94, 0.4)"
                    ]
                  }}
                  transition={{
                    scale: { repeat: Infinity, duration: 1.5, ease: "easeInOut" },
                    boxShadow: { repeat: Infinity, duration: 1.5, ease: "easeInOut" }
                  }}
                  onClick={() => setStep(11)}
                  className="bg-gradient-to-r from-rose-500 to-pink-600 text-white text-xl font-bold py-4 px-8 rounded-full shadow-lg mx-auto w-full max-w-xs relative overflow-hidden group"
                >
                  <span className="relative z-10">Yes 💖</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </motion.button>

                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.5 }}
                  onClick={() => setStep(11)}
                  className="text-white/60 hover:text-white text-sm underline decoration-transparent hover:decoration-white transition-all"
                >
                  (I was waiting for you to ask)
                </motion.button>
              </div>
            </motion.div>
          </GlassCard>
        );

      // SUCCESS
      case 11:
        return (
          <GlassCard className="bg-transparent border-none text-white">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="text-6xl mb-6"
            >
              💖
            </motion.div>
            <h1 className="text-3xl font-bold mb-4">It's a date!</h1>
            <p className="text-lg opacity-90">Thank you for staying till the end.</p>
          </GlassCard>
        );

      default:
        return null;
    }
  };

  return (
    <Layout phase={getPhase()}>
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5 }}
          className="w-full flex justify-center"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}
