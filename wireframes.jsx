// Wireframe primitives — sketchy, low-fi components for AX강사 홈페이지 options
// Hand-drawn vibe via Caveat (EN) / Gaegu (KR) + dashed boxes + small navy accent.

const WF = {
  ink: '#1a1a1a',
  ink2: '#3a3a3a',
  ink3: '#6b6b6b',
  paper: '#fafaf7',
  paper2: '#f3f1ea',
  rule: '#1a1a1a',
  rule2: '#9a9a9a',
  accent: 'oklch(0.42 0.09 250)',   // deep navy — corporate, not Samsung
  accentSoft: 'oklch(0.93 0.025 250)',
  hand: '"Gaegu","Caveat",cursive',
  body: '"Gaegu","Caveat",cursive',
  ui: '"Inter","Pretendard",system-ui,sans-serif',
};

// ---------- atoms ----------
const Box = ({ children, style, dashed = false, fill, ...rest }) => (
  <div
    style={{
      border: `1.5px ${dashed ? 'dashed' : 'solid'} ${WF.ink}`,
      background: fill || 'transparent',
      borderRadius: 2,
      ...style,
    }}
    {...rest}
  >
    {children}
  </div>
);

const Line = ({ w = '100%', h = 1.5, dashed = false, style }) => (
  <div
    style={{
      width: w,
      height: 0,
      borderTop: `${h}px ${dashed ? 'dashed' : 'solid'} ${WF.ink}`,
      ...style,
    }}
  />
);

// Squiggle text-line placeholder — varies in length for natural feel
const Squiggle = ({ w = '100%', h = 8, color = WF.ink2, style }) => (
  <div
    style={{
      width: w,
      height: h,
      background: color,
      borderRadius: h,
      opacity: 0.55,
      ...style,
    }}
  />
);

const TextLines = ({ lines = 3, widths, gap = 8, color = WF.ink2 }) => {
  const ws = widths || Array.from({ length: lines }, (_, i) => `${85 - i * 10}%`);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap }}>
      {ws.map((w, i) => (
        <Squiggle key={i} w={w} h={6} color={color} />
      ))}
    </div>
  );
};

// "Photo" placeholder — diagonal-line filled box w/ X marker (figma-style)
const PhotoBox = ({ label = '강사 사진', style, kind = 'portrait' }) => (
  <div
    style={{
      position: 'relative',
      background:
        'repeating-linear-gradient(135deg, transparent 0 10px, rgba(26,26,26,0.08) 10px 11px)',
      border: `1.5px solid ${WF.ink}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style,
    }}
  >
    <svg
      width="100%"
      height="100%"
      style={{ position: 'absolute', inset: 0 }}
      preserveAspectRatio="none"
    >
      <line x1="0" y1="0" x2="100%" y2="100%" stroke={WF.ink} strokeWidth="1" opacity="0.4" />
      <line x1="100%" y1="0" x2="0" y2="100%" stroke={WF.ink} strokeWidth="1" opacity="0.4" />
    </svg>
    <span
      style={{
        position: 'relative',
        fontFamily: WF.ui,
        fontSize: 11,
        color: WF.ink2,
        background: WF.paper,
        padding: '3px 8px',
        letterSpacing: '0.02em',
      }}
    >
      {label}
    </span>
  </div>
);

// CTA button — hand-drawn-ish
const CTA = ({ label = '강의 문의하기', filled = true, size = 'md', style }) => {
  const pad = size === 'lg' ? '14px 28px' : size === 'sm' ? '8px 14px' : '11px 22px';
  const fs = size === 'lg' ? 18 : size === 'sm' ? 13 : 15;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: pad,
        background: filled ? WF.accent : 'transparent',
        color: filled ? '#fff' : WF.ink,
        border: filled ? `1.5px solid ${WF.accent}` : `1.5px solid ${WF.ink}`,
        borderRadius: 2,
        fontFamily: WF.hand,
        fontSize: fs,
        fontWeight: 700,
        ...style,
      }}
    >
      {label} <span style={{ fontSize: fs - 2 }}>→</span>
    </div>
  );
};

// ---------- molecules ----------
const NavBar = ({ items = ['Home', 'About', '강의 분야', '강의 문의'], active = 0, logo = '김영희' }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 32px',
      borderBottom: `1.5px solid ${WF.ink}`,
      background: WF.paper,
      fontFamily: WF.hand,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div
        style={{
          width: 26,
          height: 26,
          border: `1.5px solid ${WF.ink}`,
          background: WF.accent,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontFamily: WF.ui,
          fontWeight: 700,
          fontSize: 12,
        }}
      >
        AX
      </div>
      <span style={{ fontSize: 19, fontWeight: 700 }}>{logo}</span>
    </div>
    <div style={{ display: 'flex', gap: 26, alignItems: 'center' }}>
      {items.map((it, i) => (
        <span
          key={i}
          style={{
            fontSize: 16,
            color: i === active ? WF.accent : WF.ink2,
            fontWeight: i === active ? 700 : 500,
            borderBottom: i === active ? `2px solid ${WF.accent}` : 'none',
            paddingBottom: 2,
          }}
        >
          {it}
        </span>
      ))}
      <span
        style={{
          padding: '6px 14px',
          border: `1.5px solid ${WF.ink}`,
          fontSize: 14,
          fontWeight: 700,
        }}
      >
        문의 →
      </span>
    </div>
  </div>
);

// Hand-written annotation flag (small post-it style)
const Note = ({ children, color = '#fff7c7', style }) => (
  <div
    style={{
      fontFamily: WF.hand,
      fontSize: 12,
      color: WF.ink2,
      background: color,
      border: `1px dashed ${WF.ink3}`,
      padding: '3px 8px',
      display: 'inline-block',
      transform: 'rotate(-1.5deg)',
      ...style,
    }}
  >
    ✎ {children}
  </div>
);

const SectionLabel = ({ children }) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      fontFamily: WF.ui,
      fontSize: 11,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: WF.accent,
      fontWeight: 700,
    }}
  >
    <span style={{ width: 24, height: 1.5, background: WF.accent }} /> {children}
  </div>
);

const Card = ({ title, lines = 3, icon = '◇', style }) => (
  <Box style={{ padding: 18, background: WF.paper, ...style }}>
    <div style={{ fontSize: 22, marginBottom: 10 }}>{icon}</div>
    <div style={{ fontFamily: WF.hand, fontSize: 18, fontWeight: 700, marginBottom: 10 }}>
      {title}
    </div>
    <TextLines lines={lines} />
  </Box>
);

const Footer = () => (
  <div
    style={{
      borderTop: `1.5px solid ${WF.ink}`,
      padding: '18px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: WF.hand,
      fontSize: 13,
      color: WF.ink3,
      background: WF.paper2,
    }}
  >
    <span>© 김영희 · AX 강사</span>
    <span>contact@kimyounghee.kr · 010-xxxx-xxxx</span>
  </div>
);

Object.assign(window, {
  WF, Box, Line, Squiggle, TextLines, PhotoBox, CTA, NavBar, Note, SectionLabel, Card, Footer,
});
