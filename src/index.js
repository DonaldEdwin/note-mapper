/**
 * index.js
 * Main entry point for note-mapper.
 * Re-exports everything from all modules so consumers
 * only need one import.
 *
 * @example
 * import { SCALES, createMapper, ACTIONS_5 } from "note-mapper"
 */

// scales
export {
  SCALES,
  KEYS,
  MAJOR,
  NATURAL_MINOR,
  PENTATONIC_MINOR,
  PENTATONIC_MAJOR,
  BLUES,
  DORIAN,
  PHRYGIAN,
  LYDIAN,
  MIXOLYDIAN,
  LOCRIAN,
  HARMONIC_MINOR,
  MELODIC_MINOR,
  PHRYGIAN_DOMINANT,
  WHOLE_TONE,
  DIMINISHED,
} from "./scales.js"

// degrees
export {
  getDegree,
  getDegreeWithTolerance,
  degreeToNote,
  isInScale,
  pitchClass,
} from "./degrees.js"

// intervals
export {
  INTERVALS,
  getInterval,
  getIntervalInfo,
  detectInterval,
  isInterval,
} from "./intervals.js"

// mapper
export {
  createMapper,
  ACTIONS_5,
  ACTIONS_6,
  ACTIONS_7,
  ACTIONS_INTERVAL,
} from "./mapper.js"
