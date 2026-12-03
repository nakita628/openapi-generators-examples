import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEtfs = os.getEtfs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfsFamily = os.getEtfsFamily.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfsList = os.getEtfsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfsType = os.getEtfsType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfsWorld = os.getEtfsWorld.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfsWorldComposition = os.getEtfsWorldComposition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfsWorldPerformance = os.getEtfsWorldPerformance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfsWorldRisk = os.getEtfsWorldRisk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEtfsWorldSummary = os.getEtfsWorldSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
