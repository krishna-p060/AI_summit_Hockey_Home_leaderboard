import { Download, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_game-scores-tracker/artifacts/cv6sy2ic_Group%2068.svg";

export default function Header({ onExport, onResetClick, playerCount }) {
  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl"
      data-testid="header"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left - Logo & Title */}
        <div className="flex items-center gap-4">
          <img
            src={LOGO_URL}
            alt="Hockey Home Logo"
            className="h-10 w-auto"
            data-testid="header-logo"
          />
          <div className="hidden sm:block">
            <h1
              className="font-heading text-lg md:text-xl font-bold tracking-tight text-[#EDEDED]"
              data-testid="header-title"
            >
              Hockey Home AI Summit
            </h1>
            <div className="flex items-center gap-2">
              <Trophy className="w-3 h-3 text-[#00F0FF]" />
              <span className="font-data text-xs text-[#A1A1AA] tracking-wider uppercase">
                Leaderboard
              </span>
              {playerCount > 0 && (
                <span className="font-data text-xs text-[#00F0FF] ml-1">
                  [{playerCount}]
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right - Action Buttons */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={onResetClick}
            className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/50 font-body font-semibold tracking-wide"
            data-testid="btn-reset-leaderboard"
            aria-label="Reset leaderboard"
          >
            <RotateCcw className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Reset</span>
          </Button>
          <Button
            size="sm"
            onClick={onExport}
            className="bg-[#00F0FF] text-black font-bold hover:bg-[#00C2CC] font-body tracking-wide shadow-[0_0_20px_rgba(0,240,255,0.2)]"
            data-testid="btn-export-excel"
            aria-label="Download leaderboard as Excel"
          >
            <Download className="w-4 h-4 mr-1" />
            <span className="hidden sm:inline">Export Excel</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
