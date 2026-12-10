import React, { useState } from 'react';
import { Send, Share2, Heart, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LotusIcon } from './Icons';

export const RsvpSection = () => {
  const [guestName, setGuestName] = useState('');
  const [memberCount, setMemberCount] = useState('1');
  const [wishes, setWishes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSendWish = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    // Trigger celebratory golden confetti
    confetti({
      particleCount: 65,
      spread: 75,
      origin: { y: 0.8 },
      colors: ['#D4AF37', '#851824', '#FFBF00', '#F9F1D8'],
    });

    const targetPhone = "919824294464"; // Pilakbhai Khadsaliya
    const message = encodeURIComponent(
      `💐 *Wedding Blessings & RSVP*\n\n` +
      `Dear Khadsaliya Family,\n` +
      `We are pleased to confirm our attendance to celebrate the wedding of Drashti & Kenil.\n\n` +
      `👤 *Guest Name:* ${guestName}\n` +
      `👨‍👩‍👧‍👦 *Attending:* ${memberCount}\n` +
      `💌 *Blessings:* ${wishes || 'Wishing the wonderful couple eternal love, happiness, and prosperity!'}\n\n` +
      `Warm regards 🙏`
    );

    window.open(`https://api.whatsapp.com/send?phone=${targetPhone}&text=${message}`, '_blank');
    setSubmitted(true);
  };

  const handleShareInvite = () => {
    const shareText = encodeURIComponent(
      `🪔 *Royal Wedding Invitation - Khadsaliya Family* 🪔\n\n` +
      `With the divine grace of Shree Umiya Mataji & Lord Swaminarayan:\n\n` +
      `*Drashti* (D/o Sangeetaben & Pilakbhai Khadsaliya / Dayaben & Darshanbhai Khadsaliya)\n` +
      `weds\n` +
      `*Kenil* (S/o Bhavanaben & Late Mayurbhai Shantilal Shah)\n\n` +
      `🗓️ *Date:* Wednesday, February 3, 2027\n` +
      `📍 *Venue:* Govardhan Farm, Talaja Road, Adhewada, Bhavnagar\n\n` +
      `Please join us to celebrate and shower your heartfelt blessings on the newlyweds.\n\n` +
      `👉 *View Invitation & Event Schedule:* ${window.location.href}`
    );

    window.open(`https://api.whatsapp.com/send?text=${shareText}`, '_blank');
  };

  return (
    <section id="rsvp" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto">
      <div className="bg-gradient-to-b from-royal-parchment/90 to-white rounded-3xl p-6 sm:p-12 border-2 border-royal-gold/60 shadow-2xl relative overflow-hidden">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <LotusIcon className="w-5 h-5 text-royal-gold" />
            <span className="font-serif font-bold text-xs uppercase tracking-[0.25em] text-royal-goldDark">
              Attendance &amp; Wishes
            </span>
            <LotusIcon className="w-5 h-5 text-royal-gold" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-royal-maroon tracking-tight">
            Send RSVP &amp; Blessings
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-gray-600 mt-2">
            Confirm your presence and share warm blessings directly with the family
          </p>
        </div>

        {/* Share Invitation Banner */}
        <div className="mb-8 p-5 rounded-2xl bg-royal-maroon text-royal-gold border border-royal-gold/60 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="text-center sm:text-left">
            <h4 className="font-serif font-bold text-sm sm:text-base text-gold-gradient">
              📲 Share This Invitation With Family &amp; Friends
            </h4>
            <p className="text-xs text-royal-goldLight/80 font-sans mt-0.5">
              Send the digital wedding card with one tap via WhatsApp
            </p>
          </div>

          <button
            onClick={handleShareInvite}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-royal-gold text-royal-maroon font-serif text-xs sm:text-sm font-bold shadow hover:bg-royal-goldLight transition-all"
          >
            <Share2 className="w-4 h-4 text-royal-maroon" />
            <span>Share on WhatsApp</span>
          </button>
        </div>

        {/* RSVP Form */}
        <form onSubmit={handleSendWish} className="space-y-4 max-w-xl mx-auto">
          <div>
            <label className="block font-serif font-bold text-xs uppercase tracking-wider text-royal-charcoal mb-1">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="e.g. Ramesh Patel"
              className="w-full px-4 py-3 rounded-xl border border-royal-gold/50 focus:border-royal-maroon focus:ring-2 focus:ring-royal-maroon/20 outline-none font-sans text-sm bg-white"
            />
          </div>

          <div>
            <label className="block font-serif font-bold text-xs uppercase tracking-wider text-royal-charcoal mb-1">
              Number of Guests Attending
            </label>
            <select
              value={memberCount}
              onChange={(e) => setMemberCount(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-royal-gold/50 focus:border-royal-maroon focus:ring-2 focus:ring-royal-maroon/20 outline-none font-sans text-sm bg-white"
            >
              <option value="1 Guest">1 Guest</option>
              <option value="2 Guests">2 Guests</option>
              <option value="Family (3-4 Members)">Family (3 to 4 Members)</option>
              <option value="Entire Family (5+ Members)">Entire Family (5+ Members)</option>
            </select>
          </div>

          <div>
            <label className="block font-serif font-bold text-xs uppercase tracking-wider text-royal-charcoal mb-1">
              Your Blessings &amp; Message for the Couple
            </label>
            <textarea
              rows="3"
              value={wishes}
              onChange={(e) => setWishes(e.target.value)}
              placeholder="Wishing Drashti & Kenil a lifetime filled with eternal joy, health, and harmony..."
              className="w-full px-4 py-3 rounded-xl border border-royal-gold/50 focus:border-royal-maroon focus:ring-2 focus:ring-royal-maroon/20 outline-none font-sans text-sm bg-white resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-royal-crimson text-royal-gold font-serif text-sm sm:text-base font-bold shadow-xl hover:bg-royal-maroon border border-royal-gold transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            <Send className="w-4 h-4 text-royal-gold group-hover:translate-x-1 transition-transform" />
            <span>Send RSVP &amp; Wishes via WhatsApp</span>
          </button>

          {submitted && (
            <div className="flex items-center justify-center gap-2 text-green-700 font-serif text-sm font-semibold mt-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4" />
              <span>Thank you for sharing your warm blessings!</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
};
