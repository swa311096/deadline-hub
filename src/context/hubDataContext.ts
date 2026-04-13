import { createContext } from 'react'
import type { HubDataset } from '../types/models'

export const HubDataContext = createContext<HubDataset | null>(null)
