import { D9ClockState } from '../types';

export const CYCLE_NAMES = [
  'Genesis & Clear Intent',
  'First Current (Strategic Architecture)',
  'High Leverage (Deep Construction)',
  'Zenith Focus (Apex Creation)',
  'Midday Tide (Integration & Recovery)',
  'Afternoon Synthesis (Execution Flow)',
  'Momentum Apex (Shipping & Delivery)',
  'Sunset Harvest (90/9/1 Distribution)',
  'Sovereign Emancipation (Freedom & Expansion)'
];

export function calculateD9State(now: Date = new Date()): D9ClockState {
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // Active sovereign cycles map across daytime 08:00 to 17:00 (or modulo 9 for 24h continuous rhythm)
  // Standard industrial hour minute breakdown:
  // Minutes 0 to 53 = 54-minute Sovereign Hour
  // Minutes 54 to 59 = 6-minute Tide Buffer / Dissolution
  const minuteOfHour = minutes;
  const inBufferZone = minuteOfHour >= 54;

  const minutesInCycle = inBufferZone ? 54 : minuteOfHour;
  const secondsInMinute = seconds;

  // Cycle index: (hours % 9) + 1 (1 through 9)
  const cycleIndex = ((hours + 8) % 9); // maps natural morning hours smoothly
  const cycleNumber = cycleIndex + 1;
  const cycleName = CYCLE_NAMES[cycleIndex] || 'Sovereign Current';

  // Apex Period detection:
  // Within the 54-minute hour, the Apex Focus Window is from Minute 10 to Minute 45 (36 minutes of deep flow)
  let isApex = false;
  let phase: D9ClockState['phase'] = 'Ascent';
  let apexRemainingMinutes = 0;

  if (inBufferZone) {
    phase = 'Tide Dissolution';
    isApex = false;
    apexRemainingMinutes = 0;
  } else if (minutesInCycle < 10) {
    phase = 'Ascent';
    isApex = false;
    apexRemainingMinutes = 10 - minutesInCycle;
  } else if (minutesInCycle >= 10 && minutesInCycle <= 45) {
    phase = 'Apex Focus';
    isApex = true;
    apexRemainingMinutes = 45 - minutesInCycle;
  } else {
    phase = 'Tide Dissolution';
    isApex = false;
    apexRemainingMinutes = 0;
  }

  // Calculate percentage of the 54-minute cycle completed
  const totalCycleSeconds = 54 * 60;
  const elapsedCycleSeconds = inBufferZone 
    ? totalCycleSeconds 
    : (minutesInCycle * 60 + secondsInMinute);
  const totalCycleSecondsRemaining = inBufferZone 
    ? (60 - minuteOfHour) * 60 
    : Math.max(0, totalCycleSeconds - elapsedCycleSeconds);

  const progressPercent = Math.min(100, Math.round((elapsedCycleSeconds / totalCycleSeconds) * 100));

  const standardTimeStr = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return {
    standardTimeStr,
    activeCycle: cycleNumber,
    cycleName,
    minutesInCycle,
    secondsInMinute,
    totalCycleSecondsRemaining,
    isApex,
    apexRemainingMinutes,
    phase,
    progressPercent,
  };
}

export function convertStandardToD9(hourStr: string): {
  d9Cycle: number;
  cycleName: string;
  minuteInD9: number;
  isApex: boolean;
  statusText: string;
} {
  const parts = hourStr.split(':');
  const h = parseInt(parts[0], 10) || 0;
  const m = parseInt(parts[1], 10) || 0;

  const cycleIndex = ((h + 8) % 9);
  const cycleNumber = cycleIndex + 1;
  const cycleName = CYCLE_NAMES[cycleIndex];

  const inBuffer = m >= 54;
  const isApex = !inBuffer && m >= 10 && m <= 45;

  let statusText = '';
  if (inBuffer) {
    statusText = 'Tide Dissolution Window (6-min transition)';
  } else if (isApex) {
    statusText = 'Active Apex Flow Window (High Cognitive Bandwidth)';
  } else if (m < 10) {
    statusText = 'Ascent Phase (Flow Priming)';
  } else {
    statusText = 'Descent Phase (Consolidation)';
  }

  return {
    d9Cycle: cycleNumber,
    cycleName,
    minuteInD9: inBuffer ? 54 : m,
    isApex,
    statusText,
  };
}
