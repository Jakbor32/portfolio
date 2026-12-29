/**
 * Words that wait for the script to bring them in. If it does not come, they show themselves.
 * shortcut: when it comes even later, they hide again for a moment, worth more code only if somebody sees that.
 */
export const waiting =
  'opacity-0 late:animate-[show_0s_8s_forwards]! print:opacity-100 noscript:opacity-100'
