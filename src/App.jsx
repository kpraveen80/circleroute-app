import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import LoginPage from "./components/LoginPage";
import TabBar from "./components/TabBar";
import Sheet from "./components/Sheet";
import Toast from "./components/Toast";
import DemoBar from "./components/DemoBar";
import RoutesScreen from "./screens/RoutesScreen";
import NeedsScreen from "./screens/NeedsScreen";
import DiscoverScreen from "./screens/DiscoverScreen";
import MessagesScreen from "./screens/MessagesScreen";
import ProfileScreen from "./screens/ProfileScreen";
import { initialRoutes, initialNeeds } from "./data/initialData";
import { buildDemoSteps } from "./data/demoSteps";

const TOAST_MS = 1800;
const DEMO_STEP_MS = 3200;

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [tab, setTab] = useState("discover");
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showVerifiedInfo, setShowVerifiedInfo] = useState(false);
  const [sheet, setSheet] = useState(null);
  const [field1, setField1] = useState("");
  const [field2, setField2] = useState("");
  const [routes, setRoutes] = useState(initialRoutes);
  const [needs, setNeeds] = useState(initialNeeds);
  const [toast, setToast] = useState(null);
  const [demoActive, setDemoActive] = useState(false);
  const [demoStep, setDemoStep] = useState(0);

  const toastTimer = useRef(null);
  const demoTimer = useRef(null);
  const demoStepsRef = useRef([]);

  // Demo steps run on a timer and need the *current* sheet/field values when
  // they fire, not the values captured when the demo started — a plain ref
  // sidesteps stale closures without re-creating callbacks every render.
  const latest = useRef({});
  latest.current = { sheet, field1, field2, routes, needs };

  const showToast = useCallback((msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), TOAST_MS);
  }, []);

  const openAddRoute = useCallback(() => {
    setSheet("route");
    setField1("");
    setField2("");
  }, []);

  const openNewNeed = useCallback(() => {
    setSheet("need");
    setField1("");
    setField2("");
  }, []);

  const closeSheet = useCallback(() => setSheet(null), []);

  const saveSheet = useCallback(() => {
    const { sheet, field1, field2, routes, needs } = latest.current;
    if (sheet === "route" && field1 && field2) {
      setRoutes([
        ...routes,
        { from: field1, to: field2, days: "Mon – Fri", time: "9:00 AM", tag: "Society + Trusted Contacts" },
      ]);
      setSheet(null);
      showToast("Route added ✓");
    } else if (sheet === "need" && field1) {
      setNeeds([
        ...needs,
        { title: field1, when: "Today", place: field2 || "Nearby", price: "Appreciation only" },
      ]);
      setSheet(null);
      showToast("Need posted ✓");
    } else {
      setSheet(null);
    }
  }, [showToast]);

  const stopDemo = useCallback(() => {
    clearInterval(demoTimer.current);
    setDemoActive(false);
  }, []);

  const handleLogin = useCallback((name) => {
    setUserName(name);
    setIsLoggedIn(true);
    showToast(`Welcome, ${name}!`);
  }, [showToast]);

  const playDemo = useCallback(() => {
    stopDemo();
    const steps = buildDemoSteps({
      setTab,
      setQuery,
      setTabAndQuery: (t, q) => {
        setTab(t);
        setQuery(q);
      },
      openNewNeed,
      setFields: (f1, f2) => {
        setField1(f1);
        setField2(f2);
      },
      saveSheet,
    });
    demoStepsRef.current = steps;
    setDemoActive(true);
    setDemoStep(0);
    steps[0].run();
    demoTimer.current = setInterval(() => {
      setDemoStep((prev) => {
        const next = prev + 1;
        if (next >= steps.length) {
          clearInterval(demoTimer.current);
          setDemoActive(false);
          return prev;
        }
        steps[next].run();
        return next;
      });
    }, DEMO_STEP_MS);
  }, [openNewNeed, saveSheet, stopDemo]);

  useEffect(() => {
    return () => {
      clearTimeout(toastTimer.current);
      clearInterval(demoTimer.current);
    };
  }, []);

  // Auto-start demo on login
  useEffect(() => {
    if (isLoggedIn && !demoActive) {
      const timer = setTimeout(() => {
        playDemo();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoggedIn, demoActive, playDemo]);

  const steps = demoStepsRef.current;
  const demoCaption = steps[demoStep] ? steps[demoStep].caption : "";

  let screen;
  if (tab === "routes") {
    screen = <RoutesScreen routes={routes} onAddRoute={openAddRoute} />;
  } else if (tab === "needs") {
    screen = (
      <NeedsScreen
        needs={needs}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onNewNeed={openNewNeed}
      />
    );
  } else if (tab === "messages") {
    screen = <MessagesScreen />;
  } else if (tab === "profile") {
    screen = (
      <ProfileScreen
        showVerifiedInfo={showVerifiedInfo}
        onToggleVerifiedInfo={() => setShowVerifiedInfo((v) => !v)}
        userName={userName}
      />
    );
  } else {
    screen = (
      <DiscoverScreen
        query={query}
        onQueryChange={setQuery}
        demoActive={demoActive}
        onPlayDemo={playDemo}
      />
    );
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app-shell">
      <div className="app-shell__content">
        {demoActive && (
          <DemoBar
            caption={demoCaption}
            stepNum={demoStep + 1}
            stepCount={steps.length}
            onStop={stopDemo}
          />
        )}
        {screen}
      </div>

      <TabBar activeTab={tab} onSelect={setTab} />

      <Toast message={toast} />

      <Sheet
        sheet={sheet}
        field1={field1}
        field2={field2}
        onField1={setField1}
        onField2={setField2}
        onClose={closeSheet}
        onSave={saveSheet}
      />
    </div>
  );
}
