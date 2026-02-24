/**
 * intervals.js
 * Detects and names the interval between two simultaneously detected notes.
 * Works with the notes array from note-listener's onNotes callback.
 */

// ─── Interval definitions ────────────────────────────────────────────────────

export const INTERVALS = {
  0:  { name: "Unison",        short: "P1",  character: "same note"            },
  1:  { name: "Minor 2nd",     short: "m2",  character: "tense, dissonant"     },
  2:  { name: "Major 2nd",     short: "M2",  character: "stepwise, mild"       },
  3:  { name: "Minor 3rd",     short: "m3",  character: "minor, sad"           },
  4:  { name: "Major 3rd",     short: "M3",  character: "major, bright"        },
  5:  { name: "Perfect 4th",   short: "P4",  character: "open, suspended"      },
  6:  { name: "Tritone",       short: "TT",  character: "maximum tension"      },
  7:  { name: "Perfect 5th",   short: "P5",  character: "power chord, strong"  },
  8:  { name: "Minor 6th",     short: "m6",  character: "melancholic"          },
  9:  { name: "Major 6th",     short: "M6",  character: "warm, resolved"       },
  10: { name: "Minor 7th",     short: "m7",  character: "bluesy, unresolved"   },
  11: { name: "Major 7th",     short: "M7",  character: "jazzy, tense"         },
  12: { name: "Octave",        short: "P8",  character: "same note reinforced" },
}

// ─── Utilities ───────────────────────────────────────────────────────────────

/**
 * Converts a frequency to a MIDI note number (not rounded — keeps decimals).
 * Used for interval calculation so we work in semitone space.
 */
function freqToMidi(freq) {
  return 12 * Math.log2(freq / 440) + 69
}

// ─── Main exports ────────────────────────────────────────────────────────────

/**
 * Returns the interval in semitones between two frequencies.
 * Always returns a positive number between 0 and 12 (octave-reduced).
 *
 * @param {number} freqA
 * @param {number} freqB
 * @returns {number} semitones 0–12
 *
 * @example
 * getInterval(440, 660) // → 7  (perfect 5th, A4 to E5)
 * getInterval(440, 880) // → 12 (octave)
 */
export function getInterval(freqA, freqB) {
  const semitones = Math.abs(freqToMidi(freqA) - freqToMidi(freqB))
  return Math.round(semitones) % 12 || 12
  // the || 12 means: if mod 12 gives 0 (an octave), return 12 not 0
  // so unison (same note) = 0, octave = 12, everything else 1–11
}

/**
 * Returns the full interval info object for two frequencies.
 *
 * @param {number} freqA
 * @param {number} freqB
 * @returns {{ semitones, name, short, character }}
 *
 * @example
 * getIntervalInfo(440, 660)
 * // → { semitones: 7, name: "Perfect 5th", short: "P5", character: "power chord, strong" }
 */
export function getIntervalInfo(freqA, freqB) {
  const semitones = getInterval(freqA, freqB)
  return { semitones, ...INTERVALS[semitones] }
}

/**
 * Detects an interval from the notes array given by note-listener's onNotes.
 * Only looks at notes with isOnset: true so held notes don't re-trigger.
 *
 * Uses a timing window — notes don't have to arrive in the exact same frame,
 * just within windowMs milliseconds of each other.
 *
 * @param {Array}  notes     - the notes array from onNotes
 * @param {Array}  history   - a mutable array you maintain across calls (pass [] initially)
 * @param {number} windowMs  - how long to wait for a second note (default 150ms)
 * @returns {{ semitones, name, short, character, notes } | null}
 *
 * @example
 * const history = []
 *
 * onNotes(notes) {
 *   const interval = detectInterval(notes, history)
 *   if (interval) console.log(interval.name) // "Perfect 5th"
 * }
 */
export function detectInterval(notes, history, windowMs = 150) {
  const now = Date.now()

  // add any new onsets to the history buffer
  for (const n of notes) {
    if (n.isOnset) {
      history.push({ freq: n.freq, note: n.note, time: now })
    }
  }

  // remove entries older than the window
  while (history.length && now - history[0].time > windowMs) {
    history.shift()
  }

  // if we have at least two notes in the window, we have an interval
  if (history.length >= 2) {
    const a = history[0]
    const b = history[1]
    const info = getIntervalInfo(a.freq, b.freq)

    // clear history so we don't keep re-firing the same interval
    history.length = 0

    return {
      ...info,
      notes: [a.note, b.note],
    }
  }

  return null
}

/**
 * Checks if a detected interval matches a named interval.
 * Useful for if/else game logic without dealing with semitone numbers.
 *
 * @param {number} semitones  - from getInterval()
 * @param {string} name       - interval short name e.g. "P5", "m3", "TT"
 * @returns {boolean}
 *
 * @example
 * if (isInterval(semitones, "P5")) triggerAction("power_attack")
 */
export function isInterval(semitones, name) {
  return INTERVALS[semitones]?.short === name
}