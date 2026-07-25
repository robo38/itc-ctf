import { bootMessages } from "./data/content";
import { useBootSequence } from "./hooks/useBootSequence";
import { LoadingScreen } from "./screens/LoadingScreen";
import { Allies } from "./sections/Allies";
import { CaseFile } from "./sections/CaseFile";
import { Countdown } from "./sections/Countdown";
import { EvidenceBoard } from "./sections/EvidenceBoard";
import { Hero } from "./sections/Hero";
import { IntelligenceTimeline } from "./sections/IntelligenceTimeline";
import { Location } from "./sections/Location";
import { MissionBriefing } from "./sections/MissionBriefing";
import { NavBar } from "./sections/NavBar";
import { Recruitment } from "./sections/Recruitment";
import { SiteFooter } from "./sections/SiteFooter";

export default function App() {
  const boot = useBootSequence(bootMessages);

  return (
    <>
      <LoadingScreen message={boot.message} progress={boot.progress} leaving={boot.done} />

      <main className={`transition-opacity duration-700 ${boot.done ? "opacity-100" : "opacity-0"}`}>
        <NavBar />
        <Hero />
        <EvidenceBoard />
        <Countdown />
        <CaseFile />
        <MissionBriefing />
        <IntelligenceTimeline />
        <Location />
        <Recruitment />
        <Allies />
        <SiteFooter />
      </main>
    </>
  );
}
