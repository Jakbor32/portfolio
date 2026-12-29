/** How far a plucked string is from its place. It sounds in several tones at once, so a wave runs along it. */
export const swing = (part: number, time: number) =>
  [1, 2, 3, 4, 5].reduce(
    (sum, n) =>
      sum +
      ((Math.sin(n * 2.1) * Math.sin(n * Math.PI * part)) / n) *
        Math.sin(17 * n * time) *
        Math.exp(-n * time),
    0
  )
