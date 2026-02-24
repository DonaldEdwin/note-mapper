/**
 * scales.js
 * Complete scale definitions for all 12 keys.
 * Each scale is an ordered array of pitch classes (no octave numbers).
 * The order defines the degree — index 0 is always the root.
 *
 * Keys: C, C#, D, Eb, E, F, F#, G, Ab, A, Bb, B
 */

// ─── Pentatonic Minor (5 notes) ──────────────────────────────────────────────
// Formula: 1 b3 4 5 b7

export const PENTATONIC_MINOR = {
  "C":  ["C",  "Eb", "F",  "G",  "Bb"],
  "C#": ["C#", "E",  "F#", "G#", "B"],
  "D":  ["D",  "F",  "G",  "A",  "C"],
  "Eb": ["Eb", "Gb", "Ab", "Bb", "Db"],
  "E":  ["E",  "G",  "A",  "B",  "D"],
  "F":  ["F",  "Ab", "Bb", "C",  "Eb"],
  "F#": ["F#", "A",  "B",  "C#", "E"],
  "G":  ["G",  "Bb", "C",  "D",  "F"],
  "Ab": ["Ab", "B",  "Db", "Eb", "Gb"],
  "A":  ["A",  "C",  "D",  "E",  "G"],
  "Bb": ["Bb", "Db", "Eb", "F",  "Ab"],
  "B":  ["B",  "D",  "E",  "F#", "A"],
}

// ─── Pentatonic Major (5 notes) ──────────────────────────────────────────────
// Formula: 1 2 3 5 6

export const PENTATONIC_MAJOR = {
  "C":  ["C",  "D",  "E",  "G",  "A"],
  "C#": ["C#", "D#", "F",  "G#", "A#"],
  "D":  ["D",  "E",  "F#", "A",  "B"],
  "Eb": ["Eb", "F",  "G",  "Bb", "C"],
  "E":  ["E",  "F#", "G#", "B",  "C#"],
  "F":  ["F",  "G",  "A",  "C",  "D"],
  "F#": ["F#", "G#", "A#", "C#", "D#"],
  "G":  ["G",  "A",  "B",  "D",  "E"],
  "Ab": ["Ab", "Bb", "C",  "Eb", "F"],
  "A":  ["A",  "B",  "C#", "E",  "F#"],
  "Bb": ["Bb", "C",  "D",  "F",  "G"],
  "B":  ["B",  "C#", "D#", "F#", "G#"],
}

// ─── Blues (6 notes) ─────────────────────────────────────────────────────────
// Formula: 1 b3 4 b5 5 b7

export const BLUES = {
  "C":  ["C",  "Eb", "F",  "Gb", "G",  "Bb"],
  "C#": ["C#", "E",  "F#", "G",  "G#", "B"],
  "D":  ["D",  "F",  "G",  "Ab", "A",  "C"],
  "Eb": ["Eb", "Gb", "Ab", "A",  "Bb", "Db"],
  "E":  ["E",  "G",  "A",  "Bb", "B",  "D"],
  "F":  ["F",  "Ab", "Bb", "B",  "C",  "Eb"],
  "F#": ["F#", "A",  "B",  "C",  "C#", "E"],
  "G":  ["G",  "Bb", "C",  "Db", "D",  "F"],
  "Ab": ["Ab", "B",  "Db", "D",  "Eb", "Gb"],
  "A":  ["A",  "C",  "D",  "Eb", "E",  "G"],
  "Bb": ["Bb", "Db", "Eb", "E",  "F",  "Ab"],
  "B":  ["B",  "D",  "E",  "F",  "F#", "A"],
}

// ─── Major / Ionian (7 notes) ────────────────────────────────────────────────
// Formula: 1 2 3 4 5 6 7

