// Option B — Bold Editorial Headline
// Massive typography hero · photo as small supporting block · credentials list
// More distinctive, content-first.

const OptionB = () => (
  <div style={{ background: WF.paper, fontFamily: WF.body, color: WF.ink, minHeight: '100%' }}>
    <NavBar active={0} />

    {/* HERO */}
    <div style={{ padding: '64px 64px 28px', position: 'relative' }}>
      <SectionLabel>김영희 · AX 강사 · 경력 28년</SectionLabel>
      <h1
        style={{
          fontFamily: WF.hand,
          fontSize: 96,
          lineHeight: 1.02,
          margin: '20px 0 0',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          maxWidth: '92%',
        }}
      >
        AI는 도구다.<br />
        <span style={{ color: WF.accent }}>현장이</span> 답이다.
      </h1>
    </div>

    {/* SUB row · photo + 한줄 + cta */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '220px 1fr auto',
        gap: 36,
        alignItems: 'end',
        padding: '20px 64px 72px',
      }}
    >
      <PhotoBox label="포트레이트" style={{ aspectRatio: '3 / 4' }} />
      <div>
        <Squiggle w="95%" h={8} />
        <Squiggle w="88%" h={8} style={{ marginTop: 10 }} />
        <Squiggle w="70%" h={8} style={{ marginTop: 10 }} />
        <div
          style={{
            marginTop: 18,
            fontFamily: WF.ui,
            fontSize: 12,
            color: WF.ink3,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          차별점 — 중소기업 현장 적용 AI 역량강화
        </div>
      </div>
      <CTA label="강의 문의하기" filled size="lg" />
    </div>

    {/* Credentials marquee-style strip */}
    <div
      style={{
        borderTop: `1.5px solid ${WF.ink}`,
        borderBottom: `1.5px solid ${WF.ink}`,
        padding: '18px 64px',
        display: 'flex',
        gap: 38,
        alignItems: 'center',
        fontFamily: WF.ui,
        fontSize: 13,
        color: WF.ink2,
        background: WF.paper2,
        overflow: 'hidden',
      }}
    >
      <span style={{ fontWeight: 700, color: WF.ink, whiteSpace: 'nowrap' }}>
        출강 기업 · 기관
      </span>
      {['◇ 대기업 A', '◇ 공공기관 B', '◇ 제조사 C', '◇ 금융사 D', '◇ 중소벤처부', '◇ 상공회의소', '◇ 대학 E'].map(
        (t, i) => (
          <span key={i} style={{ whiteSpace: 'nowrap' }}>
            {t}
          </span>
        ),
      )}
    </div>

    {/* TWO-col: 강의 분야 list vs 약력 list */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        padding: '64px 64px',
        gap: 56,
      }}
    >
      <div>
        <SectionLabel>강의 분야</SectionLabel>
        <h3
          style={{ fontFamily: WF.hand, fontSize: 30, fontWeight: 700, margin: '12px 0 22px' }}
        >
          이런 걸 가르칩니다
        </h3>
        {[
          ['01', '생성형 AI 실무 워크숍'],
          ['02', '중소기업 DX 로드맵'],
          ['03', 'AI 활용 업무 자동화'],
          ['04', '리더를 위한 AI 전략'],
        ].map(([n, t], i) => (
          <div
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '52px 1fr auto',
              alignItems: 'center',
              padding: '16px 0',
              borderBottom: `1px dashed ${WF.ink3}`,
              gap: 14,
            }}
          >
            <span
              style={{
                fontFamily: WF.ui,
                fontSize: 12,
                color: WF.accent,
                fontWeight: 700,
              }}
            >
              {n}
            </span>
            <span style={{ fontFamily: WF.hand, fontSize: 19, fontWeight: 700 }}>{t}</span>
            <span style={{ color: WF.ink3 }}>→</span>
          </div>
        ))}
      </div>

      <div>
        <SectionLabel>주요 약력</SectionLabel>
        <h3
          style={{ fontFamily: WF.hand, fontSize: 30, fontWeight: 700, margin: '12px 0 22px' }}
        >
          걸어온 길
        </h3>
        {[
          ['28년', 'AX · DX 강의 / 컨설팅'],
          ['前', '대기업 AI 자문 위원'],
          ['저서', 'AI 현장 적용서 외 N권'],
          ['수상', '교육 분야 수상 이력'],
        ].map(([k, v], i) => (
          <div
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '80px 1fr',
              padding: '14px 0',
              borderBottom: `1px solid ${WF.rule2}`,
              alignItems: 'baseline',
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: WF.hand,
                fontSize: 18,
                fontWeight: 700,
                color: WF.accent,
              }}
            >
              {k}
            </span>
            <span style={{ fontFamily: WF.ui, fontSize: 14, color: WF.ink2 }}>{v}</span>
          </div>
        ))}
        <Note style={{ marginTop: 18 }}>About 페이지로 연결 (전체 약력)</Note>
      </div>
    </div>

    <Footer />
  </div>
);

window.OptionB = OptionB;
