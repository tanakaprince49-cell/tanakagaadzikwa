import React from 'react';

const WIND_BANDS = [
  { top: '6%', width: '62vw', height: '140px', duration: '11s', delay: '-2s', opacity: 0.34, color: 'rgba(34, 9, 166, 0.55)', tilt: '-6deg' },
  { top: '20%', width: '54vw', height: '110px', duration: '8.5s', delay: '-5s', opacity: 0.28, color: 'rgba(45, 14, 221, 0.48)', tilt: '-4deg' },
  { top: '38%', width: '70vw', height: '160px', duration: '13s', delay: '-1s', opacity: 0.32, color: 'rgba(24, 11, 140, 0.56)', tilt: '-7deg' },
  { top: '54%', width: '58vw', height: '130px', duration: '9.5s', delay: '-6s', opacity: 0.3, color: 'rgba(37, 99, 235, 0.38)', tilt: '-5deg' },
  { top: '70%', width: '66vw', height: '150px', duration: '12s', delay: '-3.5s', opacity: 0.32, color: 'rgba(34, 9, 166, 0.52)', tilt: '-6deg' },
  { top: '86%', width: '56vw', height: '120px', duration: '10s', delay: '-7.5s', opacity: 0.26, color: 'rgba(29, 78, 216, 0.42)', tilt: '-4deg' },
];

const WIND_STREAKS = [
  {
    id: 'streak-1',
    d: 'M-260,110 C120,65 360,165 760,92 C1100,28 1340,125 1740,68',
    strokeWidth: 2.8,
    duration: '6.2s',
    delay: '0s',
    gradient: 'url(#wind-grad-cobalt)',
    opacity: 0.65,
  },
  {
    id: 'streak-2',
    d: 'M-300,210 C80,255 340,155 720,215 C1060,268 1320,160 1760,202',
    strokeWidth: 2.0,
    duration: '5.1s',
    delay: '-1.8s',
    gradient: 'url(#wind-grad-deepblue)',
    opacity: 0.58,
  },
  {
    id: 'streak-3',
    d: 'M-240,340 C160,295 440,388 820,322 C1140,266 1380,355 1740,298',
    strokeWidth: 3.4,
    duration: '7.4s',
    delay: '-3.1s',
    gradient: 'url(#wind-grad-ice)',
    opacity: 0.46,
  },
  {
    id: 'streak-4',
    d: 'M-280,455 C100,492 380,398 760,448 C1120,495 1350,408 1750,435',
    strokeWidth: 2.2,
    duration: '5.7s',
    delay: '-4.2s',
    gradient: 'url(#wind-grad-cobalt)',
    opacity: 0.6,
  },
  {
    id: 'streak-5',
    d: 'M-260,575 C140,520 420,620 800,562 C1140,510 1390,602 1740,548',
    strokeWidth: 3.0,
    duration: '6.8s',
    delay: '-2.4s',
    gradient: 'url(#wind-grad-deepblue)',
    opacity: 0.54,
  },
  {
    id: 'streak-6',
    d: 'M-300,705 C90,745 370,655 740,700 C1080,740 1330,660 1760,692',
    strokeWidth: 2.2,
    duration: '5.9s',
    delay: '-0.9s',
    gradient: 'url(#wind-grad-ice)',
    opacity: 0.52,
  },
  {
    id: 'streak-7',
    d: 'M-240,825 C150,780 430,872 820,812 C1150,762 1380,848 1750,795',
    strokeWidth: 2.6,
    duration: '7.1s',
    delay: '-5.1s',
    gradient: 'url(#wind-grad-cobalt)',
    opacity: 0.52,
  },
];

const GUST_CURLS = [
  {
    id: 'curl-1',
    d: 'M-180,165 C90,145 270,192 480,162 C620,142 690,104 655,78 C625,56 575,80 595,112',
    duration: '7.6s',
    delay: '-1.2s',
  },
  {
    id: 'curl-2',
    d: 'M-200,515 C110,492 310,548 540,508 C695,482 770,440 732,412 C698,388 646,416 668,450',
    duration: '8.4s',
    delay: '-4.6s',
  },
  {
    id: 'curl-3',
    d: 'M-180,760 C120,735 330,785 570,748 C725,724 800,680 765,654 C735,632 686,658 708,690',
    duration: '8.9s',
    delay: '-2.9s',
  },
];

