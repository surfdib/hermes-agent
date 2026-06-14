import { atom } from 'nanostores'

export type BusyMode = 'queue' | 'steer' | 'interrupt'

/** User's preferred action when pressing Enter while Hermes is busy. */
export const $busyMode = atom<BusyMode>('queue')

export function cycleBusyMode(): BusyMode {
  const next: BusyMode =
    $busyMode.get() === 'queue' ? 'steer' :
    $busyMode.get() === 'steer' ? 'interrupt' : 'queue'
  $busyMode.set(next)
  return next
}