export const MAJOR = {
  "C":  ["C",  "D",  "E",  "F",  "G",  "A",  "B"],
  "C#": ["C#", "D#", "F",  "F#", "G#", "A#", "C"],
  "D":  ["D",  "E",  "F#", "G",  "A",  "B",  "C#"],
  "Eb": ["Eb", "F",  "G",  "Ab", "Bb", "C",  "D"],
  "E":  ["E",  "F#", "G#", "A",  "B",  "C#", "D#"],
  "F":  ["F",  "G",  "A",  "Bb", "C",  "D",  "E"],
  "F#": ["F#", "G#", "A#", "B",  "C#", "D#", "F"],
  "G":  ["G",  "A",  "B",  "C",  "D",  "E",  "F#"],
  "Ab": ["Ab", "Bb", "C",  "Db", "Eb", "F",  "G"],
  "A":  ["A",  "B",  "C#", "D",  "E",  "F#", "G#"],
  "Bb": ["Bb", "C",  "D",  "Eb", "F",  "G",  "A"],
  "B":  ["B",  "C#", "D#", "E",  "F#", "G#", "A#"],
}

// ─── Natural Minor / Aeolian (7 notes) ───────────────────────────────────────
// Formula: 1 2 b3 4 5 b6 b7

export const NATURAL_MINOR = {
  "C":  ["C",  "D",  "Eb", "F",  "G",  "Ab", "Bb"],
  "C#": ["C#", "D#", "E",  "F#", "G#", "A",  "B"],
  "D":  ["D",  "E",  "F",  "G",  "A",  "Bb", "C"],
  "Eb": ["Eb", "F",  "Gb", "Ab", "Bb", "B",  "Db"],
  "E":  ["E",  "F#", "G",  "A",  "B",  "C",  "D"],
  "F":  ["F",  "G",  "Ab", "Bb", "C",  "Db", "Eb"],
  "F#": ["F#", "G#", "A",  "B",  "C#", "D",  "E"],
  "G":  ["G",  "A",  "Bb", "C",  "D",  "Eb", "F"],
  "Ab": ["Ab", "Bb", "B",  "Db", "Eb", "E",  "Gb"],
  "A":  ["A",  "B",  "C",  "D",  "E",  "F",  "G"],
  "Bb": ["Bb", "C",  "Db", "Eb", "F",  "Gb", "Ab"],
  "B":  ["B",  "C#", "D",  "E",  "F#", "G",  "A"],
}

// ─── Dorian (7 notes) ────────────────────────────────────────────────────────
// Formula: 1 2 b3 4 5 6 b7

export const DORIAN = {
  "C":  ["C",  "D",  "Eb", "F",  "G",  "A",  "Bb"],
  "C#": ["C#", "D#", "E",  "F#", "G#", "A#", "B"],
  "D":  ["D",  "E",  "F",  "G",  "A",  "B",  "C"],
  "Eb": ["Eb", "F",  "Gb", "Ab", "Bb", "C",  "Db"],
  "E":  ["E",  "F#", "G",  "A",  "B",  "C#", "D"],
  "F":  ["F",  "G",  "Ab", "Bb", "C",  "D",  "Eb"],
  "F#": ["F#", "G#", "A",  "B",  "C#", "D#", "E"],
  "G":  ["G",  "A",  "Bb", "C",  "D",  "E",  "F"],
  "Ab": ["Ab", "Bb", "B",  "Db", "Eb", "F",  "Gb"],
  "A":  ["A",  "B",  "C",  "D",  "E",  "F#", "G"],
  "Bb": ["Bb", "C",  "Db", "Eb", "F",  "G",  "Ab"],
  "B":  ["B",  "C#", "D",  "E",  "F#", "G#", "A"],
}

// ─── Phrygian (7 notes) ──────────────────────────────────────────────────────
// Formula: 1 b2 b3 4 5 b6 b7

