import React from 'react';

export const CreditsSection: React.FC = () => {
  return (
    <section
      id="about-credits"
      aria-labelledby="about-credits-heading"
      className="relative bg-[#080A0C] cdf-page-shell min-h-[calc(100vh-4rem)] overflow-x-clip"
    >
      <div className="absolute inset-0 cdf-bg-grid pointer-events-none" />
      <div className="absolute inset-0 cdf-bg-overlay pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto cdf-page-container cdf-section-stack">
        {/* Page Header */}
        <div className="border-b border-[rgba(255,255,255,0.12)] pb-5 space-y-2">
          <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-[#00FF66] uppercase">
            ABOUT · CREDITS
          </p>
          <h1 id="about-credits-heading" className="cdf-section-title font-extrabold text-[#FFFFFF]">
            About · Credits
          </h1>
        </div>

        {/* Role Split: 내가 한 일 / AI가 한 일 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="cdf-card min-w-0 p-5 sm:p-6 space-y-3">
            <h2 className="cdf-card-title font-extrabold text-[#FFFFFF] flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 bg-[#00FF66]" aria-hidden="true" />
              <span>내가 한 일</span>
            </h2>
            <ul className="space-y-2 cdf-body-text text-[#D1D5DB] list-disc pl-4">
              <li>
                웹페이지 기획 및 정보 구조 설계(Home, Lineup, Time Table, Contents, Info, MD 구성 및 화면 흐름 결정)
              </li>
              <li>
                디자인 방향·수정 판단(다크/네온 톤 기준, 예매 호버 팝오버 동작, 모바일·태블릿 세로 레이아웃 및 줄바꿈 조정, 첫 화면 이미지 용량 500KB 이하 축소, 주최사 오인 방지를 위한 출처 표기 수정, 모바일 터치 영역 확대 지시)
              </li>
              <li>
                창작물 콘셉트 기획 및 프롬프트 작성, 대체텍스트(alt) 검토, GitHub 저장소·Actions 배포 확인
              </li>
            </ul>
          </div>

          <div className="cdf-card min-w-0 p-5 sm:p-6 space-y-3">
            <h2 className="cdf-card-title font-extrabold text-[#FFFFFF] flex items-center gap-2">
              <span className="inline-block w-1.5 h-1.5 bg-[#00FF66]" aria-hidden="true" />
              <span>AI가 한 일</span>
            </h2>
            <ul className="space-y-2 cdf-body-text text-[#D1D5DB] list-disc pl-4">
              <li>
                Google AI Studio(Gemini) 기반 UI 컴포넌트 구조·스타일·인터랙션 코드 생성 및 프롬프트에 따른 수정 반영
              </li>
              <li>
                GitHub Pages 자동 배포용 워크플로우(.github/workflows/deploy.yml) 및 경로 설정(import.meta.env.BASE_URL) 코드 초안 작성
              </li>
              <li>
                요청한 이미지·영상 소스 생성 및 코드 내 alt 속성·에셋 경로 반영 보조(Google AI Studio 이미지 생성으로 히어로·Contents 이미지 5종 제작, FFmpeg로 히어로 루프 영상 및 첫 프레임 포스터 가공·압축)
              </li>
            </ul>
          </div>
        </div>

        {/* Asset, Font, Source & Notice Details */}
        <div className="cdf-card p-5 sm:p-6">
          <dl className="grid grid-cols-1 gap-y-3 cdf-body-text text-[#D1D5DB]">
            <div className="min-w-0">
              <dt className="inline text-[#FFFFFF] font-semibold">이미지·영상 : </dt>
              <dd className="inline">
                AI 생성 이미지·영상 활용 (Google AI Studio 이미지 생성으로 히어로·Contents 대표 이미지 5종 제작, FFmpeg로 히어로 루프 영상 및 첫 프레임 포스터 가공·압축)
              </dd>
            </div>

            <div className="min-w-0">
              <dt className="inline text-[#FFFFFF] font-semibold">글꼴 : </dt>
              <dd className="inline">
                Plus Jakarta Sans, JetBrains Mono, Bebas Neue, Do Hyeon, Teko, Nanum Gothic Coding (Google Fonts · SIL Open Font License 1.1)
              </dd>
            </div>

            <div className="min-w-0">
              <dt className="inline text-[#FFFFFF] font-semibold">행사 정보·공지 출처 : </dt>
              <dd className="inline">COUNTDOWN FANTASY 2026-2027 공식 공지(민트페이퍼 / 공식 SNS)</dd>
            </div>

            <div className="min-w-0 pt-3 border-t border-[rgba(255,255,255,0.10)]">
              <dt className="inline text-[#FFFFFF] font-semibold">안내 : </dt>
              <dd className="inline">
                본 페이지는 웹 디자인 수업 과제로 제작한 프로토타입이며, 실제 예매 및 공식 운영은 각 공식 예매처와 주최 측 안내를 따릅니다.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};
