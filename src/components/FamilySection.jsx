import React, { useState } from 'react';
import { weddingData } from '../data/weddingData';
import { Phone, Users, Heart, Award, Sparkles } from 'lucide-react';
import { LotusIcon } from './Icons';

export const FamilySection = () => {
  const [activeTab, setActiveTab] = useState('elders');
  const { family } = weddingData;

  const tabs = [
    { id: 'elders', label: 'Elders & Pillars', icon: Award },
    { id: 'wellWishers', label: 'Well Wishers', icon: Users },
    { id: 'sisters', label: 'Sisters & Family', icon: Heart },
    { id: 'bhanej', label: 'Nephews (Bhanej)', icon: Sparkles },
    { id: 'maternal', label: 'Maternal Family', icon: Users },
    { id: 'hosts', label: 'Hosts & Contact', icon: Phone },
  ];

  return (
    <section id="family" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2.5 mb-2">
          <LotusIcon className="w-5 h-5 text-royal-gold" />
          <span className="font-serif font-bold text-xs uppercase tracking-[0.25em] text-royal-goldDark">
            The Family
          </span>
          <LotusIcon className="w-5 h-5 text-royal-gold" />
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-royal-maroon tracking-tight">
          Beloved Kin &amp; Relations
        </h2>
        <p className="font-serif italic text-xs sm:text-sm text-gray-600 mt-2">
          Khadsaliya &amp; Shah Families
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-serif text-xs font-bold transition-all duration-200 ${
                isActive
                  ? 'bg-royal-maroon text-royal-gold border border-royal-gold shadow-md scale-105'
                  : 'bg-white/90 text-royal-charcoal border border-royal-gold/30 hover:bg-royal-parchment'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-royal-gold' : 'text-royal-goldDark'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-royal-gold/40 shadow-xl">
        {/* Elders */}
        {activeTab === 'elders' && (
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-royal-maroon uppercase tracking-wider pb-2 border-b border-royal-gold/20">
              Elders &amp; Pillars of the Family
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {family.elders.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-royal-parchment/50 border border-royal-gold/20 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-royal-gold flex-shrink-0" />
                  <span className="font-serif text-sm font-semibold text-royal-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Well Wishers */}
        {activeTab === 'wellWishers' && (
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-royal-maroon uppercase tracking-wider pb-2 border-b border-royal-gold/20">
              Darshanabhilashi &amp; Next Generation
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {family.wellWishers.map((name, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-royal-parchment/50 border border-royal-gold/20 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-royal-gold flex-shrink-0" />
                  <span className="font-serif text-sm font-semibold text-royal-charcoal">{name}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sisters & Brothers-in-Law */}
        {activeTab === 'sisters' && (
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-royal-maroon uppercase tracking-wider pb-2 border-b border-royal-gold/20">
              Sisters &amp; Brothers-in-Law
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {family.sistersAndBrothersInLaw.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-royal-parchment/50 border border-royal-gold/20 flex items-center gap-3">
                  <Heart className="w-4 h-4 text-royal-crimson flex-shrink-0" />
                  <span className="font-serif text-sm font-semibold text-royal-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bhanej (Nephews) */}
        {activeTab === 'bhanej' && (
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-royal-maroon uppercase tracking-wider pb-2 border-b border-royal-gold/20">
              Beloved Nephews (Bhanej)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {family.bhanej.map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-gradient-to-br from-royal-parchment/80 to-white border border-royal-gold/60 text-center shadow-sm hover:scale-105 transition-transform duration-200">
                  <Sparkles className="w-5 h-5 text-royal-gold mx-auto mb-2" />
                  <span className="font-serif text-base font-bold text-royal-maroon block">
                    {item.name}
                  </span>
                  <span className="text-[11px] font-sans uppercase tracking-[0.2em] text-royal-goldDark font-bold mt-1 block">
                    {item.relation}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Maternal Family */}
        {activeTab === 'maternal' && (
          <div className="space-y-6">
            <h3 className="font-serif text-base font-bold text-royal-maroon uppercase tracking-wider pb-2 border-b border-royal-gold/20">
              Mosaal Paksh (Maternal Side)
            </h3>

            <div className="p-5 rounded-2xl bg-royal-parchment/50 border border-royal-gold/30">
              <h4 className="font-serif font-bold text-sm text-royal-crimson mb-2 uppercase tracking-wide">
                ✦ {family.maternalFamily.gudaliya.title} ✦
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-sans">
                {family.maternalFamily.gudaliya.members}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-royal-parchment/50 border border-royal-gold/30">
              <h4 className="font-serif font-bold text-sm text-royal-crimson mb-2 uppercase tracking-wide">
                ✦ {family.maternalFamily.surani.title} ✦
              </h4>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-sans">
                {family.maternalFamily.surani.members}
              </p>
            </div>
          </div>
        )}

        {/* Hosts & Contacts */}
        {activeTab === 'hosts' && (
          <div className="space-y-6">
            <h3 className="font-serif text-base font-bold text-royal-maroon uppercase tracking-wider pb-2 border-b border-royal-gold/20">
              Invitation Hosts &amp; Contacts
            </h3>
            <div className="space-y-4 pt-2">
              {family.hosts.map((host, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-royal-parchment/60 border border-royal-gold/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-base font-bold text-royal-maroon">
                      {host.name}
                    </h4>
                    <p className="text-xs text-gray-500 font-sans mt-0.5">
                      Khadsaliya Family, Bhavnagar
                    </p>
                  </div>

                  <a
                    href={`tel:${host.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-royal-maroon text-royal-gold border border-royal-gold font-serif text-xs font-bold hover:bg-royal-crimson transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-royal-gold" />
                    <span>{host.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