export const PHRYGIAN = {
  "C":  ["C",  "Db", "Eb", "F",  "G",  "Ab", "Bb"],
  "C#": ["C#", "D",  "E",  "F#", "G#", "A",  "B"],
  "D":  ["D",  "Eb", "F",  "G",  "A",  "Bb", "C"],
  "Eb": ["Eb", "E",  "Gb", "Ab", "Bb", "B",  "Db"],
  "E":  ["E",  "F",  "G",  "A",  "B",  "C",  "D"],
  "F":  ["F",  "Gb", "Ab", "Bb", "C",  "Db", "Eb"],
  "F#": ["F#", "G",  "A",  "B",  "C#", "D",  "E"],
  "G":  ["G",  "Ab", "Bb", "C",  "D",  "Eb", "F"],
  "Ab": ["Ab", "A",  "B",  "Db", "Eb", "E",  "Gb"],
  "A":  ["A",  "Bb", "C",  "D",  "E",  "F",  "G"],
  "Bb": ["Bb", "B",  "Db", "Eb", "F",  "Gb", "Ab"],
  "B":  ["B",  "C",  "D",  "E",  "F#", "G",  "A"],
}

// ─── Lydian (7 notes) ────────────────────────────────────────────────────────
// Formula: 1 2 3 #4 5 6 7

export const LYDIAN = {
  "C":  ["C",  "D",  "E",  "F#", "G",  "A",  "B"],
  "C#": ["C#", "D#", "F",  "G",  "G#", "A#", "C"],
  "D":  ["D",  "E",  "F#", "G#", "A",  "B",  "C#"],
  "Eb": ["Eb", "F",  "G",  "A",  "Bb", "C",  "D"],
  "E":  ["E",  "F#", "G#", "A#", "B",  "C#", "D#"],
  "F":  ["F",  "G",  "A",  "B",  "C",  "D",  "E"],
  "F#": ["F#", "G#", "A#", "C",  "C#", "D#", "F"],
  "G":  ["G",  "A",  "B",  "C#", "D",  "E",  "F#"],
  "Ab": ["Ab", "Bb", "C",  "D",  "Eb", "F",  "G"],
  "A":  ["A",  "B",  "C#", "D#", "E",  "F#", "G#"],
  "Bb": ["Bb", "C",  "D",  "E",  "F",  "G",  "A"],
  "B":  ["B",  "C#", "D#", "F",  "F#", "G#", "A#"],
}

// ─── Mixolydian (7 notes) ────────────────────────────────────────────────────
// Formula: 1 2 3 4 5 6 b7

export const MIXOLYDIAN = {
  "C":  ["C",  "D",  "E",  "F",  "G",  "A",  "Bb"],
  "C#": ["C#", "D#", "F",  "F#", "G#", "A#", "B"],
  "D":  ["D",  "E",  "F#", "G",  "A",  "B",  "C"],
  "Eb": ["Eb", "F",  "G",  "Ab", "Bb", "C",  "Db"],
  "E":  ["E",  "F#", "G#", "A",  "B",  "C#", "D"],
  "F":  ["F",  "G",  "A",  "Bb", "C",  "D",  "Eb"],
  "F#": ["F#", "G#", "A#", "B",  "C#", "D#", "E"],
  "G":  ["G",  "A",  "B",  "C",  "D",  "E",  "F"],
  "Ab": ["Ab", "Bb", "C",  "Db", "Eb", "F",  "Gb"],
  "A":  ["A",  "B",  "C#", "D",  "E",  "F#", "G"],
  "Bb": ["Bb", "C",  "D",  "Eb", "F",  "G",  "Ab"],
  "B":  ["B",  "C#", "D#", "E",  "F#", "G#", "A"],
}

// ─── Locrian (7 notes) ───────────────────────────────────────────────────────
// Formula: 1 b2 b3 4 b5 b6 b7

