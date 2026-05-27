// Option C — Magazine cover · Full-bleed dark hero with portrait
// Big dramatic intro, then curriculum grid.

const OptionC = () => (
  <div style={{ background: WF.paper, fontFamily: WF.body, color: WF.ink, minHeight: '100%' }}>
    <NavBar active={0} />

    {/* HERO — dark full-bleed */}
    <div
      style={{
        position: 'relative',
        background: '#0d1326',
        color: '#fff',
        padding: '0',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.05fr 1fr',
          minHeight: 560,
        }}
      >
        {/* left text */}
        <div
          style={{
            padding: '72px 64px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {/* subtle grid pattern */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)',
              backgroundSize: '40px 40px',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'relative',
              fontFamily: WF.ui,
              fontSize: 11,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#9bb6ff',
              fontWeight: 700,
              marginBottom: 18,
            }}
          >
            ◆ AX Instructor · Since 1997
          </div>
          <h1
            style={{
              position: 'relative',
              fontFamily: WF.hand,
              fontSize: 64,
              lineHeight: 1.1,
              margin: 0,
              fontWeight: 700,
              letterSpacing: '-0.01em',
            }}
          >
            김영희
          </h1>
          <div
            style={{
              position: 'relative',
              fontFamily: WF.hand,
              fontSize: 26,
              marginTop: 14,
              color: '#cdd9ff',
              fontWeight: 500,
              maxWidth: 520,
              lineHeight: 1.35,
            }}
          >
            “중소기업 현장에 닿는 AI,<br />
            28년의 답을 드립니다.”
          </div>
          <div
            style={{
              position: 'relative',
              display: 'flex',
              gap: 14,
              marginTop: 36,
              alignItems: 'center',
            }}
          >
            <CTA
              label="강의 문의하기"
              filled
              size="lg"
              style={{ background: '#fff', color: '#0d1326', borderColor: '#fff' }}
            />
            <span
              style={{
                fontFamily: WF.ui,
                fontSize: 12,
                color: '#9bb6ff',
                letterSpacing: '0.08em',
              }}
            >
              ↓ 강의 분야 살펴보기
            </span>
          </div>
        </div>

        {/* right photo — full-bleed */}
        <div style={{ position: 'relative' }}>
          <PhotoBox
            label="강사 사진 (풀블리드 · 색감 다크)"
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
          {/* floating ID card */}
          <div
            style={{
              position: 'absolute',
              bottom: 28,
              left: 28,
              right: 28,
              background: 'rgba(13,19,38,0.85)',
              border: '1px solid rgba(255,255,255,0.2)',
              padding: 16,
              backdropFilter: 'blur(4px)',
              fontFamily: WF.ui,
              fontSize: 12,
              display: 'grid',
              gridTemplateColumns: 'repeat(3,1fr)',
              gap: 16,
              color: '#cdd9ff',
            }}
          >
            <div>
              <div style={{ opacity: 0.5, fontSize: 10, letterSpacing: '0.1em' }}>전문분야</div>
              <div style={{ fontWeight: 700, color: '#fff', marginTop: 4 }}>DX · 생성형 AI</div>
            </div>
            <div>
              <div style={{ opacity: 0.5, fontSize: 10, letterSpacing: '0.1em' }}>경력</div>
              <div style={{ fontWeight: 700, color: '#fff', marginTop: 4 }}>28년차</div>
            </div>
            <div>
              <div style={{ opacity: 0.5, fontSize: 10, letterSpacing: '0.1em' }}>주제</div>
              <div style={{ fontWeight: 700, color: '#fff', marginTop: 4 }}>인공지능 활용</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* CURRICULUM grid */}
    <div style={{ padding: '72px 64px 28px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          marginBottom: 36,
        }}
      >
        <div>
          <SectionLabel>커리큘럼</SectionLabel>
          <h2
            style={{
              fontFamily: WF.hand,
              fontSize: 40,
              fontWeight: 700,
              margin: '12px 0 0',
            }}
          >
            6가지 강의 트랙
          </h2>
        </div>
        <span style={{ fontFamily: WF.ui, fontSize: 13, color: WF.ink3 }}>
          전체 보기 →
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 0 }}>
        {[
          ['01', '생성형 AI 입문', '비개발자 · 4h'],
          ['02', '업무 자동화', '실무 · 8h'],
          ['03', '리더십 AI 전략', '경영진 · 3h'],
          ['04', '제조 현장 AX', '맞춤형'],
          ['05', '데이터 리터러시', '기초 · 6h'],
          ['06', 'AI 거버넌스', '관리자 · 4h'],
        ].map(([n, t, m], i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          return (
            <div
              key={i}
              style={{
                padding: '28px 22px',
                borderTop: `1.5px solid ${WF.ink}`,
                borderBottom: row === 1 ? `1.5px solid ${WF.ink}` : 'none',
                borderRight: col < 2 ? `1px dashed ${WF.rule2}` : 'none',
                background: WF.paper,
              }}
            >
              <div
                style={{
                  fontFamily: WF.ui,
                  fontSize: 11,
                  letterSpacing: '0.15em',
                  color: WF.accent,
                  fontWeight: 700,
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontFamily: WF.hand,
                  fontSize: 22,
                  fontWeight: 700,
                  margin: '10px 0 6px',
                }}
              >
                {t}
              </div>
              <div style={{ fontFamily: WF.ui, fontSize: 12, color: WF.ink3 }}>{m}</div>
              <Squiggle w="100%" h={5} style={{ marginTop: 16, opacity: 0.4 }} />
              <Squiggle w="78%" h={5} style={{ marginTop: 8, opacity: 0.4 }} />
            </div>
          );
        })}
      </div>
    </div>

    {/* Closing CTA band */}
    <div
      style={{
        margin: '48px 64px 72px',
        padding: '36px 40px',
        border: `1.5px solid ${WF.ink}`,
        background: WF.accentSoft,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 24,
      }}
    >
      <div>
        <div style={{ fontFamily: WF.hand, fontSize: 28, fontWeight: 700 }}>
          귀사에 맞는 AX 교육을 설계해드립니다.
        </div>
        <div style={{ fontFamily: WF.ui, fontSize: 13, color: WF.ink2, marginTop: 6 }}>
          기업 맞춤형 커리큘럼 · 사내 출강 · 임원 워크숍
        </div>
      </div>
      <CTA label="강의 문의하기" filled size="lg" />
    </div>

    <Footer />
  </div>
);

window.OptionC = OptionC;
