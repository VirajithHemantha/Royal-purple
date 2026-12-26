import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { MapPin, Music, VolumeX } from 'lucide-react';
import { Toaster } from 'sonner';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { CountdownTimer } from './components/CountdownTimer';
import { DaySchedule } from './components/DaySchedule';
import { RSVPForm } from './components/RSVPForm';
import { BlessingForm } from './components/BlessingForm';
import { Families } from './components/Families';
import { Flourish } from './components/Flourish';
import { Reveal } from './components/Reveal';
import { SideThread, Strand, ThreadReveal } from './components/Thread';
import { Admin } from './Admin';

const EASE = [0.22, 1, 0.36, 1] as const;

// Uneven rings, like the contour lines of a rock on a survey map
const CONTOURS = [1, 1.55, 2.15, 2.8, 3.5, 4.25, 5.05];

function readGuestName() {
  const encodedGuest = new URLSearchParams(window.location.search).get('to');
  if (!encodedGuest) return '';
  try {
    return decodeURIComponent(atob(encodedGuest));
  } catch {
    return encodedGuest;
  }
}

export default function App() {
  return window.location.pathname === '/admin' ? <Admin /> : <Invitation />;
}

function Invitation() {
  const [guestName] = useState(readGuestName);
  const [showInvitation, setShowInvitation] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio('/paulyudin-wedding-485932.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audio.preload = 'auto';
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const playMusic = () => {
    setIsMusicPlaying(true);
    audioRef.current?.play().catch(console.error);
  };

  const toggleMusic = () => {
    if (!isMusicPlaying) return playMusic();
    audioRef.current?.pause();
    setIsMusicPlaying(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <Toaster position="top-center" />

      <AnimatePresence>
        {!showInvitation && (
          <EnvelopeOpening
            key="envelope"
            guestName={guestName}
            onComplete={() => setShowInvitation(true)}
            onMusicStart={playMusic}
          />
        )}
      </AnimatePresence>

      {showInvitation && (
        <main className="inv">
          <button
            type="button"
            onClick={toggleMusic}
            className="music"
            aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
          >
            {isMusicPlaying ? <Music size={18} /> : <VolumeX size={18} />}
          </button>

          <section className="hero">
            <motion.div
              className="hero__kicker"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6, duration: 1 }}
            >
              <p>Promise of Love</p>
              <Flourish />
            </motion.div>

            <div className="hero__names">
              <div className="hero__ties" aria-hidden="true">
                {[-7, 0, 7].map((angle, i) => (
                  <motion.i
                    key={angle}
                    style={{ rotate: angle }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.3 + i * 0.12, duration: 1.4, ease: EASE }}
                  />
                ))}
              </div>
              <motion.img
                src="/images/seal-at.webp"
                alt=""
                className="hero__seal"
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 1.2, ease: EASE }}
              />
              <h1>
                <motion.span
                  className="hero__a"
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7, duration: 1.4, ease: EASE }}
                >
                  Amasha
                </motion.span>
                <span className="sr-only"> and </span>
                <motion.span
                  className="hero__t"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.95, duration: 1.4, ease: EASE }}
                >
                  Tharindu
                </motion.span>
              </h1>
            </div>

            <motion.div
              className="hero__facts"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 1, ease: EASE }}
            >
              <Flourish />
              <p>Friday, 19 March 2027</p>
              <p>Rock House, Piliyandala</p>
              <Flourish />
            </motion.div>

            <motion.a
              href="#invitation"
              className="hero__scroll"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.4, duration: 1 }}
            >
              Scroll down
              <i aria-hidden="true" />
            </motion.a>
          </section>

          <section id="invitation" className="letter">
            <SideThread side="left" />
            <div className="letter__body">
              <Reveal>
                {guestName && <p className="letter__guest">We cordially invite {guestName}</p>}
                <p className="letter__open">
                  Joyfully invite you to share in their happiness as they unite in marriage
                </p>
              </Reveal>

              <Families />

              <Reveal className="letter__story">
                <h2 className="title">A Match Made In Heaven</h2>
                <p>
                  We are getting married and would love to celebrate with you. A romantic evening filled with love,
                  flowers, music, and the people who mean the most to us.
                </p>
                <p>
                  Thank you for being part of our most beautiful chapter. We're excited for a lifetime of love, joy,
                  and togetherness.
                </p>
              </Reveal>
            </div>
          </section>

          <DaySchedule />

          <section className="night">
            <SideThread side="right" />
            <Reveal><CountdownTimer /></Reveal>
          </section>

          <section className="place">
            <svg className="place__contours" viewBox="-600 -400 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {CONTOURS.map((s, i) => (
                <path
                  key={s}
                  transform={`rotate(${i * 5}) scale(${s})`}
                  vectorEffect="non-scaling-stroke"
                  d="M-118 12 C-124 -46 -62 -58 -22 -76 C28 -98 92 -72 112 -26 C130 18 104 52 58 66 C22 78 -8 62 -48 70 C-92 78 -114 54 -118 12Z"
                />
              ))}
            </svg>
            <ThreadReveal className="place__thread"><Strand d="M50 0 L50 100" /></ThreadReveal>
            <Reveal className="place__body">
              <MapPin size={30} strokeWidth={1.25} aria-hidden="true" />
              <h2 className="place__name">Rock House</h2>
              <p className="lede">Piliyandala</p>
              <a className="btn" href="https://maps.app.goo.gl/YZLnVfXq4oSoVDYd9?g_st=ic" target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>
            </Reveal>
          </section>

          <section id="rsvp" className="paper">
            <SideThread side="left" />
            <Reveal className="paper__head">
              <h2 className="title">RSVP</h2>
              <p className="lede">Kindly respond by 8th March 2027</p>
            </Reveal>
            <Reveal><RSVPForm /></Reveal>
          </section>

          <section className="paper paper--wishes">
            <SideThread side="right" />
            <Reveal className="paper__head">
              <h2 className="title">Blessings &amp; Wishes</h2>
              <p className="lede">Share your love and blessings with Amasha &amp; Tharindu</p>
            </Reveal>
            <Reveal><BlessingForm /></Reveal>
          </section>

          <footer className="end">
            <ThreadReveal className="end__knot">
              <Strand d="M50 0 C50 30 50 36 42 46 C28 64 6 66 6 48 C6 30 30 34 50 58 C70 82 94 74 94 52 C94 32 72 36 58 50 C50 58 50 72 50 100" />
            </ThreadReveal>
            <Reveal>
              <p className="end__line">We would be honored to celebrate this beautiful moment with you</p>
              <p className="end__names">Amasha <small>&amp;</small> Tharindu</p>
              <p className="lede">March 19, 2027, Rock House Piliyandala</p>
              <p className="end__credit">
                Want a beautiful wedding website like this? Create yours with{' '}
                <a target="_blank" rel="noreferrer" href="https://wa.me/94707819074">invitemint</a>
              </p>
            </Reveal>
          </footer>
        </main>
      )}
    </MotionConfig>
  );
}
