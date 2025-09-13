/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { morningAdhkar, eveningAdhkar, Dhikr } from '../data/adhkar';
import { CheckIcon } from './icons';

const DhikrCard: React.FC<{ dhikr: Dhikr }> = ({ dhikr }) => {
  const [count, setCount] = useState(dhikr.count);
  const initialCount = dhikr.count;
  const isCompleted = count === 0;

  const handlePress = () => {
    setCount(prevCount => (prevCount > 0 ? prevCount - 1 : 0));
  };
  
  const progress = (initialCount - count) / initialCount;
  const circumference = 2 * Math.PI * 35; // 2 * pi * radius
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div
      className={`relative bg-primary-color/50 rounded-lg p-4 mb-3 transition-all duration-300 ${isCompleted ? 'opacity-60' : ''}`}
    >
      <p className="text-xl text-right font-semibold text-accent-color/90 mb-2" style={{ fontFamily: "'Noto Kufi Arabic', sans-serif" }}>
        {dhikr.arabic}
      </p>
      <p className="text-sm text-gray-400 mb-4 italic">"{dhikr.translation}"</p>
      <div className="flex justify-center items-center">
        <button
          onClick={handlePress}
          disabled={isCompleted}
          className="relative w-24 h-24 rounded-full flex items-center justify-center font-bold text-2xl transition-all duration-200 ease-in-out
                     bg-secondary-color/80 text-accent-color
                     hover:bg-secondary-color
                     disabled:bg-gray-800 disabled:text-gray-500 disabled:cursor-not-allowed
                     active:scale-95 transform"
          aria-label={`Recite ${initialCount} times. Remaining: ${count}`}
        >
          <svg className="absolute w-full h-full" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="35" stroke="rgba(245, 196, 81, 0.1)" strokeWidth="6" fill="transparent" />
            <circle
              cx="40"
              cy="40"
              r="35"
              stroke="var(--accent-color)"
              strokeWidth="6"
              fill="transparent"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transform -rotate-90 origin-center transition-all duration-300"
            />
          </svg>
          <span className="relative">
            {isCompleted ? <CheckIcon className="w-10 h-10 text-accent-color" /> : count}
          </span>
        </button>
      </div>
    </div>
  );
};

const Adhkar: React.FC = () => {
  const [activeDhikr, setActiveDhikr] = useState<'morning' | 'evening'>('morning');

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-shrink-0 bg-primary-color/70 rounded-lg p-1.5 flex justify-around mb-4">
        <button
          onClick={() => setActiveDhikr('morning')}
          className={`w-1/2 py-3 rounded-md text-lg font-bold transition-colors duration-300 ${activeDhikr === 'morning' ? 'bg-accent-color text-primary-color' : 'text-gray-300'}`}
        >
          أذكار الصباح
        </button>
        <button
          onClick={() => setActiveDhikr('evening')}
          className={`w-1/2 py-3 rounded-md text-lg font-bold transition-colors duration-300 ${activeDhikr === 'evening' ? 'bg-accent-color text-primary-color' : 'text-gray-300'}`}
        >
          أذكار المساء
        </button>
      </div>

      <div className="flex-grow overflow-y-auto pr-2">
        {(activeDhikr === 'morning' ? morningAdhkar : eveningAdhkar).map(dhikr => (
          <DhikrCard key={dhikr.id} dhikr={dhikr} />
        ))}
      </div>
    </div>
  );
};

export default Adhkar;