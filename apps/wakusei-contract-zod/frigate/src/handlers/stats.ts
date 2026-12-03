import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStats = os.getStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsHistory = os.getStatsHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
