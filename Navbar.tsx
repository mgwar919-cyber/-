/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Tab } from '../App';
import { MosqueIcon, TasbihIcon, KaabaIcon, SalawatIcon } from './icons';

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const navItems: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'prayer', label: 'الصلاة', icon: <MosqueIcon className="w-7 h-7" /> },
    { id: 'adhkar', label: 'الأذكار', icon: <TasbihIcon className="w-7 h-7" /> },
    { id: 'qibla', label: 'القبلة', icon: <KaabaIcon className="w-7 h-7" /> },
    { id: 'salawat', label: 'صلوات', icon: <SalawatIcon className="w-7 h-7" /> },
  ];

  return (
    <nav className="flex-shrink-0 w-full bg-primary-color/80 backdrop-blur-sm border-t-2 border-secondary-color/50 rounded-t-2xl mt-4">
      <div className="flex justify-around items-center p-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center w-1/4 py-2 rounded-lg transition-all duration-300 transform-gpu ${
              activeTab === item.id
                ? 'bg-accent-color text-primary-color'
                : 'text-gray-400 hover:bg-accent-color/20 hover:text-accent-color'
            }`}
            aria-current={activeTab === item.id ? 'page' : undefined}
          >
            {item.icon}
            <span className="text-xs font-bold mt-1">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;