import React, { useRef, useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart } from 'lucide-react';

export const ScratchCard = () => {
  const canvasRef = useRef(null);
  const [isScratched, setIsScratched] = useState(false);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const drawFoil = () => {
      if (cancelled || isDrawingRef.current || strokeCountRef.current > 0) return;

      const logicalW = 265;
      const logicalH = 112;
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.setTransform(2, 0, 0, 2, 0, 0);

      const grad = ctx.createLinearGradient(0, 0, logicalW, logicalH);
      grad.addColorStop(0, '#D4AF37');
      grad.addColorStop(0.3, '#FFF2B2');
      grad.addColorStop(0.5, '#AA771C');
      grad.addColorStop(0.7, '#FEDB37');
      grad.addColorStop(1, '#8B6508');

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, logicalW, logicalH);

      ctx.strokeStyle = '#5E0B15';
      ctx.lineWidth = 1.75;
      ctx.strokeRect(6, 6, logicalW - 12, logicalH - 12);

      ctx.fillStyle = '#4A0810';
      ctx.font = 'bold 14px "Noto Serif Gujarati", "Rasa", serif';
      ctx.textAlign = 'center';
      ctx.fillText('આશીર્વાદ માટે સ્ક્રેચ કરો', logicalW / 2, logicalH / 2 - 5);

      ctx.font = '600 10.5px "Anek Gujarati", sans-serif';
      ctx.fillStyle = '#5E0B15';
      ctx.fillText('જોવા માટે આંગળી ફેરવો', logicalW / 2, logicalH / 2 + 15);
      ctx.restore();
    };

    drawFoil();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(drawFoil);
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const scratch = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || isScratched) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 265;
    const y = ((clientY - rect.top) / rect.height) * 112;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2, false);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 3 === 0) {
      checkScratched(ctx, canvas);
    }
  };

  const checkScratched = (ctx, canvas) => {
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    let transparentCount = 0;
    const totalPixels = data.length / 4;

    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) transparentCount += 4;
    }

    const percent = Math.round((transparentCount / totalPixels) * 100);

    if (percent > 35 && !isScratched) {
      setIsScratched(true);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.55 },
        colors: ['#D4AF37', '#851824', '#FFBF00', '#F9F1D8'],
      });
    }
  };

  const handleMouseDown = (e) => {
    isDrawingRef.current = true;
    scratch(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    if (!isDrawingRef.current) return;
    scratch(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    isDrawingRef.current = false;
  };

  const handleTouchStart = (e) => {
    if (e.touches.length > 0) {
      isDrawingRef.current = true;
      scratch(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e) => {
    if (!isDrawingRef.current || e.touches.length === 0) return;
    scratch(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleTouchEnd = () => {
    isDrawingRef.current = false;
  };

  return (
    <div className="relative w-full max-w-[265px] mx-auto select-none">
      <div className="relative rounded-xl overflow-hidden border border-royal-gold/65 shadow-lg bg-[#FFFDF9]/95 px-2.5 py-2 text-center h-[112px] flex flex-col items-center justify-center">
        {/* Hidden Blessing Revealed Below Canvas */}
        <div className="flex flex-col items-center justify-center gap-1">
          <Heart className="w-3.5 h-3.5 text-royal-crimson fill-royal-crimson shrink-0" aria-hidden="true" />
          <p className="font-serif text-[12px] sm:text-[13px] font-bold text-royal-maroon leading-snug px-1">
            &ldquo;દ્રષ્ટિ અને કેનિલનું દામ્પત્ય જીવન સદા સુખમય અને સ્નેહભર્યું રહે તેવી હાર્દિક શુભેચ્છા!&rdquo;
          </p>
          <div className="pt-0.5 border-t border-royal-goldDark/30">
            <span className="font-royal text-[9.5px] font-bold tracking-normal text-royal-goldDark whitespace-nowrap">
              દ્રષ્ટિ &amp; કેનિલ • ૩ ફેબ્રુઆરી, ૨૦૨૭
            </span>
          </div>
        </div>

        {/* Scratchable Retina Canvas Overlay */}
        <canvas
          ref={canvasRef}
          width={530}
          height={224}
          aria-label="શુભેચ્છા જોવા માટે સોનેરી કાર્ડ સ્ક્રેચ કરો"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`absolute inset-0 w-full h-full cursor-pointer transition-opacity duration-700 ${
            isScratched ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          style={{ touchAction: 'none' }}
        />
      </div>

      {!isScratched && (
        <p className="text-[10px] text-royal-goldDark font-body font-semibold tracking-normal text-center mt-1.5 flex items-center justify-center gap-1">
          <Sparkles className="w-2.5 h-2.5 text-royal-gold" aria-hidden="true" />
          <span>શુભેચ્છા જોવા સ્ક્રેચ કરો</span>
        </p>
      )}
    </div>
  );
};
