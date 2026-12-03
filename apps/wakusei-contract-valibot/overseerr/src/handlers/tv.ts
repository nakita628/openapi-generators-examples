import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTvTvId = os.getTvTvId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTvTvIdSeasonSeasonId = os.getTvTvIdSeasonSeasonId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTvTvIdRecommendations = os.getTvTvIdRecommendations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTvTvIdSimilar = os.getTvTvIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTvTvIdRatings = os.getTvTvIdRatings.handler(async ({ input }) => { throw new Error('Not implemented') })
