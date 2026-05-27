// Option A — Classic Corporate
// Top nav · Hero(left photo / right text) · 3-card expertise · footer
// The conservative B2B default.

const OptionA = () => (
  <div style={{ background: WF.paper, fontFamily: WF.body, color: WF.ink, minHeight: '100%' }}>
    <NavBar active={0} />

    {/* HERO */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1.2fr',
        gap: 56,
        padding: '72px 64px 96px',
        alignItems: 'center',
      }}
    >
      <PhotoBox label="강사 사진 (정면 · 정장)" style={{ aspectRatio: '4 / 5', maxWidth: 380 }} />
      <div>
        <SectionLabel>AX · DX · 생성형 AI</SectionLabel>
        <h1
          style={{
            fontFamily: WF.hand,
            fontSize: 54,
            lineHeight: 1.15,
            margin: '18px 0 22px',
            fontWeight: 700,
            letterSpacing: '-0.01em',
          }}
        >
          현장에 적용되는 AI,<br />
          <span style={{ color: WF.accent }}>28년의 경험</span>으로 풀어냅니다.
        </h1>
        <div style={{ maxWidth: 480, marginBottom: 28 }}>
          <Squiggle w="92%" h={8} />
          <Squiggle w="74%" h={8} style={{ marginTop: 10 }} />
          <Squiggle w="60%" h={8} style={{ marginTop: 10 }} />
        </div>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <CTA label="강의 문의하기" filled size="lg" />
          <CTA label="프로필 보기" filled={false} size="lg" />
        </div>
        <Note style={{ marginTop: 26 }}>한 줄 소개 · 차별점 ‘중소기업 현장 적용’ 강조</Note>
      </div>
    </div>

    {/* STATS strip */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        borderTop: `1.5px solid ${WF.ink}`,
        borderBottom: `1.5px solid ${WF.ink}`,
        background: WF.accentSoft,
      }}
    >
      {[
        ['28년', '강의 경력'],
        ['500+', '출강 기업'],
        ['12,000+', '교육생'],
        ['4.9 / 5', '만족도'],
      ].map(([n, l], i) => (
        <div
          key={i}
          style={{
            padding: '26px 20px',
            borderRight: i < 3 ? `1.5px dashed ${WF.ink}` : 'none',
            textAlign: 'center',
          }}
        >
          <div
            style={{ fontFamily: WF.hand, fontSize: 34, fontWeight: 700, color: WF.accent }}
          >
            {n}
          </div>
          <div style={{ fontFamily: WF.ui, fontSize: 12, color: WF.ink2, marginTop: 4 }}>
            {l}
          </div>
        </div>
      ))}
    </div>

    {/* EXPERTISE */}
    <div style={{ padding: '72px 64px' }}>
      <SectionLabel>강의 분야</SectionLabel>
      <h2
        style={{ fontFamily: WF.hand, fontSize: 36, fontWeight: 700, margin: '14px 0 38px' }}
      >
        무엇을 가르치나요?
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
        <Card title="생성형 AI 실무 활용" icon="◇" />
        <Card title="중소기업 DX 전략" icon="◈" />
        <Card title="AI 역량강화 워크숍" icon="◆" />
      </div>
    </div>

    <Footer />
  </div>
);

window.OptionA = OptionA;
