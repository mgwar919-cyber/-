/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect, useMemo } from 'react';
import { PrayerTimesData } from '../services/prayerTimeService';
import { FajrIcon, SunriseIcon, DhuhrIcon, AsrIcon, MaghribIcon, IshaIcon } from './icons';

interface PrayerTimesProps {
  prayerTimesData: PrayerTimesData | null;
  initialError: string | null;
}

const PRAYER_NAMES = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;
type PrayerName = typeof PRAYER_NAMES[number];

const prayerIcons: Record<PrayerName, React.ReactNode> = {
    Fajr: <FajrIcon className="w-8 h-8"/>,
    Sunrise: <SunriseIcon className="w-8 h-8"/>,
    Dhuhr: <DhuhrIcon className="w-8 h-8"/>,
    Asr: <AsrIcon className="w-8 h-8"/>,
    Maghrib: <MaghribIcon className="w-8 h-8"/>,
    Isha: <IshaIcon className="w-8 h-8"/>
};

const PrayerTimes: React.FC<PrayerTimesProps> = ({ prayerTimesData, initialError }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const { nextPrayer, timeToNextPrayer } = useMemo(() => {
    if (!prayerTimesData) return { nextPrayer: null, timeToNextPrayer: '00:00:00' };

    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    
    const prayerMoments = PRAYER_NAMES
      .map(name => ({
        name: name,
        time: new Date(`${todayStr} ${prayerTimesData.timings[name]}`),
      }))
      .sort((a, b) => a.time.getTime() - b.time.getTime());

    let nextPrayerInstance = prayerMoments.find(p => p.time.getTime() > currentTime.getTime());
    
    if (!nextPrayerInstance) {
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
        nextPrayerInstance = { name: 'Fajr', time: new Date(`${tomorrowStr} ${prayerTimesData.timings.Fajr}`) };
    }
    
    const diff = nextPrayerInstance.time.getTime() - currentTime.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return {
      nextPrayer: nextPrayerInstance.name,
      timeToNextPrayer: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    };
  }, [currentTime, prayerTimesData]);
  
  const formatTime = (time24: string) => {
    const [hours, minutes] = time24.split(':');
    const h = parseInt(hours, 10);
    const suffix = h >= 12 ? 'مساءً' : 'صباحًا';
    const h12 = h % 12 || 12;
    return `${h12}:${minutes} ${suffix}`;
  };

  return (
    <div className="w-full h-full flex flex-col text-center">
      {initialError && (
        <div className="bg-yellow-900/50 border border-yellow-700 text-yellow-300 p-3 rounded-lg mb-4 text-sm">
          {initialError}
        </div>
      )}
      <div className="bg-primary-color/70 rounded-xl p-6 mb-4 flex-shrink-0 backdrop-blur-sm border border-accent-color/20 shadow-lg shadow-black/30">
        <h2 className="text-xl font-bold text-accent-color/80">Next Prayer: {nextPrayer}</h2>
        <p className="text-5xl font-bold tracking-widest my-2 text-white">{timeToNextPrayer}</p>
      </div>
      
      <div className="flex-grow bg-primary-color/50 rounded-xl p-2 overflow-y-auto space-y-2">
        {prayerTimesData && PRAYER_NAMES.map(name => (
          <div key={name} className={`flex justify-between items-center p-3 rounded-lg transition-all duration-300 ${nextPrayer === name ? 'bg-secondary-color/90 shadow-md' : 'bg-primary-color/50'}`}>
            <div className="flex items-center gap-4">
                <div className={`p-2 rounded-full ${nextPrayer === name ? 'text-primary-color bg-accent-color' : 'text-accent-color bg-secondary-color/50'}`}>
                    {prayerIcons[name]}
                </div>
                <span className={`text-lg font-semibold ${nextPrayer === name ? 'text-accent-color' : 'text-gray-300'}`}>{name}</span>
            </div>
            <span className={`text-xl font-bold ${nextPrayer === name ? 'text-white' : 'text-gray-400'}`} style={{fontFamily: "'Noto Kufi Arabic', sans-serif"}}>{formatTime(prayerTimesData.timings[name])}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrayerTimes;