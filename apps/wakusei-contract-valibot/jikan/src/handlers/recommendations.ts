import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecommendationsAnime = os.getRecommendationsAnime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecommendationsManga = os.getRecommendationsManga.handler(async ({ input }) => { throw new Error('Not implemented') })
