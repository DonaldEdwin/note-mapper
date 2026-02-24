/**
 * mapper.js
 * Maps scale degrees and intervals to game actions.
 * This is the final layer — it takes what degrees.js and intervals.js
 * give you and turns them into something your game can act on.
 */

// ─── Default action maps ─────────────────────────────────────────────────────

// 5 note pentatonic — good for simple games
export const ACTIONS_5 = {
  0: "jump",
  1: "move_left",
  2: "move_right",
  3: "attack",
  4: "shield",
}

// 6 note blues — adds one extra action
export const ACTIONS_6 = {
  0: "jump",
  1: "move_left",
  2: "move_right",
  3: "attack",
  4: "shield",
  5: "special",
}

// 7 note diatonic — full action set
export const ACTIONS_7 = {
  0: "jump",
  1: "move_left",
  2: "move_right",
  3: "attack",
  4: "shield",
  5: "special",
  6: "ultimate",
}

// interval-based actions — two notes played together
export const ACTIONS_INTERVAL = {
  7:  "power_attack",   // perfect 5th — power chord
  3:  "block",          // minor 3rd
  4:  "dodge",          // major 3rd
  12: "ultimate",       // octave
  5:  "special",        // perfect 4th
  6:  "taunt",          // tritone — maximum tension
  10: "roll",           // minor 7th
  9:  "heal",           // major 6th
}

// ─── Main exports ────────────────────────────────────────────────────────────

/**
 * Creates a mapper instance that connects note-listener output
 * to game actions. This is the main thing you use in your app.
 *
 * @param {object} opts
 * @param {string[]}      opts.scale           - scale array from scales.js
 * @param {object}        [opts.degreeActions] - degree → action map (default ACTIONS_7)
 * @param {object}        [opts.intervalActions] - semitones → action map (default ACTIONS_INTERVAL)
 * @param {number}        [opts.centsTolerance] - how many cents off to still accept (default 40)
 * @param {number}        [opts.intervalWindow] - ms window for interval detection (default 150)
 * @param {function}      opts.onAction        - fires when any action is triggered
 *
 * @returns {{ process, setScale, setDegreeActions, setIntervalActions }}
 *
 * @example
 * const mapper = createMapper({
 *   scale: SCALES["natural_minor"]["A"],
 *   onAction(action, meta) {
 *     console.log(action) // "jump", "power_attack" etc
 *     console.log(meta)   // { note, freq, degree, interval, isOnset }
 *   }
 * })
 *
 * // inside note-listener's onNotes:
 * onNotes(notes) {
 *   mapper.process(notes)
 * }
 */
export function createMapper({
  scale,
  degreeActions  = ACTIONS_7,
  intervalActions = ACTIONS_INTERVAL,
  centsTolerance = 40,
  intervalWindow = 150,
  onAction,
} = {}) {
  let _scale          = scale
  let _degreeActions  = degreeActions
  let _intervalActions = intervalActions
  let _intervalHistory = []

  // ── onset gate ────────────────────────────────────────────────────────────
  // tracks which notes are currently held so we only fire on the attack,
  // not continuously while the note rings
  const _heldNotes = new Set()

  function processOnsets(notes) {
    const onsets = []

    for (const n of notes) {
      if (n.isOnset && !_heldNotes.has(n.note)) {
        _heldNotes.add(n.note)
        onsets.push(n)
      }
      // if a note is no longer in the detected list, release it
    }

    // release notes that stopped sounding
    const currentNotes = new Set(notes.map(n => n.note))
    for (const held of _heldNotes) {
      if (!currentNotes.has(held)) _heldNotes.delete(held)
    }

    return onsets
  }

  // ── interval detection ────────────────────────────────────────────────────
  function processInterval(notes) {
    const now = Date.now()

    for (const n of notes) {
      if (n.isOnset) {
        _intervalHistory.push({ freq: n.freq, note: n.note, time: now })
      }
    }

    // remove old entries outside the window
    while (_intervalHistory.length && now - _intervalHistory[0].time > intervalWindow) {
      _intervalHistory.shift()
    }

    if (_intervalHistory.length >= 2) {
      const a = _intervalHistory[0]
      const b = _intervalHistory[1]

      const semitones = Math.round(
        Math.abs(12 * Math.log2(a.freq / b.freq))
      ) % 12 || 12

      _intervalHistory.length = 0
      return { semitones, notes: [a.note, b.note] }
    }

    return null
  }

  // ── degree detection ──────────────────────────────────────────────────────
  function processDegree(note, freq) {
    const pc = note.replace(/\d/g, "")

    // try direct match first
    let degree = _scale.indexOf(pc)

    // try enharmonic equivalent
    if (degree === -1) {
      const ENHARMONIC = {
        "Db":"C#","D#":"Eb","Gb":"F#","G#":"Ab","A#":"Bb",
        "C#":"Db","Eb":"D#","F#":"Gb","Ab":"G#","Bb":"A#",
      }
      const alt = ENHARMONIC[pc]
      if (alt) degree = _scale.indexOf(alt)
    }

    // try cents tolerance if still not found
    if (degree === -1 && freq) {
      for (let i = 0; i < _scale.length; i++) {
        for (let octave = 2; octave <= 6; octave++) {
          const midi  = (_scale.indexOf(_scale[i]) + 60)
          const tFreq = 440 * Math.pow(2, (midi - 69) / 12) * Math.pow(2, octave - 4)
          const cents = Math.abs(1200 * Math.log2(freq / tFreq))
          if (cents <= centsTolerance) { degree = i; break }
        }
        if (degree !== -1) break
      }
    }

    return degree === -1 ? null : degree
  }

  // ── main process function ─────────────────────────────────────────────────

  /**
   * Call this inside note-listener's onNotes with the notes array.
   * It will fire onAction for every detected action.
   *
   * @param {Array} notes - the notes array from note-listener's onNotes
   */
  function process(notes) {
    if (!notes?.length) return

    // --- interval check (two notes together) ---
    const interval = processInterval(notes)
    if (interval) {
      const action = _intervalActions[interval.semitones]
      if (action && onAction) {
        onAction(action, {
          type: "interval",
          interval: interval.semitones,
          notes: interval.notes,
        })
      }
    }

    // --- single note degree check ---
    const onsets = processOnsets(notes)
    for (const n of onsets) {
      const degree = processDegree(n.note, n.freq)
      if (degree === null) continue

      const action = _degreeActions[degree]
      if (action && onAction) {
        onAction(action, {
          type:   "degree",
          degree,
          note:   n.note,
          freq:   n.freq,
          cents:  n.cents,
          energy: n.energy,
        })
      }
    }
  }

  // ── public API ────────────────────────────────────────────────────────────

  return {
    process,

    /** swap the scale at runtime e.g. when player changes key */
    setScale(newScale) {
      _scale = newScale
      _heldNotes.clear()
      _intervalHistory.length = 0
    },

    /** swap the degree action map at runtime */
    setDegreeActions(newActions) {
      _degreeActions = newActions
    },

    /** swap the interval action map at runtime */
    setIntervalActions(newActions) {
      _intervalActions = newActions
    },

    /** returns which notes are currently being held */
    getHeldNotes() {
      return [..._heldNotes]
    },
  }
}