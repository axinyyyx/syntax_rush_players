/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameProvider } from './context/GameContext';
import { TopHeader } from './components/TopHeader';
import { ModeBar } from './components/ModeBar';
import { HudGrid } from './components/HudGrid';
import { CountdownBar } from './components/CountdownBar';
import { CodingArena } from './components/CodingArena';
import { ArenaCoachDock } from './components/ArenaCoachDock';
import { PlayerGateModal } from './components/modals/PlayerGateModal';
import { LevelMapModal } from './components/modals/LevelMapModal';
import { RankRivalsModal } from './components/modals/RankRivalsModal';
import { SupabaseModal } from './components/modals/SupabaseModal';
import { AiCoachModal } from './components/modals/AiCoachModal';

export default function App() {
  return (
    <GameProvider>
      <div className="min-h-screen w-full py-4 px-3 sm:py-6 sm:px-6 lg:px-8">
        <main className="max-w-6xl mx-auto flex flex-col gap-4 sm:gap-5">
          <TopHeader />
          <ModeBar />
          <HudGrid />
          <CountdownBar />
          <CodingArena />
          <ArenaCoachDock />
        </main>

        <PlayerGateModal />
        <LevelMapModal />
        <RankRivalsModal />
        <SupabaseModal />
        <AiCoachModal />
      </div>
    </GameProvider>
  );
}
