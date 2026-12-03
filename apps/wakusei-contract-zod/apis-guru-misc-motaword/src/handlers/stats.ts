import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStats = os.getStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsCommissions = os.getStatsCommissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStatsCommissions = os.postStatsCommissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsPopularPairs = os.getStatsPopularPairs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsProjects = os.getStatsProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsStrings = os.getStatsStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
