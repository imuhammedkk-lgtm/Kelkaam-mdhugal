import { usePlayerStore, AppView } from "./store/playerStore";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/HomePage";
import SongsPage from "./pages/SongsPage";
import PlayerPage from "./pages/PlayerPage";
import HistoryPage from "./pages/HistoryPage";
import PremiumPage from "./pages/PremiumPage";

function NavBar() {
  const view = usePlayerStore((s) => s.view);
  const setView = usePlayerStore((s) => s.setView);
  const isLoggedIn = usePlayerStore((s) => s.isLoggedIn);

  if (!isLoggedIn) return null;

  return (
    <div className="nav-bar">
      <button className="premium-nav-btn" onClick={() => setView("premium")} title="Premium">
        ⭐
      </button>
      <button className="history-nav-btn" onClick={() => setView("history")}>
        HISTORY
      </button>
      <button className="home-btn" onClick={() => setView("home")}>
        HOME
      </button>
    </div>
  );
}

function BottomNav() {
  const view = usePlayerStore((s) => s.view);
  const setView = usePlayerStore((s) => s.setView);
  const isLoggedIn = usePlayerStore((s) => s.isLoggedIn);

  if (!isLoggedIn || view === "login") return null;

  const items: { label: string; icon: string; target: AppView }[] = [
    { label: "Home", icon: "🏠", target: "home" },
    { label: "History", icon: "🕐", target: "history" },
    { label: "Songs", icon: "🔍", target: "songs" },
    { label: "Player", icon: "🎵", target: "player" },
    { label: "Premium", icon: "⭐", target: "premium" },
  ];

  return (
    <div className="navigation" style={{ display: "flex" }}>
      <ul>
        {items.map((item) => (
          <li
            key={item.target}
            className={`list${view === item.target ? " active" : ""}`}
            onClick={() => setView(item.target)}
          >
            <a href="#">
              <span className="icon">{item.icon}</span>
              <span className="text">{item.label}</span>
            </a>
          </li>
        ))}
        <div className="indicator" />
      </ul>
    </div>
  );
}

function PageContent() {
  const view = usePlayerStore((s) => s.view);

  switch (view) {
    case "login": return <LoginPage />;
    case "home": return <HomePage />;
    case "songs": return <SongsPage />;
    case "player": return <PlayerPage />;
    case "history": return <HistoryPage />;
    case "premium": return <PremiumPage />;
    default: return <HomePage />;
  }
}

export default function App() {
  const isLoggedIn = usePlayerStore((s) => s.isLoggedIn);

  return (
    <div style={{ minHeight: "100vh" }}>
      <div className={isLoggedIn ? "app-container" : ""}>
        <NavBar />
        <main style={{ paddingBottom: isLoggedIn ? 100 : 0 }}>
          <PageContent />
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
