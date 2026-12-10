import React from 'react';
import { weddingData } from '../data/weddingData';
import {
  ShehnaiIcon,
  KalashIcon,
  DholakIcon,
  HaldiBowlIcon,
  HavanKundIcon,
  FeastIcon,
  LotusIcon
} from './Icons';
import { Calendar, MapPin, Clock, ArrowUpRight } from 'lucide-react';

export const EventsTimeline = () => {
  const getEventIcon = (type) => {
    switch (type) {
      case 'shehnai':
        return <ShehnaiIcon className="w-7 h-7 text-royal-gold" />;
      case 'kalash':
        return <KalashIcon className="w-7 h-7 text-royal-gold" />;
      case 'dholak':
        return <DholakIcon className="w-7 h-7 text-royal-gold" />;
      case 'haldi':
        return <HaldiBowlIcon className="w-7 h-7 text-royal-gold" />;
      case 'havan':
        return <HavanKundIcon className="w-7 h-7 text-royal-gold" />;
      case 'feast':
        return <FeastIcon className="w-7 h-7 text-royal-gold" />;
      default:
        return <LotusIcon className="w-7 h-7 text-royal-gold" />;
    }
  };

  const getGoogleCalendarUrl = (event) => {
    const title = encodeURIComponent(`Drashti & Kenil Wedding - ${event.title}`);
    const details = encodeURIComponent(`${event.title}: ${event.subtitle} at ${event.venueName}`);
    const location = encodeURIComponent(`${event.venueName}, ${event.address}`);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${event.calendarStart}/${event.calendarEnd}&details=${details}&location=${location}`;
  };

  return (
    <section id="events" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-px w-10 bg-royal-gold/60" />
          <LotusIcon className="w-5 h-5 text-royal-gold" />
          <span className="font-serif font-bold text-xs uppercase tracking-[0.25em] text-royal-goldDark">
            Ceremonies &amp; Schedule
          </span>
          <LotusIcon className="w-5 h-5 text-royal-gold" />
          <span className="h-px w-10 bg-royal-gold/60" />
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-royal-maroon tracking-tight">
          Auspicious Celebrations
        </h2>
        <p className="font-serif italic text-xs sm:text-sm text-gray-600 mt-2">
          February 1 – February 3, 2027 • Bhavnagar, Gujarat
        </p>
      </div>

      {/* Modern High-End Event Timeline Cards */}
      <div className="relative border-l-2 border-royal-gold/30 ml-4 sm:ml-28 pl-6 sm:pl-10 space-y-8">
        {weddingData.events.map((event, idx) => (
          <div key={event.id} className="relative group">
            {/* Timeline Node Badge */}
            <div className="absolute -left-[35px] sm:-left-[53px] top-4 w-12 h-12 rounded-full bg-white border border-royal-gold/70 shadow-md flex items-center justify-center p-2 group-hover:scale-110 group-hover:bg-royal-parchment transition-all duration-300">
              {getEventIcon(event.icon)}
            </div>

            {/* Event Card */}
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-royal-gold/35 shadow-md hover:shadow-xl hover:border-royal-gold transition-all duration-300">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-royal-maroon text-royal-gold font-serif text-[11px] font-semibold tracking-wider uppercase">
                  {event.date}
                </span>
                <span className="text-xs font-semibold text-royal-goldDark tracking-wider uppercase flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-royal-goldDark" />
                  {event.time}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div className="mb-4">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-royal-maroon">
                  {event.title}
                </h3>
                <p className="text-xs font-serif italic text-gray-500 mt-0.5">
                  {event.subtitle}
                </p>
              </div>

              {/* Venue & Action Buttons */}
              <div className="pt-3 border-t border-royal-gold/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-royal-crimson flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-sans font-bold text-xs sm:text-sm text-royal-charcoal">
                      {event.venueName}
                    </h4>
                    <p className="text-xs text-gray-500 font-sans mt-0.5">
                      {event.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={getGoogleCalendarUrl(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-royal-parchment border border-royal-gold/50 text-royal-maroon font-serif text-xs font-bold hover:bg-royal-gold hover:text-white transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Add to Calendar</span>
                  </a>

                  <a
                    href={event.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-royal-maroon border border-royal-gold text-royal-gold font-serif text-xs font-bold hover:bg-royal-crimson transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>View Map</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
