/**
 * degrees.js
 * Resolves a note from note-listener into a scale degree.
 * A degree is just the position of the note in the scale — 0 is the root.
 */

// ─── Enharmonic equivalents ──────────────────────────────────────────────────
// Some notes have two names (C# = Db, F# = Gb etc).
// This map normalizes them so lookups always work regardless of which
// name the scale uses vs which name note-listener detected.

const ENHARMONIC = {
  "Db": "C#",
  "D#": "Eb",
  "Gb": "F#",
  "G#": "Ab",
  "A#": "Bb",
  // and the reverse
  "C#": "Db",
  "Eb": "D#",
  "F#": "Gb",
  "Ab": "G#",
  "Bb": "A#",
}

// ─── Utilities ───────────────────────────────────────────────────────────────

/**
 * Strips the octave number from a note string.
 * "A2" → "A",  "C#3" → "C#",  "Bb4" → "Bb"
 */
export function pitchClass(note) {
  return note.replace(/\d/g, "")
}

/**
 * Looks up a pitch class in a scale, trying both its name
 * and its enharmonic equivalent.
 * Returns the index (degree) or -1 if not found.
 */
function findInScale(pc, scale) {
  const direct = scale.indexOf(pc)
  if (direct !== -1) return direct

  const alt = ENHARMONIC[pc]
  if (alt) return scale.indexOf(alt)

  return -1
}

// ─── Main exports ────────────────────────────────────────────────────────────

/**
 * Returns the scale degree (0-based) of a note within a scale.
 * Returns null if the note is not in the scale.
 *
 * @param {string}   note   - note string from note-listener e.g. "A2"
 * @param {string[]} scale  - scale array from scales.js e.g. ["A","C","D","E","G"]
 * @returns {number|null}
 *
 * @example
 * getDegree("A2", ["A","C","D","E","G"]) // → 0  (root)
 * getDegree("E3", ["A","C","D","E","G"]) // → 3
 * getDegree("F#2",["A","C","D","E","G"]) // → null (not in scale)
 */
export function getDegree(note, scale) {
  const pc = pitchClass(note)
  const degree = findInScale(pc, scale)
  return degree === -1 ? null : degree
}

/**
 * Same as getDegree but with cents tolerance.
 * Useful when the player is slightly out of tune —
 * accepts the note if it's within centsTolerance cents of a scale degree.
 *
 * @param {string}   note            - note string from note-listener e.g. "A2"
 * @param {number}   freq            - frequency in Hz from note-listener
 * @param {string[]} scale           - scale array from scales.js
 * @param {number}   centsTolerance  - how many cents off to still accept (default 40)
 * @returns {number|null}
 */
export function getDegreeWithTolerance(note, freq, scale, centsTolerance = 40) {
  // first try exact match
  const exact = getDegree(note, scale)
  if (exact !== null) return exact

  // if no exact match, check if freq is close enough to any scale degree
  for (let i = 0; i < scale.length; i++) {
    const targetFreq = noteNameToFreq(scale[i])
    if (!targetFreq) continue

    // check across multiple octaves (2 through 6)
    for (let octave = 2; octave <= 6; octave++) {
      const octaveFreq = targetFreq * Math.pow(2, octave - 4)
      const cents = Math.abs(1200 * Math.log2(freq / octaveFreq))
      if (cents <= centsTolerance) return i
    }
  }

  return null
}

/**
 * Converts a pitch class name to its frequency in octave 4.
 * Used internally by getDegreeWithTolerance.
 */
function noteNameToFreq(pc) {
  const A4 = 440
  const NOTE_NAMES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]

  // normalize enharmonics to sharps for lookup
  const normalized = ENHARMONIC[pc] && NOTE_NAMES.includes(ENHARMONIC[pc])
    ? ENHARMONIC[pc]
    : pc

  const semitone = NOTE_NAMES.indexOf(normalized)
  if (semitone === -1) return null

  // semitones from A4 (midi 69) → freq
  const midi = semitone + 60 // C4 = midi 60
  return A4 * Math.pow(2, (midi - 69) / 12)
}

/**
 * Returns the note name for a given degree in a scale.
 * The reverse of getDegree — useful for displaying what note to play next.
 *
 * @param {number}   degree - 0-based degree index
 * @param {string[]} scale  - scale array from scales.js
 * @returns {string|null}
 *
 * @example
 * degreeToNote(0, ["A","C","D","E","G"]) // → "A"
 * degreeToNote(3, ["A","C","D","E","G"]) // → "E"
 */
export function degreeToNote(degree, scale) {
  return scale[degree] ?? null
}

/**
 * Returns true if a note is in the scale, false if not.
 * Useful for filtering out notes that don't belong before mapping to actions.
 */
export function isInScale(note, scale) {
  return getDegree(note, scale) !== null
}