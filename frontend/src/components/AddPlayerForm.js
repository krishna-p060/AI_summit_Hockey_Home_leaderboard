import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { UserPlus, Loader2 } from "lucide-react";

export default function AddPlayerForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    score: "",
    email: "",
    phone: "",
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const isValid =
    form.name.trim() !== "" &&
    form.score !== "" &&
    Number.isInteger(Number(form.score)) &&
    Number(form.score) >= 0 &&
    form.email.trim() !== "" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.phone.trim() !== "" &&
    form.consent;

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid || submitting) return;
    setSubmitting(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        score: parseInt(form.score, 10),
        email: form.email.trim(),
        phone: form.phone.trim(),
        consent: form.consent,
      });
      setForm({ name: "", score: "", email: "", phone: "", consent: false });
    } catch {
      // error handled by parent
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="bg-[#0A0A0A] border border-white/10 p-6 rounded-lg relative overflow-hidden"
      data-testid="add-player-form-container"
    >
      {/* Subtle glow top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/40 to-transparent" />

      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded flex items-center justify-center bg-[#00F0FF]/10 border border-[#00F0FF]/20">
          <UserPlus className="w-4 h-4 text-[#00F0FF]" />
        </div>
        <h2 className="font-heading text-lg font-bold text-[#EDEDED] tracking-tight">
          Add Player
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div className="space-y-2">
          <Label
            htmlFor="player-name"
            className="font-data text-xs uppercase tracking-widest text-[#A1A1AA]"
          >
            Player Name
          </Label>
          <Input
            id="player-name"
            type="text"
            placeholder="Enter player name"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="bg-black/50 border-white/10 focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 h-11 font-body text-base placeholder:text-white/20 transition-all"
            data-testid="input-player-name"
          />
        </div>

        {/* Score */}
        <div className="space-y-2">
          <Label
            htmlFor="player-score"
            className="font-data text-xs uppercase tracking-widest text-[#A1A1AA]"
          >
            Score
          </Label>
          <Input
            id="player-score"
            type="number"
            placeholder="0"
            min="0"
            step="1"
            value={form.score}
            onChange={(e) => handleChange("score", e.target.value)}
            className="bg-black/50 border-white/10 focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 h-11 font-data text-base placeholder:text-white/20 transition-all"
            data-testid="input-player-score"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label
            htmlFor="player-email"
            className="font-data text-xs uppercase tracking-widest text-[#A1A1AA]"
          >
            Email
          </Label>
          <Input
            id="player-email"
            type="email"
            placeholder="player@email.com"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className="bg-black/50 border-white/10 focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 h-11 font-body text-base placeholder:text-white/20 transition-all"
            data-testid="input-player-email"
          />
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label
            htmlFor="player-phone"
            className="font-data text-xs uppercase tracking-widest text-[#A1A1AA]"
          >
            Phone Number
          </Label>
          <Input
            id="player-phone"
            type="tel"
            placeholder="+1 234 567 890"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            className="bg-black/50 border-white/10 focus:border-[#00F0FF] focus:ring-1 focus:ring-[#00F0FF]/50 h-11 font-body text-base placeholder:text-white/20 transition-all"
            data-testid="input-player-phone"
          />
        </div>

        {/* Consent */}
        <div className="flex items-start gap-3 pt-2">
          <Checkbox
            id="player-consent"
            checked={form.consent}
            onCheckedChange={(checked) => handleChange("consent", checked === true)}
            className="mt-0.5 border-white/20 data-[state=checked]:bg-[#00F0FF] data-[state=checked]:border-[#00F0FF] data-[state=checked]:text-black"
            data-testid="checkbox-consent"
          />
          <Label
            htmlFor="player-consent"
            className="text-sm text-[#A1A1AA] leading-snug cursor-pointer font-body"
          >
            Allow us to contact you over WhatsApp and mail
          </Label>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={!isValid || submitting}
          className="w-full h-12 bg-[#00F0FF] text-black font-bold text-base tracking-wide hover:bg-[#00C2CC] disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 shadow-[0_0_25px_rgba(0,240,255,0.2)] hover:shadow-[0_0_35px_rgba(0,240,255,0.4)] font-body"
          data-testid="btn-submit-score"
        >
          {submitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Adding...
            </>
          ) : (
            <>
              <UserPlus className="w-5 h-5 mr-2" />
              ADD Score
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
