import { useState, useEffect, useCallback } from "react";
import "@/App.css";
import axios from "axios";
import { Toaster, toast } from "sonner";
import Header from "@/components/Header";
import AddPlayerForm from "@/components/AddPlayerForm";
import LeaderboardTable from "@/components/LeaderboardTable";
import ResetDialog from "@/components/ResetDialog";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

function App() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [resetOpen, setResetOpen] = useState(false);

  const fetchPlayers = useCallback(async () => {
    try {
      const res = await axios.get(`${API}/players`);
      setPlayers(res.data);
    } catch (e) {
      toast.error("Failed to load leaderboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlayers();
  }, [fetchPlayers]);

  const handleAddPlayer = async (data) => {
    try {
      await axios.post(`${API}/players`, data);
      toast.success("Player added to leaderboard!");
      await fetchPlayers();
    } catch (e) {
      toast.error("Failed to add player");
      throw e;
    }
  };

  const handleReset = async () => {
    try {
      await axios.delete(`${API}/players`);
      setPlayers([]);
      toast.success("Leaderboard has been reset");
      setResetOpen(false);
    } catch (e) {
      toast.error("Failed to reset leaderboard");
    }
  };

  const handleExport = async () => {
    try {
      const res = await axios.get(`${API}/players/export`, {
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "leaderboard.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Leaderboard exported!");
    } catch (e) {
      toast.error("Failed to export leaderboard");
    }
  };

  return (
    <div className="min-h-screen bg-grain" data-testid="app-container">
      <Toaster
        position="top-right"
        theme="dark"
        toastOptions={{
          style: {
            background: "#0A0A0A",
            border: "1px solid rgba(0, 240, 255, 0.2)",
            color: "#EDEDED",
          },
        }}
      />
      <Header
        onExport={handleExport}
        onResetClick={() => setResetOpen(true)}
        playerCount={players.length}
      />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 order-2 lg:order-1">
            <LeaderboardTable players={players} loading={loading} />
          </div>
          <div className="lg:col-span-4 order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <AddPlayerForm onSubmit={handleAddPlayer} />
            </div>
          </div>
        </div>
      </main>
      <ResetDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        onConfirm={handleReset}
      />
    </div>
  );
}

export default App;
