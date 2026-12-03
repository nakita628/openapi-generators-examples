import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnalyticsExtensions = os.getAnalyticsExtensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnalyticsGames = os.getAnalyticsGames.handler(async ({ input }) => { throw new Error('Not implemented') })
