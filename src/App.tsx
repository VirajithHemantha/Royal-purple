import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  Heart,
  Calendar,
  MapPin,
  Clock,
  Music,
  VolumeX,
  Sparkles,
  Phone,
  Mail
} from 'lucide-react';
import { Toaster } from 'sonner';
import { EnvelopeOpening } from './components/EnvelopeOpening';
import { CountdownTimer } from './components/CountdownTimer';
import { PhotoGallery } from './components/PhotoGallery';

import { RSVPForm } from './components/RSVPForm';
import { BlessingForm } from './components/BlessingForm';
import { FloatingParticles } from './components/FloatingParticles';
import { ImageWithFallback } from './components/ImageWithFallback';
import { Admin } from './Admin';

export default function App() {
  // Admin Route
  if (window.location.pathname === '/admin') {
    return <Admin />;
  }

  // Parse Guest Name
  const searchParams = new URLSearchParams(window.location.search);
  const encodedGuest = searchParams.get('to');
  let guestName = '';
  if (encodedGuest) {
    try {
      guestName = decodeURIComponent(atob(encodedGuest));
    } catch (e) {
      guestName = encodedGuest; // Fallback
    }
  }

  const [showInvitation, setShowInvitation] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  useEffect(() => {
    audioRef.current = new Audio('/paulyudin-wedding-485932.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
    audioRef.current.preload = 'auto';

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleMusicStart = () => {
    setIsMusicPlaying(true);
    if (audioRef.current) {
      audioRef.current.play().catch(console.error);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(console.error);
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };



  if (!showInvitation) {
    return (
      <EnvelopeOpening
        onComplete={() => setShowInvitation(true)}
        onMusicStart={handleMusicStart}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100/40 relative overflow-x-hidden">
      <Toaster position="top-center" />
      <FloatingParticles />

      {/* Music Toggle Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        onClick={toggleMusic}
        className="fixed top-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8a5a19] text-white shadow-[0_4px_20px_rgba(212,175,55,0.4)] flex items-center justify-center hover:scale-110 transition-transform border border-amber-200/40"
      >
        {isMusicPlaying ? <Music className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
      </motion.button>

      {/* Parallax Background */}
      <motion.div
        className="fixed inset-0 pointer-events-none opacity-10"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/30 via-transparent to-transparent" />
      </motion.div>

      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex items-center justify-center px-4">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Hero Background"
            className="w-full h-full object-cover blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white/95" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 w-full max-w-5xl mx-auto mt-20 mb-20 px-4 sm:px-12 py-12 sm:py-16 bg-white/50 backdrop-blur-md rounded-[40px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-white/60 text-center"
        >
          {/* Decorative Top */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="mb-8 flex justify-center"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center shadow-lg">
              <Heart className="w-8 h-8 text-white" fill="white" />
            </div>
          </motion.div>

          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-[#D4AF37] text-xs sm:text-sm tracking-[0.4em] font-serif mb-6 uppercase"
          >
            Promise Of Love
          </motion.div>

          {/* Names */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="text-5xl sm:text-7xl md:text-8xl font-serif text-[#183d72] mb-12 leading-tight drop-shadow-sm"
          >
            Amasha
            <motion.div
              className="my-2 sm:my-4 text-3xl sm:text-5xl text-[#D4AF37] italic font-light"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              &
            </motion.div>
            Tharindu
          </motion.h1>

          {/* Families - Clearer Layout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-16 mb-12"
          >
            <div className="text-center">
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-[#D4AF37] uppercase mb-3">Loving Daughter Of</div>
              <div className="font-serif text-[#183d72] text-base sm:text-lg">
                Mr. Samantha Bopearachchi<br />& Mrs. Chamila Priyadarshani
              </div>
            </div>
            
            <div className="hidden sm:block w-px h-16 bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent"></div>
            
            <div className="text-center">
              <div className="text-[10px] sm:text-xs tracking-[0.2em] text-[#D4AF37] uppercase mb-3">Loving Son Of</div>
              <div className="font-serif text-[#183d72] text-base sm:text-lg">
                Mr. Anurasiri Dias<br />& Mrs. Ajanatha Damayanthi
              </div>
            </div>
          </motion.div>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="w-16 sm:w-32 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <div className="w-16 sm:w-32 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-center mb-8"
          >
            {guestName && (
              <div className="text-2xl sm:text-3xl font-serif text-[#D4AF37] mb-6 italic">
                We cordially invite {guestName}
              </div>
            )}
            <p className="text-base sm:text-lg md:text-xl text-gray-700 font-serif max-w-2xl mx-auto leading-relaxed px-2">
              Joyfully invite you to share in their happiness as they unite in marriage on
            </p>
          </motion.div>

          {/* Highlighted Date & Venue */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 }}
            className="inline-block px-6 py-5 sm:px-10 sm:py-6 bg-[#183d72]/[0.03] rounded-3xl border border-[#183d72]/10 backdrop-blur-sm"
          >
            <div className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#183d72] font-bold mb-2">
              Thursday, 03 September 2026
            </div>
            <div className="text-[#D4AF37] tracking-[0.2em] text-xs sm:text-sm font-semibold uppercase leading-relaxed">
              Arrival 4:00 PM • Poruwa 4:15 PM<br />
              Rock House, Piliyandala
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-[#D4AF37]"
          >
            <div className="w-6 h-10 border-2 border-[#D4AF37] rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-[#D4AF37] rounded-full" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Wedding Story Section */}
      <section className="py-24 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-5xl font-serif text-[#183d72] mb-12 uppercase tracking-widest">
              A Match Made In Heaven
            </h2>

            <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-12 shadow-xl border-2 border-[#D4AF37]/30 relative">
              <div className="absolute top-6 left-6 w-16 h-16 border-l-2 border-t-2 border-[#D4AF37]" />
              <div className="absolute top-6 right-6 w-16 h-16 border-r-2 border-t-2 border-[#D4AF37]" />
              <div className="absolute bottom-6 left-6 w-16 h-16 border-l-2 border-b-2 border-[#D4AF37]" />
              <div className="absolute bottom-6 right-6 w-16 h-16 border-r-2 border-b-2 border-[#D4AF37]" />

              <div className="space-y-6 text-lg text-gray-700 leading-relaxed font-serif">
                <p>
                  We are getting married and would love to celebrate with you.
                  A romantic evening filled with love, flowers, music, and the people who mean the most to us.
                </p>
                <p>
                  Thank you for being part of our most beautiful chapter.
                  We're excited for a lifetime of love, joy, and togetherness.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Event Details Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-serif text-[#183d72] text-center mb-16 uppercase tracking-widest"
          >
            Wedding Details
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-xl border-2 border-[#D4AF37]/30 text-center relative group"
            >
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#D4AF37] opacity-50" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#D4AF37] opacity-50" />

              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center text-white">
                <Calendar className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif text-[#183d72] mb-3">Date</h3>
              <p className="text-xl text-gray-700 font-serif">September 03, 2026</p>
              <p className="text-sm text-gray-500 mt-2 uppercase tracking-widest">Thursday</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-xl border-2 border-[#D4AF37]/30 text-center relative group"
            >
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#D4AF37] opacity-50" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#D4AF37] opacity-50" />

              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center text-white">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif text-[#183d72] mb-4">Time</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xl text-gray-700 font-serif">4:00 PM</p>
                  <p className="text-sm text-gray-500 mt-1 uppercase tracking-widest">Arrival & Gathering</p>
                </div>
                <div className="pt-3 border-t border-[#D4AF37]/20">
                  <p className="text-xl text-gray-700 font-serif">4:15 PM</p>
                  <p className="text-sm text-gray-500 mt-1 uppercase tracking-widest">Poruwa Ceremony</p>
                </div>
                <div className="pt-3 border-t border-[#D4AF37]/20">
                  <p className="text-xl text-gray-700 font-serif">5:30 PM</p>
                  <p className="text-sm text-gray-500 mt-1 uppercase tracking-widest">Bar</p>
                </div>
                <div className="pt-3 border-t border-[#D4AF37]/20">
                  <p className="text-xl text-gray-700 font-serif">8:00 PM - 10:30 PM</p>
                  <p className="text-sm text-gray-500 mt-1 uppercase tracking-widest">Buffet</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-xl border-2 border-[#D4AF37]/30 text-center relative group"
            >
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-[#D4AF37] opacity-50" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-[#D4AF37] opacity-50" />

              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center text-white">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif text-[#183d72] mb-3">Venue</h3>
              <p className="text-xl text-gray-700 font-serif">Rock House</p>
              <p className="text-sm text-gray-500 mt-2 uppercase tracking-widest">Piliyandala</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-24 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif text-[#183d72] mb-4 uppercase tracking-widest">
              Counting Down
            </h2>
            <p className="text-xl text-gray-600 font-serif">
              Until the marriage of Amasha & Tharindu
            </p>
          </motion.div>

          <CountdownTimer />
        </div>
      </section>



      {/* Location Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif text-[#183d72] mb-4 uppercase tracking-widest">
              Location
            </h2>
            <p className="text-xl text-gray-600 font-serif">
              Rock House Piliyandala
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white to-slate-50 rounded-2xl overflow-hidden shadow-xl border-2 border-[#D4AF37]/30"
          >
            {/* Decorative Map Visual */}
            <div className="relative bg-gradient-to-br from-[#f0f7f1] via-[#e8f4ea] to-[#ddeee0] py-16 flex flex-col items-center justify-center gap-4 border-b border-[#D4AF37]/20">
              {/* Grid lines for map feel */}
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: 'linear-gradient(#90b996 1px, transparent 1px), linear-gradient(90deg, #90b996 1px, transparent 1px)',
                  backgroundSize: '40px 40px'
                }}
              />
              {/* Ripple rings */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="absolute w-24 h-24 rounded-full bg-[#D4AF37]/30"
                />
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.4 }}
                  className="absolute w-16 h-16 rounded-full bg-[#D4AF37]/40"
                />
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="relative z-10"
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center shadow-xl">
                    <MapPin className="w-7 h-7 text-white" fill="white" />
                  </div>
                </motion.div>
              </div>
              <p className="relative z-10 text-[#183d72] font-serif text-lg font-semibold tracking-widest uppercase mt-2">
                Rock House
              </p>
              <p className="relative z-10 text-gray-500 text-sm uppercase tracking-widest">
                Piliyandala
              </p>
              <a
                href="https://maps.app.goo.gl/YZLnVfXq4oSoVDYd9?g_st=ic"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mt-2 inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white font-serif text-sm tracking-widest uppercase shadow-lg hover:scale-105 transition-transform"
              >
                <MapPin className="w-4 h-4" />
                Open in Google Maps
              </a>
            </div>

            <div className="p-8 text-center font-serif">
              <h3 className="text-2xl font-serif text-[#183d72] mb-3">
                Rock House
              </h3>
              <p className="text-gray-600 mb-4 uppercase tracking-widest text-sm">
                Piliyandala
              </p>

              <a
                href="https://maps.app.goo.gl/YZLnVfXq4oSoVDYd9?g_st=ic"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8941F] text-white font-serif text-sm tracking-widest uppercase shadow-lg hover:scale-105 transition-transform"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RSVP Section */}
      <section id="rsvp" className="py-24 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif text-[#183d72] mb-4 uppercase tracking-widest">
              RSVP
            </h2>
            <p className="text-xl text-gray-600 font-serif">
              Kindly respond by 17 August 2026
            </p>
          </motion.div>

          <RSVPForm />
        </div>
      </section>

      {/* Blessing Messages Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-serif text-[#183d72] mb-4 uppercase tracking-widest">
              Blessings & Wishes
            </h2>
            <p className="text-xl text-gray-600 font-serif">
              Share your love and blessings with Amasha & Tharindu
            </p>
          </motion.div>

          <BlessingForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">
              <Heart className="w-12 h-12 mx-auto text-[#D4AF37] mb-4" fill="#D4AF37" />
            </div>

            <p className="text-2xl font-serif text-[#183d72] mb-4">
              We would be honored to celebrate this beautiful moment with you
            </p>

            <div className="flex items-center justify-center gap-4 my-8">
              <div className="w-24 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              <div className="w-24 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            <div className="text-3xl font-serif text-[#183d72] mb-2 uppercase tracking-[0.2em]">
              Amasha & Tharindu
            </div>
            
            <p className="text-gray-500 font-serif tracking-widest text-sm uppercase">
              September 03, 2026 • Rock House Piliyandala
            </p>

            <p className="text-gray-500 text-xs mt-8 font-sans tracking-wider">
              Want a beautiful wedding website like this? Create yours with <a target="_blank" rel="noreferrer" className="text-[#D4AF37] hover:text-[#183d72] underline font-semibold transition-colors" href="https://wa.me/94707819074">invitemint</a>
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}