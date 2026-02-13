import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trophy, Crown, Medal, Award, Users } from "lucide-react";

function RankBadge({ rank }) {
  if (rank === 1) {
    return (
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#FFD700]/10 border border-[#FFD700]/30 glow-gold">
        <Crown className="w-5 h-5 text-[#FFD700]" />
      </div>
    );
  }
  if (rank === 2) {
    return (
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#C0C0C0]/10 border border-[#C0C0C0]/30 glow-silver">
        <Medal className="w-5 h-5 text-[#C0C0C0]" />
      </div>
    );
  }
  if (rank === 3) {
    return (
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#CD7F32]/10 border border-[#CD7F32]/30 glow-bronze">
        <Award className="w-5 h-5 text-[#CD7F32]" />
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center w-10 h-10">
      <span className="font-data text-lg font-bold text-[#A1A1AA]">
        {rank}
      </span>
    </div>
  );
}

function getRankRowClass(rank) {
  if (rank === 1) return "border-b border-[#FFD700]/10 hover:bg-[#FFD700]/5";
  if (rank === 2) return "border-b border-[#C0C0C0]/10 hover:bg-[#C0C0C0]/5";
  if (rank === 3) return "border-b border-[#CD7F32]/10 hover:bg-[#CD7F32]/5";
  return "border-b border-white/5 hover:bg-white/5";
}

function getScoreColor(rank) {
  if (rank === 1) return "text-[#FFD700]";
  if (rank === 2) return "text-[#C0C0C0]";
  if (rank === 3) return "text-[#CD7F32]";
  return "text-[#00F0FF]";
}

export default function LeaderboardTable({ players, loading }) {
  if (loading) {
    return (
      <div
        className="bg-[#0A0A0A] border border-white/10 rounded-lg p-12 flex items-center justify-center"
        data-testid="leaderboard-loading"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-2 border-[#00F0FF]/30 border-t-[#00F0FF] rounded-full animate-spin" />
          <span className="font-data text-sm text-[#A1A1AA] tracking-wider uppercase">
            Loading leaderboard...
          </span>
        </div>
      </div>
    );
  }

  if (players.length === 0) {
    return (
      <div
        className="bg-[#0A0A0A] border border-white/10 rounded-lg p-12 flex flex-col items-center justify-center gap-4"
        data-testid="leaderboard-empty"
      >
        <div className="w-16 h-16 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
          <Users className="w-8 h-8 text-[#A1A1AA]" />
        </div>
        <div className="text-center">
          <p className="font-heading text-lg font-bold text-[#EDEDED]">
            No Players Yet
          </p>
          <p className="font-body text-sm text-[#A1A1AA] mt-1">
            Add the first player to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-[#0A0A0A] border border-white/10 rounded-lg relative overflow-hidden"
      data-testid="leaderboard-table-container"
    >
      {/* Top glow line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/40 to-transparent" />

      {/* Header section */}
      <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3">
        <Trophy className="w-5 h-5 text-[#00F0FF]" />
        <h2 className="font-heading text-lg font-bold text-[#EDEDED] tracking-tight">
          Rankings
        </h2>
        <span className="font-data text-xs text-[#00F0FF] tracking-wider">
          [{players.length} PLAYERS]
        </span>
      </div>

      <Table data-testid="leaderboard-table">
        <TableHeader>
          <TableRow className="border-b border-white/10 hover:bg-transparent">
            <TableHead className="font-data text-xs uppercase tracking-widest text-[#A1A1AA] w-20 text-center">
              Rank
            </TableHead>
            <TableHead className="font-data text-xs uppercase tracking-widest text-[#A1A1AA]">
              Player
            </TableHead>
            <TableHead className="font-data text-xs uppercase tracking-widest text-[#A1A1AA] text-right pr-6">
              Score
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {players.map((player, index) => {
            const rank = index + 1;
            return (
              <TableRow
                key={player.id}
                className={`${getRankRowClass(rank)} leaderboard-row transition-colors`}
                style={{ animationDelay: `${index * 50}ms` }}
                data-testid={`leaderboard-row-${rank}`}
              >
                <TableCell className="text-center py-3">
                  <div className="flex justify-center">
                    <RankBadge rank={rank} />
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <div>
                    <p
                      className={`font-body font-bold text-base ${
                        rank <= 3 ? "text-[#EDEDED]" : "text-[#EDEDED]/80"
                      }`}
                      data-testid={`player-name-${rank}`}
                    >
                      {player.name}
                    </p>
                    <p className="font-data text-xs text-[#A1A1AA]/60 mt-0.5">
                      {player.email}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="text-right pr-6 py-3">
                  <span
                    className={`font-data text-xl font-bold ${getScoreColor(rank)}`}
                    data-testid={`player-score-${rank}`}
                  >
                    {player.score.toLocaleString()}
                  </span>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
