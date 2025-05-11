import { useState, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Announcements from "./pages/Announcements";
import Leaderboard from "./pages/Leaderboard";
import Challenges from "./pages/Challenges";
import Team from "./pages/Team";
import Profile from "./pages/Profile";
import { useApp } from "./context/AppContext";

function App() {
  const appContext = useApp();
  const setCurrentPage = appContext?.setCurrentPage;
  const [location] = useLocation();
  
  useEffect(() => {
    // Extract the current page from location
    if (setCurrentPage) {
      const page = location === "/" ? "home" : location.substring(1);
      setCurrentPage(page);
    }
  }, [location, setCurrentPage]);

  return (
    <div className="min-h-screen flex flex-col">
      <TooltipProvider>
        <Navbar />
        <main className="flex-grow">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/announcements" component={Announcements} />
            <Route path="/leaderboard" component={Leaderboard} />
            <Route path="/challenges" component={Challenges} />
            <Route path="/team" component={Team} />
            <Route path="/profile" component={Profile} />
            <Route component={NotFound} />
          </Switch>
        </main>
        <Footer />
        <Toaster />
      </TooltipProvider>
    </div>
  );
}

export default App;
