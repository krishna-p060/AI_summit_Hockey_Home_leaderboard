import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { AlertTriangle } from "lucide-react";

export default function ResetDialog({ open, onOpenChange, onConfirm }) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        className="bg-[#0A0A0A] border border-white/10 max-w-md"
        data-testid="reset-dialog"
      >
        <AlertDialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-400" />
            </div>
            <AlertDialogTitle className="font-heading text-lg font-bold text-[#EDEDED]">
              Reset Leaderboard
            </AlertDialogTitle>
          </div>
          <AlertDialogDescription className="font-body text-sm text-[#A1A1AA] leading-relaxed">
            This will permanently delete all player data from the leaderboard.
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mt-4">
          <AlertDialogCancel
            className="border-white/10 text-[#A1A1AA] hover:bg-white/5 hover:text-[#EDEDED] font-body"
            data-testid="btn-cancel-reset"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 font-body font-bold"
            data-testid="btn-confirm-reset"
          >
            Yes, Reset All Data
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
