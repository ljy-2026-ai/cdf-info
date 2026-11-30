import React from 'react';
import { FESTIVAL_INFO, PageView } from '../data/festivalData';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#080A0C] border-t border-[rgba(255,255,255,0.12)] cdf-footer">
      <div className="max-w-7xl mx-auto cdf-page-container space-y-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[13px] cdf-footer-bottom-row">
          <a
            href={FESTIVAL_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cdf-footer-link inline-flex items-center text-[#D1D5DB] hover:text-[#00FF66] underline underline-offset-2 transition-colors cdf-break-anywhere"
          >
            일산 KINTEX 제1전시장 7, 8, 9홀 (네이버 지도 ↗)
          </a>
          <a
            href={FESTIVAL_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cdf-footer-link inline-flex items-center text-[#D1D5DB] hover:text-[#00FF66] underline underline-offset-2 transition-colors cdf-break-anywhere"
          >
            Instagram @countdownfantasy ↗
          </a>
        </div>

        <div className="pt-3 border-t border-[rgba(255,255,255,0.08)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3 text-[12px] text-[#9CA3AF] font-mono cdf-footer-bottom-row">
          <p className="text-left">
            행사 정보 출처: COUNTDOWN FANTASY 2026-2027 공식 공지 (민트페이퍼 / 공식 안내)
          </p>
          <button
            type="button"
            onClick={() => onNavigate('credits')}
            className="cdf-footer-nav-btn cdf-nowrap-token shrink-0 text-[#D1D5DB] hover:text-[#00FF66] underline underline-offset-4 cursor-pointer transition-colors"
          >
            About · Credits
          </button>
        </div>
      </div>
    </footer>
  );
};
