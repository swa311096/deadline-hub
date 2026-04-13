import { type ReactNode } from 'react'
import { getDataset } from '../data/buildDataset'
import { HubDataContext } from './hubDataContext'

export function HubDataProvider({ children }: { children: ReactNode }) {
  /** No memo: keeps seed/data changes visible after HMR and avoids a stale one-shot snapshot. */
  const value = getDataset()
  return <HubDataContext.Provider value={value}>{children}</HubDataContext.Provider>
}
