import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatsApp = os.getStatsApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatsDb = os.getStatsDb.handler(async ({ input }) => { throw new Error('Not implemented') })