export const LOCRIAN = {
  "C":  ["C",  "Db", "Eb", "F",  "Gb", "Ab", "Bb"],
  "C#": ["C#", "D",  "E",  "F#", "G",  "A",  "B"],
  "D":  ["D",  "Eb", "F",  "G",  "Ab", "Bb", "C"],
  "Eb": ["Eb", "E",  "Gb", "Ab", "A",  "B",  "Db"],
  "E":  ["E",  "F",  "G",  "A",  "Bb", "C",  "D"],
  "F":  ["F",  "Gb", "Ab", "Bb", "B",  "Db", "Eb"],
  "F#": ["F#", "G",  "A",  "B",  "C",  "D",  "E"],
  "G":  ["G",  "Ab", "Bb", "C",  "Db", "Eb", "F"],
  "Ab": ["Ab", "A",  "B",  "Db", "D",  "E",  "Gb"],
  "A":  ["A",  "Bb", "C",  "D",  "Eb", "F",  "G"],
  "Bb": ["Bb", "B",  "Db", "Eb", "E",  "Gb", "Ab"],
  "B":  ["B",  "C",  "D",  "E",  "F",  "G",  "A"],
}

// ─── Harmonic Minor (7 notes) ────────────────────────────────────────────────
// Formula: 1 2 b3 4 5 b6 7

export const HARMONIC_MINOR = {
  "C":  ["C",  "D",  "Eb", "F",  "G",  "Ab", "B"],
  "C#": ["C#", "D#", "E",  "F#", "G#", "A",  "C"],
  "D":  ["D",  "E",  "F",  "G",  "A",  "Bb", "C#"],
  "Eb": ["Eb", "F",  "Gb", "Ab", "Bb", "B",  "D"],
  "E":  ["E",  "F#", "G",  "A",  "B",  "C",  "D#"],
  "F":  ["F",  "G",  "Ab", "Bb", "C",  "Db", "E"],
  "F#": ["F#", "G#", "A",  "B",  "C#", "D",  "F"],
  "G":  ["G",  "A",  "Bb", "C",  "D",  "Eb", "F#"],
  "Ab": ["Ab", "Bb", "B",  "Db", "Eb", "E",  "G"],
  "A":  ["A",  "B",  "C",  "D",  "E",  "F",  "G#"],
  "Bb": ["Bb", "C",  "Db", "Eb", "F",  "Gb", "A"],
  "B":  ["B",  "C#", "D",  "E",  "F#", "G",  "A#"],
}

// ─── Melodic Minor (7 notes) ─────────────────────────────────────────────────
// Formula: 1 2 b3 4 5 6 7

export const MELODIC_MINOR = {
  "C":  ["C",  "D",  "Eb", "F",  "G",  "A",  "B"],
  "C#": ["C#", "D#", "E",  "F#", "G#", "A#", "C"],
  "D":  ["D",  "E",  "F",  "G",  "A",  "B",  "C#"],
  "Eb": ["Eb", "F",  "Gb", "Ab", "Bb", "C",  "D"],
  "E":  ["E",  "F#", "G",  "A",  "B",  "C#", "D#"],
  "F":  ["F",  "G",  "Ab", "Bb", "C",  "D",  "E"],
  "F#": ["F#", "G#", "A",  "B",  "C#", "D#", "F"],
  "G":  ["G",  "A",  "Bb", "C",  "D",  "E",  "F#"],
  "Ab": ["Ab", "Bb", "B",  "Db", "Eb", "F",  "G"],
  "A":  ["A",  "B",  "C",  "D",  "E",  "F#", "G#"],
  "Bb": ["Bb", "C",  "Db", "Eb", "F",  "G",  "A"],
  "B":  ["B",  "C#", "D",  "E",  "F#", "G#", "A#"],
}

// ─── Phrygian Dominant (7 notes) ─────────────────────────────────────────────
// Formula: 1 b2 3 4 5 b6 b7  (Spanish/metal feel)

export const PHRYGIAN_DOMINANT = {
  "C":  ["C",  "Db", "E",  "F",  "G",  "Ab", "Bb"],
  "C#": ["C#", "D",  "F",  "F#", "G#", "A",  "B"],
  "D":  ["D",  "Eb", "F#", "G",  "A",  "Bb", "C"],
  "Eb": ["Eb", "E",  "G",  "Ab", "Bb", "B",  "Db"],
  "E":  ["E",  "F",  "G#", "A",  "B",  "C",  "D"],
  "F":  ["F",  "Gb", "A",  "Bb", "C",  "Db", "Eb"],
  "F#": ["F#", "G",  "A#", "B",  "C#", "D",  "E"],
  "G":  ["G",  "Ab", "B",  "C",  "D",  "Eb", "F"],
  "Ab": ["Ab", "A",  "C",  "Db", "Eb", "E",  "Gb"],
  "A":  ["A",  "Bb", "C#", "D",  "E",  "F",  "G"],
  "Bb": ["Bb", "B",  "D",  "Eb", "F",  "Gb", "Ab"],
  "B":  ["B",  "C",  "D#", "E",  "F#", "G",  "A"],
}

