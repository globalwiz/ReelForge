/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sidebar } from './components/Sidebar';
import { GenerationInterface } from './components/GenerationInterface';

export default function App() {
  return (
    <div className="flex min-h-screen bg-[#050505]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <GenerationInterface />
      </main>
    </div>
  );
}

