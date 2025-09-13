/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import Spinner from './Spinner';
import { KaabaIcon } from './icons';

interface QiblaProps {
  userLocation: { lat: number, lon: number } | null;
}

// Kaaba coordinates
const KAABA_LAT = 21.4225;
const KAABA_LON = 39.8262;

const Qibla: React.FC<QiblaProps> = ({ userLocation }) => {
  const [qiblaDirection, setQiblaDirection] = useState<number>(0);
  const [compassHeading, setCompassHeading] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!userLocation) {
        setError("Location not available.");
        setIsLoading(false);
        return;
    }
    
    const lat1 = userLocation.lat * Math.PI / 180;
    const lon1 = userLocation.lon * Math.PI / 180;
    const lat2 = KAABA_LAT * Math.PI / 180;
    const lon2 = KAABA_LON * Math.PI / 180;
    
    const y = Math.sin(lon2 - lon1);
    const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(lon2 - lon1);
    const bearing = Math.atan2(y, x) * 180 / Math.PI;
    const qibla = (bearing + 360) % 360;
    setQiblaDirection(qibla);
    
    const handleOrientation = (event: DeviceOrientationEvent) => {
      setIsLoading(false);
      let heading = (event as any).webkitCompassHeading || event.alpha;
      if (heading === null) {
        setError("Your device does not support compass heading. The arrow points North.");
        setCompassHeading(0);
        return;
      }
      setCompassHeading(heading);
      setError(null);
    };
    
    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };

  }, [userLocation]);

  const requestPermission = async () => {
      if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
        try {
            const permissionState = await (DeviceOrientationEvent as any).requestPermission();
            if (permissionState === 'granted') {
                setError(null);
            } else {
                setError("Permission for device orientation was denied.");
            }
        } catch (err) {
            setError("Error requesting device orientation permission.");
            console.error(err);
        }
      }
      setIsLoading(false);
  }

  useEffect(() => {
    requestPermission();
  }, []);
  
  const finalRotation = qiblaDirection - compassHeading;

  if (isLoading) {
      return <div className="flex flex-col items-center justify-center h-full text-center">
        <Spinner/>
        <p className="mt-4">Waiting for compass permission...</p>
      </div>;
  }
  
  if (error) {
    return <div className="flex flex-col items-center justify-center h-full text-center p-4 bg-primary-color/50 rounded-lg">
        <h3 className="text-xl font-bold text-red-400">Compass Error</h3>
        <p className="text-red-300 mt-2">{error}</p>
        <button onClick={requestPermission} className="mt-4 bg-accent-color text-primary-color font-bold py-2 px-6 rounded-lg">
            Retry Permission
        </button>
    </div>
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-accent-color mb-4">Qibla Direction</h2>
        <p className="mb-4 text-gray-300 font-mono">{qiblaDirection.toFixed(2)}°</p>
        <div 
          className="relative w-64 h-64 rounded-full bg-primary-color border-4 border-secondary-color/50 transition-transform duration-500 ease-in-out"
          style={{ transform: `rotate(${-compassHeading}deg)`}}
          >
            {/* Compass Rose */}
            <div className="absolute top-1 text-lg font-bold text-accent-color">N</div>
            <div className="absolute bottom-1 text-lg font-bold">S</div>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-lg font-bold">W</div>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-lg font-bold">E</div>
            {[...Array(12)].map((_, i) => (
                <div key={i} className="absolute h-full w-full" style={{transform: `rotate(${i * 30}deg)`}}>
                    <div className="absolute top-0 mx-auto h-4 w-px bg-secondary-color/70 left-1/2"></div>
                </div>
            ))}

            {/* Qibla Indicator Arrow */}
            <div 
                className="absolute inset-0 flex justify-center"
                style={{ transform: `rotate(${qiblaDirection}deg)` }}
            >
                <div 
                    className="w-8 h-8 -mt-2 bg-accent-color/90 text-primary-color rounded-full flex items-center justify-center"
                >
                  <KaabaIcon className="w-5 h-5"/>
                </div>
                <div className="absolute top-6 w-1 h-24 bg-gradient-to-b from-accent-color/90 to-transparent"></div>
            </div>
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-4 h-4 bg-secondary-color rounded-full border-2 border-accent-color"></div>
            </div>
        </div>
        <div className="relative mt-6 text-center">
          <div className="absolute -top-10 w-full flex justify-center">
             <div className="w-0 h-0 border-x-8 border-x-transparent border-t-8 border-t-accent-color"></div>
          </div>
          <p className="text-lg text-gray-300">
              Align your device with North.
          </p>
          <p className="text-sm text-gray-500">The icon points to the Qibla.</p>
        </div>
    </div>
  );
};

export default Qibla;