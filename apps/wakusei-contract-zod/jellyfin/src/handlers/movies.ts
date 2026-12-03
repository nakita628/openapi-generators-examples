import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMoviesItemIdSimilar = os.getMoviesItemIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesRecommendations = os.getMoviesRecommendations.handler(async ({ input }) => { throw new Error('Not implemented') })
