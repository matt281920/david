// Option D — Sidebar profile layout
// Left fixed identity column (photo + ID + contact) · right scrolling content
// Feels like a personal brand site / résumé hybrid.

const OptionD = () => (
  <div
    style={{
      background: WF.paper,
      fontFamily: WF.body,
      color: WF.ink,
      minHeight: '100%',
      display: 'grid',
      gridTemplateColumns: '340px 1fr',
    }}
  >
    {/* SIDEBAR */}
    <aside
      style={{
        background: '#0d1326',
        color: '#fff',
        padding: '36px 28px',
        borderRight: `1.5px solid ${WF.ink}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 22,
      }}
    >
      {/* logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          style={{
            width: 28,
            height: 28,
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
        <span style={{ fontFamily: WF.hand, fontSize: 18, fontWeight: 700 }}>
          김영희
        </span>
      </div>

      <PhotoBox
        label="강사 사진"
        style={{
          aspectRatio: '1 / 1',
          border: '1px solid rgba(255,255,255,0.2)',
          background:
            'repeating-linear-gradient(135deg, transparent 0 10px, rgba(255,255,255,0.08) 10px 11px)',
        }}
      />

      {/* ID */}
      <div>
        <div style={{ fontFamily: WF.hand, fontSize: 26, fontWeight: 700 }}>김영희</div>
        <div
          style={{
            fontFamily: WF.ui,
            fontSize: 11,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#9bb6ff',
            marginTop: 6,
            fontWeight: 600,
          }}
        >
          AX · DX · 생성형 AI 강사
        </div>
      </div>

      {/* meta rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontFamily: WF.ui, fontSize: 12 }}>
        {[
          ['경력', '28년차'],
          ['전문', 'DX · 생성형 AI'],
          ['차별점', '중소기업 현장 적용'],
        ].map(([k, v], i) => (
          <div
            key={i}
            style={{
              display: 'grid',
              gridTemplateColumns: '64px 1fr',
              gap: 10,
              paddingBottom: 8,
              borderBottom: '1px dashed rgba(255,255,255,0.15)',
            }}
          >
            <span style={{ color: '#7a8db8' }}>{k}</span>
            <span style={{ color: '#fff', fontWeight: 600 }}>{v}</span>
          </div>
        ))}
      </div>

      {/* nav */}
      <div style={{ marginTop: 4 }}>
        <div
          style={{
            fontFamily: WF.ui,
            fontSize: 10,
            letterSpacing: '0.2em',
            color: '#7a8db8',
            fontWeight: 700,
            marginBottom: 10,
          }}
        >
          MENU
        </div>
        {['Home', 'About 약력', '강의 분야', '커리큘럼', '강의 문의'].map((t, i) => (
          <div
            key={i}
            style={{
              fontFamily: WF.hand,
              fontSize: 17,
              padding: '8px 0',
              color: i === 0 ? '#fff' : '#cdd9ff',
              fontWeight: i === 0 ? 700 : 500,
              borderLeft: i === 0 ? `2px solid ${WF.accent}` : '2px solid transparent',
              paddingLeft: 10,
            }}
          >
            {i === 0 && '· '}{t}
          </div>
        ))}
      </div>

      {/* contact CTA */}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <CTA
          label="강의 문의하기"
          filled
          size="md"
          style={{ background: '#fff', color: '#0d1326', borderColor: '#fff', justifyContent: 'center' }}
        />
        <div style={{ fontFamily: WF.ui, fontSize: 11, color: '#7a8db8', textAlign: 'center' }}>
          contact@kimyounghee.kr
        </div>
      </div>
    </aside>

    {/* MAIN */}
    <main style={{ padding: '64px 56px', overflow: 'hidden' }}>
      {/* hero one-liner */}
      <SectionLabel>HOME</SectionLabel>
      <h1
        style={{
          fontFamily: WF.hand,
          fontSize: 64,
          lineHeight: 1.1,
          fontWeight: 700,
          margin: '14px 0 18px',
          letterSpacing: '-0.01em',
          maxWidth: 760,
        }}
      >
        “현장에서 쓰이는 AI를<br />
        가르치는 <span style={{ color: WF.accent }}>강사</span>.”
      </h1>
      <div style={{ maxWidth: 620, marginBottom: 24 }}>
        <Squiggle w="92%" h={8} />
        <Squiggle w="84%" h={8} style={{ marginTop: 10 }} />
        <Squiggle w="58%" h={8} style={{ marginTop: 10 }} />
      </div>
      <Note>중소기업 담당자가 처음 보는 화면 · 신뢰감 + CTA</Note>

      {/* Section: 강의 분야 */}
      <div style={{ marginTop: 56 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            borderBottom: `1.5px solid ${WF.ink}`,
            paddingBottom: 12,
            marginBottom: 24,
          }}
        >
          <h2 style={{ fontFamily: WF.hand, fontSize: 28, fontWeight: 700, margin: 0 }}>
            강의 분야
          </h2>
          <span style={{ fontFamily: WF.ui, fontSize: 12, color: WF.ink3 }}>
            전체 커리큘럼 →
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
          {[
            ['DX 전략', '경영진 · 관리자 대상'],
            ['생성형 AI 실무', 'ChatGPT · Claude · 실습'],
            ['업무 자동화', '엑셀 · 문서 · 보고서'],
            ['AI 역량강화', '중소기업 맞춤 워크숍'],
          ].map(([t, s], i) => (
            <div
              key={i}
              style={{
                padding: '22px 20px',
                borderBottom: i < 2 ? `1px dashed ${WF.rule2}` : 'none',
                borderRight: i % 2 === 0 ? `1px dashed ${WF.rule2}` : 'none',
                display: 'flex',
                gap: 14,
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 28,
                  border: `1.5px solid ${WF.ink}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontFamily: WF.ui,
                  fontSize: 11,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <div style={{ fontFamily: WF.hand, fontSize: 20, fontWeight: 700 }}>{t}</div>
                <div
                  style={{
                    fontFamily: WF.ui,
                    fontSize: 12,
                    color: WF.ink3,
                    marginTop: 4,
                  }}
                >
                  {s}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section: 약력 timeline preview */}
      <div style={{ marginTop: 56 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            borderBottom: `1.5px solid ${WF.ink}`,
            paddingBottom: 12,
            marginBottom: 24,
          }}
        >
          <h2 style={{ fontFamily: WF.hand, fontSize: 28, fontWeight: 700, margin: 0 }}>
            약력 (요약)
          </h2>
          <span style={{ fontFamily: WF.ui, fontSize: 12, color: WF.ink3 }}>
            About 페이지 →
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[
            ['2024 – ', '○○대학 AI융합 겸임교수'],
            ['2018 – ', '대기업 · 공공 AI 자문 / 강의'],
            ['2010 – 2018', '기업 교육 컨설팅'],
            ['1997 – 2010', '인사 · 교육 분야 실무'],
          ].map(([y, t], i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '140px 1fr',
                padding: '14px 0',
                borderBottom: `1px solid ${WF.rule2}`,
                fontFamily: WF.ui,
                fontSize: 13,
                gap: 16,
              }}
            >
              <span style={{ color: WF.accent, fontWeight: 700 }}>{y}</span>
              <span style={{ color: WF.ink2 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 40 }}>
        <Footer />
      </div>
    </main>
  </div>
);

window.OptionD = OptionD;
