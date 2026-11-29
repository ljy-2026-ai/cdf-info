import React from 'react';
import { PageView } from '../data/festivalData';

interface FooterProps {
  onNavigate: (page: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#080A0C] border-t border-[rgba(255,255,255,0.12)] cdf-footer">
      <div className="max-w-7xl mx-auto cdf-page-container">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[12px] text-[#9CA3AF] font-mono cdf-footer-bottom-row">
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
