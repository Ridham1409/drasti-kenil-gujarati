import React from 'react';
import {
  GaneshaIcon,
  KashtbhanjanIcon,
  UmiyaMaaIcon,
  SwaminarayanIcon,
  SwastikIcon,
  MandalaSVG,
  LotusIcon,
  KalashIcon
} from './Icons';
import { weddingData } from '../data/weddingData';
import { Sparkles } from 'lucide-react';

export const HeroSection = () => {
  const { couple, blessings } = weddingData;

  return (
    <section className="relative min-h-screen pt-12 pb-20 px-4 sm:px-6 flex flex-col items-center justify-center overflow-hidden">
      {/* Background Rotating Mandala Accents */}
      <div className="absolute -top-32 -left-32 opacity-15 pointer-events-none animate-spinSlow">
        <MandalaSVG className="w-96 h-96" color="#D4AF37" />
      </div>
      <div className="absolute -bottom-32 -right-32 opacity-15 pointer-events-none animate-spinSlow" style={{ animationDirection: 'reverse' }}>
        <MandalaSVG className="w-96 h-96" color="#D4AF37" />
      </div>

      {/* Main Luxury Invitation Canvas */}
      <div className="relative max-w-4xl w-full bg-white/85 backdrop-blur-md border border-royal-gold/50 rounded-3xl shadow-2xl p-6 sm:p-14 text-center overflow-hidden">
        {/* Ornate Corner Elements */}
        <div className="ornate-corner-tl" />
        <div className="ornate-corner-tr" />
        <div className="ornate-corner-bl" />
        <div className="ornate-corner-br" />

        {/* 1. Divine Invocations Header */}
        <div className="flex flex-col items-center pb-8 border-b border-royal-gold/25">
          <div className="flex items-center gap-6 justify-center mb-4">
            <KashtbhanjanIcon className="w-10 h-10 text-royal-gold opacity-90 hidden sm:block" />
            <GaneshaIcon className="w-16 h-16 text-royal-gold filter drop-shadow-md" />
            <UmiyaMaaIcon className="w-10 h-10 text-royal-gold opacity-90 hidden sm:block" />
          </div>

          <p className="font-serif text-xs uppercase tracking-[0.3em] text-royal-goldDark font-bold mb-1">
            ॥ Shree Ganeshaya Namah ॥
          </p>

          <p className="font-serif italic text-xs sm:text-sm text-royal-crimson max-w-lg leading-relaxed mt-1">
            "{blessings.shlokaTranslation}"
          </p>
        </div>

        {/* 2. Divine Blessings Pill */}
        <div className="my-8 py-3.5 px-6 rounded-2xl bg-royal-parchment/80 border border-royal-gold/30 inline-flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-royal-charcoal font-medium">
          <span className="flex items-center gap-1.5 text-royal-maroon font-semibold">
            <SwastikIcon className="w-3.5 h-3.5 text-royal-gold" />
            Blessed by Kuldevi Maa Umiya &amp; Lord Swaminarayan
          </span>
          <span className="hidden sm:inline text-royal-gold">•</span>
          <span className="text-gray-600">
            Guided by P.P. Swami Keshavprakashdasji (K.P. Swami)
          </span>
        </div>

        {/* 3. The Grand Couple Showcase */}
        <div className="relative py-10 px-4 sm:px-8 my-6 bg-gradient-to-b from-royal-parchment/60 via-white to-royal-parchment/60 rounded-3xl border border-royal-gold/40 shadow-sm">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="h-px w-10 bg-royal-gold/50" />
            <span className="text-xs font-serif uppercase tracking-[0.25em] text-royal-goldDark font-bold">
              Together with their families
            </span>
            <span className="h-px w-10 bg-royal-gold/50" />
          </div>

          {/* Couple Names */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-14 my-4">
            {/* Bride */}
            <div className="flex flex-col items-center">
              <span className="text-[11px] uppercase font-serif tracking-[0.25em] text-royal-goldDark font-bold mb-1">
                The Bride
              </span>
              <h1 className="text-4xl sm:text-6xl font-serif font-black text-royal-maroon tracking-tight">
                {couple.bride.firstName}
              </h1>
              <p className="font-serif text-xs sm:text-sm text-gray-700 mt-2.5 max-w-xs leading-relaxed whitespace-pre-line">
                {couple.bride.parents}
              </p>
              <span className="text-[11px] font-sans tracking-wider text-royal-goldDark uppercase font-semibold mt-1">
                {couple.bride.residence}
              </span>
            </div>

            {/* Sacred Knot / Ring Emblem */}
            <div className="flex flex-col items-center my-2">
              <div className="w-14 h-14 rounded-full bg-royal-maroon text-royal-gold flex items-center justify-center shadow-lg border border-royal-gold">
                <span className="font-serif text-xl">💍</span>
              </div>
              <span className="text-[10px] uppercase font-serif tracking-[0.3em] text-royal-goldDark font-bold mt-2">
                Weds
              </span>
            </div>

            {/* Groom */}
            <div className="flex flex-col items-center">
              <span className="text-[11px] uppercase font-serif tracking-[0.25em] text-royal-goldDark font-bold mb-1">
                The Groom
              </span>
              <h1 className="text-4xl sm:text-6xl font-serif font-black text-royal-maroon tracking-tight">
                {couple.groom.firstName}
              </h1>
              <p className="font-serif text-xs sm:text-sm text-gray-700 mt-2.5 max-w-xs leading-relaxed whitespace-pre-line">
                {couple.groom.parents}
              </p>
              <span className="text-[11px] font-sans tracking-wider text-royal-goldDark uppercase font-semibold mt-1">
                {couple.groom.residence}
              </span>
            </div>
          </div>

          {/* Wedding Date Strip */}
          <div className="mt-10 pt-6 border-t border-royal-gold/30 max-w-lg mx-auto">
            <p className="font-serif text-base sm:text-xl font-bold text-royal-crimson tracking-wide">
              {couple.dateFormatted}
            </p>
            <p className="text-xs text-gray-500 font-sans tracking-wider uppercase mt-1">
              {couple.tithiFormatted} • Govardhan Farm, Bhavnagar
            </p>
          </div>
        </div>

        {/* Family Greeting */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <LotusIcon className="w-6 h-6" />
          <span className="font-serif font-bold text-xs uppercase tracking-[0.2em] text-royal-goldDark">
            Khadsaliya Family Cordially Invites You
          </span>
          <LotusIcon className="w-6 h-6" />
        </div>
      </div>
    </section>
  );
};
