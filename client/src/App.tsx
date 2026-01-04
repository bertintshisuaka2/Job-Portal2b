import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ResumeBuilder from "./pages/ResumeBuilder";
import Archive from "./pages/Archive";
import Documents from "./pages/Documents";
import Applications from "./pages/Applications";
import Analytics from "./pages/Analytics";
import ImportedJobs from "./pages/ImportedJobs";
import InterviewLibrary from "./pages/InterviewLibrary";
import Pricing from "./pages/Pricing";
import { useEffect } from "react";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem("authenticated") === "true";
    if (!isAuthenticated) {
      setLocation("/login");
    }
  }, [setLocation]);

  const isAuthenticated = sessionStorage.getItem("authenticated") === "true";
  return isAuthenticated ? <Component /> : null;
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/">
        <ProtectedRoute component={Home} />
      </Route>
      <Route path="/resume-builder">
        <ProtectedRoute component={ResumeBuilder} />
      </Route>
      <Route path="/archive">
        <ProtectedRoute component={Archive} />
      </Route>
      <Route path="/documents">
        <ProtectedRoute component={Documents} />
      </Route>
      <Route path="/applications">
        <ProtectedRoute component={Applications} />
      </Route>
      <Route path="/analytics">
        <ProtectedRoute component={Analytics} />
      </Route>
      <Route path="/imported">
        <ProtectedRoute component={ImportedJobs} />
      </Route>
      <Route path="/interview-library">
        <ProtectedRoute component={InterviewLibrary} />
      </Route>
      <Route path="/pricing">
        <ProtectedRoute component={Pricing} />
      </Route>
      <Route path="/404" component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