const WIND_MOTES = [
  { top: '12%', size: 6, duration: '7.2s', delay: '-0.5s', color: 'rgba(96, 165, 250, 0.55)' },
  { top: '24%', size: 4, duration: '5.8s', delay: '-3.1s', color: 'rgba(147, 197, 253, 0.65)' },
  { top: '31%', size: 7, duration: '8.4s', delay: '-5.6s', color: 'rgba(45, 14, 221, 0.55)' },
  { top: '44%', size: 5, duration: '6.3s', delay: '-2.2s', color: 'rgba(96, 165, 250, 0.58)' },
  { top: '52%', size: 4, duration: '5.4s', delay: '-4.4s', color: 'rgba(129, 140, 248, 0.62)' },
  { top: '63%', size: 6, duration: '7.9s', delay: '-1.5s', color: 'rgba(96, 165, 250, 0.6)' },
  { top: '74%', size: 5, duration: '6.7s', delay: '-6.1s', color: 'rgba(59, 130, 246, 0.62)' },
  { top: '81%', size: 4, duration: '5.9s', delay: '-2.9s', color: 'rgba(147, 197, 253, 0.58)' },
  { top: '89%', size: 7, duration: '8.2s', delay: '-4.8s', color: 'rgba(96, 165, 250, 0.54)' },
  { top: '18%', size: 3, duration: '4.9s', delay: '-1.1s', color: 'rgba(219, 234, 254, 0.8)' },
  { top: '47%', size: 3, duration: '5.2s', delay: '-3.8s', color: 'rgba(219, 234, 254, 0.78)' },
  { top: '68%', size: 4, duration: '6.0s', delay: '-0.8s', color: 'rgba(219, 234, 254, 0.8)' },
];

export const CoolWindBackground: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Deep dark-blue pools matching #050336 / #0D0567 / #2209A6 shadows */}
      <div className="wind-orb-a absolute -top-40 left-[6%] w-[680px] h-[680px] rounded-full bg-[#180b8c]/38 blur-[145px]" />
      <div className="wind-orb-b absolute top-[22%] -right-24 w-[600px] h-[600px] rounded-full bg-[#2209a6]/32 blur-[150px]" />
      <div className="wind-orb-c absolute top-[54%] -left-24 w-[580px] h-[580px] rounded-full bg-[#1e3a8a]/34 blur-[150px]" />
      <div className="wind-orb-a absolute bottom-[-90px] left-[32%] w-[640px] h-[640px] rounded-full bg-[#0d0567]/62 blur-[155px]" />

      {/* Broad silky whooshing dark-blue wind bands */}
      {WIND_BANDS.map((band, idx) => (
        <div
          key={idx}
          className="wind-band absolute left-0 rounded-full blur-[62px]"
          style={
            {
              top: band.top,
              width: band.width,
              height: band.height,
              background: `linear-gradient(90deg, transparent 0%, ${band.color} 32%, rgba(147, 197, 253, 0.24) 58%, ${band.color} 78%, transparent 100%)`,
              '--wind-opacity': band.opacity,
              '--wind-duration': band.duration,
              '--wind-delay': band.delay,
              '--wind-tilt': band.tilt,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Crisp sweeping SVG dark-blue air streams & gust curls */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="wind-grad-cobalt" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0" />
            <stop offset="28%" stopColor="#60a5fa" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#bfdbfe" stopOpacity="0.78" />
            <stop offset="82%" stopColor="#818cf8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="wind-grad-deepblue" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2d0edd" stopOpacity="0" />
            <stop offset="30%" stopColor="#818cf8" stopOpacity="0.52" />
            <stop offset="58%" stopColor="#3b82f6" stopOpacity="0.76" />
            <stop offset="85%" stopColor="#93c5fd" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#2d0edd" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="wind-grad-ice" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
            <stop offset="25%" stopColor="#93c5fd" stopOpacity="0.5" />
            <stop offset="52%" stopColor="#e0f2fe" stopOpacity="0.72" />
            <stop offset="80%" stopColor="#60a5fa" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>

          <filter id="wind-soft-glow" x="-10%" y="-40%" width="120%" height="180%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g filter="url(#wind-soft-glow)">
          {WIND_STREAKS.map((streak) => (
            <path
              key={streak.id}
              d={streak.d}
              stroke={streak.gradient}
              strokeWidth={streak.strokeWidth}
              strokeLinecap="round"
              className="wind-streak"
              style={
                {
                  '--streak-opacity': streak.opacity,
                  '--streak-duration': streak.duration,
                  '--streak-delay': streak.delay,
                } as React.CSSProperties
              }
            />
          ))}

          {GUST_CURLS.map((curl) => (
            <path
              key={curl.id}
              d={curl.d}
              stroke="url(#wind-grad-cobalt)"
              strokeWidth={2.0}
              strokeLinecap="round"
              opacity={0.5}
              className="wind-curl"
              style={
                {
                  '--curl-duration': curl.duration,
                  '--curl-delay': curl.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </g>
      </svg>

      {/* Subtle cool-blue motes swept across by the wind */}
      {WIND_MOTES.map((mote, idx) => (
        <span
          key={idx}
          className="wind-mote absolute left-0 rounded-full blur-[0.8px]"
          style={
            {
              top: mote.top,
              width: `${mote.size * 3.5}px`,
              height: `${mote.size}px`,
              background: `linear-gradient(90deg, transparent 0%, ${mote.color} 70%, rgba(219, 234, 254, 0.85) 100%)`,
              '--mote-duration': mote.duration,
              '--mote-delay': mote.delay,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Subtle frosted texture */}
      <div className="absolute inset-0 frost-grain" />
    </div>
  );
};
