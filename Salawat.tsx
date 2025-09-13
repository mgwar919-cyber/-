/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { RefreshIcon } from './icons';

const SALAWAT_STORAGE_KEY = 'noorAlHudaSalawatCount';

const Salawat: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    try {
      const savedCount = localStorage.getItem(SALAWAT_STORAGE_KEY);
      if (savedCount) {
        setCount(parseInt(savedCount, 10));
      }
    } catch (error) {
      console.error("Could not read salawat count from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SALAWAT_STORAGE_KEY, count.toString());
    } catch (error) {
      console.error("Could not save salawat count to localStorage", error);
    }
  }, [count]);

  const incrementCount = () => {
    setCount(prevCount => prevCount + 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
      <div className="bg-primary-color/70 rounded-xl p-8 backdrop-blur-sm border border-accent-color/20 shadow-lg shadow-black/30 w-full max-w-sm">
        <h2 
            className="text-2xl font-bold text-accent-color/90 mb-4"
            style={{ fontFamily: "'Noto Kufi Arabic', sans-serif" }}
        >
            الصلاة على النبي
        </h2>
        <p 
            className="text-lg text-gray-300 mb-8"
            style={{ fontFamily: "'Noto Kufi Arabic', sans-serif" }}
        >
            اللهم صل على محمد وعلى آل محمد
        </p>

        <button
          onClick={incrementCount}
          className="relative w-48 h-48 rounded-full flex items-center justify-center font-bold text-5xl transition-all duration-200 ease-in-out
                     bg-secondary-color/80 text-accent-color border-4 border-accent-color/20
                     hover:bg-secondary-color hover:border-accent-color/50
                     active:scale-95 transform"
          aria-label={`Current count: ${count}. Tap to increase.`}
        >
          {count}
        </button>

        <button
            onClick={resetCount}
            className="mt-8 flex items-center justify-center gap-2 text-gray-400 hover:text-accent-color transition-colors duration-200"
            aria-label="Reset count to zero"
        >
            <RefreshIcon className="w-5 h-5"/>
            <span>Reset</span>
        </button>
      </div>
    </div>
  );
};

export default Salawat;