import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserPurchases = os.getUserPurchases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserRecommendations = os.getUserRecommendations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserWatching = os.getUserWatching.handler(async ({ input }) => { throw new Error('Not implemented') })