// ─── Whole Tone (6 notes) ────────────────────────────────────────────────────
// Formula: all whole steps — only 2 unique versions exist, rest are modes of same scale

export const WHOLE_TONE = {
  "C":  ["C",  "D",  "E",  "F#", "G#", "A#"],
  "C#": ["C#", "D#", "F",  "G",  "A",  "B"],
  "D":  ["D",  "E",  "F#", "G#", "A#", "C"],
  "Eb": ["Eb", "F",  "G",  "A",  "B",  "C#"],
  "E":  ["E",  "F#", "G#", "A#", "C",  "D"],
  "F":  ["F",  "G",  "A",  "B",  "C#", "D#"],
  "F#": ["F#", "G#", "A#", "C",  "D",  "E"],
  "G":  ["G",  "A",  "B",  "C#", "D#", "F"],
  "Ab": ["Ab", "Bb", "C",  "D",  "E",  "F#"],
  "A":  ["A",  "B",  "C#", "D#", "F",  "G"],
  "Bb": ["Bb", "C",  "D",  "E",  "F#", "G#"],
  "B":  ["B",  "C#", "D#", "F",  "G",  "A"],
}

// ─── Diminished (8 notes) ────────────────────────────────────────────────────
// Formula: alternating whole and half steps

export const DIMINISHED = {
  "C":  ["C",  "D",  "Eb", "F",  "Gb", "Ab", "A",  "B"],
  "C#": ["C#", "D#", "E",  "F#", "G",  "A",  "Bb", "C"],
  "D":  ["D",  "E",  "F",  "G",  "Ab", "Bb", "B",  "C#"],
  "Eb": ["Eb", "F",  "Gb", "Ab", "A",  "B",  "C",  "D"],
  "E":  ["E",  "F#", "G",  "A",  "Bb", "C",  "Db", "D#"],
  "F":  ["F",  "G",  "Ab", "Bb", "B",  "Db", "D",  "E"],
  "F#": ["F#", "G#", "A",  "B",  "C",  "D",  "Eb", "F"],
  "G":  ["G",  "A",  "Bb", "C",  "Db", "Eb", "E",  "F#"],
  "Ab": ["Ab", "Bb", "B",  "Db", "D",  "E",  "F",  "G"],
  "A":  ["A",  "B",  "C",  "D",  "Eb", "F",  "F#", "G#"],
  "Bb": ["Bb", "C",  "Db", "Eb", "E",  "F#", "G",  "A"],
  "B":  ["B",  "C#", "D",  "E",  "F",  "G",  "Ab", "A#"],
}

// ─── Convenience lookup ───────────────────────────────────────────────────────

export const SCALES = {
  "major":              MAJOR,
  "natural_minor":      NATURAL_MINOR,
  "pentatonic_minor":   PENTATONIC_MINOR,
  "pentatonic_major":   PENTATONIC_MAJOR,
  "blues":              BLUES,
  "dorian":             DORIAN,
  "phrygian":           PHRYGIAN,
  "lydian":             LYDIAN,
  "mixolydian":         MIXOLYDIAN,
  "locrian":            LOCRIAN,
  "harmonic_minor":     HARMONIC_MINOR,
  "melodic_minor":      MELODIC_MINOR,
  "phrygian_dominant":  PHRYGIAN_DOMINANT,
  "whole_tone":         WHOLE_TONE,
  "diminished":         DIMINISHED,
}

// list of all valid root keys
export const KEYS = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"]