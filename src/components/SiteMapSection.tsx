import React from 'react';

export const SiteMapSection: React.FC = () => {
  return (
    <section className="relative bg-[#080A0C] cdf-page-shell min-h-[calc(100vh-4rem)] overflow-x-clip">
      <div className="absolute inset-0 cdf-bg-grid pointer-events-none" />
      <div className="absolute inset-0 cdf-bg-overlay pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto cdf-page-container cdf-section-stack">
        <div className="border-b border-[rgba(255,255,255,0.12)] pb-5">
          <p className="font-mono text-[12px] font-bold tracking-[0.08em] text-[#00FF66] uppercase mb-2">
            SITE MAP · KINTEX 제2전시장
          </p>
          <h1 className="cdf-section-title font-extrabold text-[#FFFFFF]">
            공간 구성 안내
          </h1>
        </div>

        <div className="cdf-card p-3 sm:p-6">
          <svg
            viewBox="0 0 780 450"
            role="img"
            aria-label="COUNTDOWN FANTASY 2026-2027 킨텍스 제2전시장 공간 구성도: 전시장 왼쪽 위 GTX-A 킨텍스역(아래 방향 5번 출구, 우측 방향 4번 출구), HALL 6 티켓 부스 및 물품보관소, 오른쪽 위 HALL 7 WHITEMOON LOUNGE와 HALL 8 VIVID PLANET 27, 오른쪽 아래 HALL 9 STATION STARDUST"
            className="w-full h-auto block bg-[#080A0C] border border-[rgba(255,255,255,0.10)]"
          >
            <title>COUNTDOWN FANTASY 2026-2027 공간 구성도</title>

            {/* 전시장 기준 왼쪽 위: GTX-A 킨텍스역 (아래 방향 5번 출구, 우측 방향 4번 출구) */}
            <g>
              {/* 우측 방향 연결선 -> 4번 출구 */}
              <line
                x1="154"
                y1="62"
                x2="192"
                y2="62"
                stroke="#00FF66"
                strokeOpacity="0.7"
                strokeWidth="2"
              />
              {/* 아래 방향 연결선 -> 5번 출구 */}
              <line
                x1="93"
                y1="92"
                x2="93"
                y2="130"
                stroke="#00FF66"
                strokeOpacity="0.7"
                strokeWidth="2"
              />

              {/* GTX-A 킨텍스역 */}
              <g transform="translate(32, 32)">
                <rect
                  x="0"
                  y="0"
                  width="122"
                  height="60"
                  fill="#10141A"
                  stroke="rgba(0, 255, 102, 0.75)"
                  strokeWidth="1.5"
                />
                <text
                  x="61"
                  y="23"
                  textAnchor="middle"
                  fill="#00FF66"
                  fontSize="12"
                  fontWeight="800"
                  letterSpacing="1"
                >
                  GTX-A
                </text>
                <text
                  x="61"
                  y="45"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="16"
                  fontWeight="800"
                >
                  킨텍스역
                </text>
              </g>

              {/* 우측 방향: 4번 출구 */}
              <g transform="translate(192, 44)">
                <rect
                  x="0"
                  y="0"
                  width="106"
                  height="36"
                  fill="#10141A"
                  stroke="#00FF66"
                  strokeWidth="1.5"
                />
                <rect x="8" y="8" width="20" height="20" fill="#00FF66" />
                <text
                  x="18"
                  y="23"
                  textAnchor="middle"
                  fill="#080A0C"
                  fontSize="13"
                  fontWeight="800"
                >
                  4
                </text>
                <text
                  x="67"
                  y="23"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="700"
                >
                  4번 출구
                </text>
              </g>

              {/* 아래 방향: 5번 출구 */}
              <g transform="translate(40, 130)">
                <rect
                  x="0"
                  y="0"
                  width="106"
                  height="36"
                  fill="#10141A"
                  stroke="#00FF66"
                  strokeWidth="1.5"
                />
                <rect x="8" y="8" width="20" height="20" fill="#00FF66" />
                <text
                  x="18"
                  y="23"
                  textAnchor="middle"
                  fill="#080A0C"
                  fontSize="13"
                  fontWeight="800"
                >
                  5
                </text>
                <text
                  x="67"
                  y="23"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="14"
                  fontWeight="700"
                >
                  5번 출구
                </text>
              </g>
            </g>

            {/* HALL 6: 티켓 부스 및 물품보관소 (왼쪽 위, 기울어진 박스 + 아래 라벨) */}
            <g transform="translate(278, 198) rotate(18)">
              <path
                d="M -78 -48 H 78 V 48 H 18 V 40 H -18 V 48 H -78 Z"
                fill="rgba(0, 255, 102, 0.04)"
                stroke="#00FF66"
                strokeWidth="2.5"
                strokeLinejoin="miter"
              />
              <text
                x="0"
                y="-5"
                textAnchor="middle"
                fill="#00FF66"
                fontSize="17"
                fontWeight="800"
              >
                티켓 부스 및
              </text>
              <text
                x="0"
                y="19"
                textAnchor="middle"
                fill="#00FF66"
                fontSize="17"
                fontWeight="800"
              >
                물품보관소
              </text>
              <text
                x="0"
                y="74"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="17"
                fontWeight="800"
                letterSpacing="1"
              >
                HALL 6
              </text>
            </g>

            {/* HALL 7 & HALL 8: WHITEMOON LOUNGE + VIVID PLANET 27 (오른쪽 위, 나란히 붙은 두 박스) */}
            <g>
              {/* HALL 7 */}
              <path
                d="M 392 108 H 558 V 224 H 493 V 215 H 457 V 224 H 392 Z"
                fill="rgba(0, 255, 102, 0.04)"
                stroke="#00FF66"
                strokeWidth="2.5"
                strokeLinejoin="miter"
              />
              <text
                x="475"
                y="161"
                textAnchor="middle"
                fill="#00FF66"
                fontSize="18"
                fontWeight="800"
                letterSpacing="0.5"
              >
                WHITEMOON
              </text>
              <text
                x="475"
                y="186"
                textAnchor="middle"
                fill="#00FF66"
                fontSize="18"
                fontWeight="800"
                letterSpacing="0.5"
              >
                LOUNGE
              </text>
              <text
                x="475"
                y="252"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="17"
                fontWeight="800"
                letterSpacing="1"
              >
                HALL 7
              </text>

              {/* HALL 8 */}
              <path
                d="M 558 108 H 724 V 224 H 659 V 215 H 623 V 224 H 558 Z"
                fill="rgba(0, 255, 102, 0.04)"
                stroke="#00FF66"
                strokeWidth="2.5"
                strokeLinejoin="miter"
              />
              <text
                x="641"
                y="161"
                textAnchor="middle"
                fill="#00FF66"
                fontSize="18"
                fontWeight="800"
                letterSpacing="0.5"
              >
                VIVID PLANET
              </text>
              <text
                x="641"
                y="186"
                textAnchor="middle"
                fill="#00FF66"
                fontSize="18"
                fontWeight="800"
                letterSpacing="0.5"
              >
                27
              </text>
              <text
                x="641"
                y="252"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="17"
                fontWeight="800"
                letterSpacing="1"
              >
                HALL 8
              </text>
            </g>

            {/* HALL 9: STATION STARDUST (오른쪽 아래, 기울어진 박스 + 아래 라벨) */}
            <g transform="translate(626, 344) rotate(16)">
              <path
                d="M -86 -51 H -18 V -42 H 18 V -51 H 86 V 51 H -86 Z"
                fill="rgba(0, 255, 102, 0.04)"
                stroke="#00FF66"
                strokeWidth="2.5"
                strokeLinejoin="miter"
              />
              <text
                x="0"
                y="-4"
                textAnchor="middle"
                fill="#00FF66"
                fontSize="18"
                fontWeight="800"
                letterSpacing="0.5"
              >
                STATION
              </text>
              <text
                x="0"
                y="21"
                textAnchor="middle"
                fill="#00FF66"
                fontSize="18"
                fontWeight="800"
                letterSpacing="0.5"
              >
                STARDUST
              </text>
              <text
                x="0"
                y="76"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="17"
                fontWeight="800"
                letterSpacing="1"
              >
                HALL 9
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};
