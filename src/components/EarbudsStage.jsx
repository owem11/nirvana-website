import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const COLORWAYS = {
  black: {
    case: '/assets/case_black.png',
    left: '/assets/bud_left_black.png',
    right: '/assets/bud_right_black.png',
  },
  white: {
    case: '/assets/case_white.png',
    left: '/assets/bud_left_white.png',
    right: '/assets/bud_right_white.png',
  },
};

const ALL_IMAGES = [
  ...Object.values(COLORWAYS.black),
  ...Object.values(COLORWAYS.white),
];

function DualColorImage({ blackSrc, whiteSrc, alt, colorway, imgClassName }) {
  const isWhite = colorway === 'white';
  return (
    <div className="relative h-full w-full">
      <img
        src={blackSrc}
        alt={isWhite ? '' : alt}
        aria-hidden={isWhite}
        draggable={false}
        className={`pointer-events-none block h-full w-full object-contain select-none transition-opacity duration-300 ease-out ${imgClassName} ${
          isWhite ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        src={whiteSrc}
        alt={isWhite ? alt : ''}
        aria-hidden={!isWhite}
        draggable={false}
        className={`pointer-events-none absolute inset-0 block h-full w-full object-contain select-none transition-opacity duration-300 ease-out ${imgClassName} ${
          isWhite ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export default function EarbudsStage() {
  const stageRef = useRef(null);
  const floatAssemblyRef = useRef(null);
  const shadowRef = useRef(null);
  const caseRef = useRef(null);
  const leftBudRef = useRef(null);
  const rightBudRef = useRef(null);
  const leftFloatRef = useRef(null);
  const rightFloatRef = useRef(null);

  const [colorway, setColorway] = useState('black');

  // Preload all 6 transparent product PNGs on mount for flicker-free switching
  useEffect(() => {
    ALL_IMAGES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Gentle entrance + continuous idle floating animation on case and earbuds
  useEffect(() => {
    const floatEl = floatAssemblyRef.current;
    const shadowEl = shadowRef.current;
    const caseEl = caseRef.current;
    const leftEl = leftBudRef.current;
    const rightEl = rightBudRef.current;
    const leftFloatEl = leftFloatRef.current;
    const rightFloatEl = rightFloatRef.current;
    if (!floatEl || !shadowEl || !caseEl || !leftEl || !rightEl || !leftFloatEl || !rightFloatEl) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(caseEl, {
        y: 18,
        scale: 0.96,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
      });
      gsap.from(leftEl, {
        y: 60,
        scale: 0.86,
        opacity: 0,
        rotation: -10,
        duration: 0.85,
        delay: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
      gsap.from(rightEl, {
        y: 60,
        scale: 0.86,
        opacity: 0,
        rotation: 10,
        duration: 0.85,
        delay: 0.16,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Continuous gentle idle breathing float on whole assembly (±6px)
      gsap.to(floatEl, {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(shadowEl, {
        scale: 0.94,
        opacity: 0.56,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Offset floating rhythm on each earbud
      gsap.to(leftFloatEl, {
        y: -7,
        duration: 2.35,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(rightFloatEl, {
        y: 6,
        duration: 2.65,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const caseDropShadow =
    colorway === 'white'
      ? 'drop-shadow-[0_20px_28px_rgba(10,10,14,0.18)] drop-shadow-[0_2px_6px_rgba(10,10,14,0.09)]'
      : 'drop-shadow-[0_24px_30px_rgba(10,10,14,0.22)]';

  const budDropShadow =
    colorway === 'white'
      ? 'drop-shadow-[0_14px_20px_rgba(10,10,14,0.17)] drop-shadow-[0_2px_5px_rgba(10,10,14,0.08)]'
      : 'drop-shadow-[0_16px_22px_rgba(10,10,14,0.24)]';

  return (
    <div className="flex flex-col items-center">
      {/* Static Layered Floating Product Showcase */}
      <div
        ref={stageRef}
        className="relative flex min-h-[380px] w-full items-center justify-center overflow-visible select-none md:min-h-[480px]"
        role="region"
        aria-label="boAt Nirvana Lucid earbuds and charging case"
      >
        <div className="relative h-[340px] w-full max-w-[440px] sm:h-[420px] sm:max-w-[500px]">
          {/* Soft Ground Contact Shadow */}
          <div
            ref={shadowRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-1/2 h-11 w-[240px] -translate-x-1/2 rounded-full opacity-75 sm:bottom-6 sm:h-12 sm:w-[290px]"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(10,10,14,0.26) 0%, rgba(10,10,14,0.12) 45%, rgba(10,10,14,0) 75%)',
            }}
          />

          {/* Idle Breathing Float Assembly */}
          <div ref={floatAssemblyRef} className="relative h-full w-full">
            {/* Anchor Layer: Charging Case */}
            <div
              ref={caseRef}
              className="absolute bottom-[4%] left-1/2 z-10 w-[64%] max-w-[300px] -translate-x-1/2 sm:bottom-[5%] sm:w-[66%] sm:max-w-[325px]"
            >
              <DualColorImage
                blackSrc={COLORWAYS.black.case}
                whiteSrc={COLORWAYS.white.case}
                alt="boAt Nirvana Lucid charging case"
                colorway={colorway}
                imgClassName={caseDropShadow}
              />
            </div>

            {/* Left Earbud Layer */}
            <div
              ref={leftBudRef}
              className="absolute top-[5%] left-[4%] z-20 w-[36%] max-w-[168px] -rotate-[5deg] sm:top-[4%] sm:left-[5%] sm:w-[37%] sm:max-w-[186px]"
            >
              <div ref={leftFloatRef}>
                <DualColorImage
                  blackSrc={COLORWAYS.black.left}
                  whiteSrc={COLORWAYS.white.left}
                  alt="boAt Nirvana Lucid left earbud"
                  colorway={colorway}
                  imgClassName={budDropShadow}
                />
              </div>
            </div>

            {/* Right Earbud Layer */}
            <div
              ref={rightBudRef}
              className="absolute top-[3%] right-[4%] z-20 w-[36%] max-w-[168px] rotate-[6deg] sm:top-[2%] sm:right-[5%] sm:w-[37%] sm:max-w-[186px]"
            >
              <div ref={rightFloatRef}>
                <DualColorImage
                  blackSrc={COLORWAYS.black.right}
                  whiteSrc={COLORWAYS.white.right}
                  alt="boAt Nirvana Lucid right earbud"
                  colorway={colorway}
                  imgClassName={budDropShadow}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Black / White Colorway Switcher */}
      <div
        className="mt-4 inline-flex items-center justify-center gap-3"
        role="group"
        aria-label="Earbuds colorway selector"
      >
        <button
          type="button"
          onClick={() => setColorway('black')}
          aria-label="Black colorway"
          aria-pressed={colorway === 'black'}
          title="Black"
          className={`h-6 w-6 cursor-pointer rounded-full bg-[#0A0A0A] transition-transform hover:scale-105 ${
            colorway === 'black'
              ? 'ring-2 ring-[#DC2626] ring-offset-2 ring-offset-white'
              : 'border border-neutral-300'
          }`}
        />
        <button
          type="button"
          onClick={() => setColorway('white')}
          aria-label="White colorway"
          aria-pressed={colorway === 'white'}
          title="White"
          className={`h-6 w-6 cursor-pointer rounded-full bg-[#F4F4F5] transition-transform hover:scale-105 ${
            colorway === 'white'
              ? 'ring-2 ring-[#DC2626] ring-offset-2 ring-offset-white border border-neutral-300'
              : 'border border-neutral-300'
          }`}
        />
      </div>
    </div>
  );
}
