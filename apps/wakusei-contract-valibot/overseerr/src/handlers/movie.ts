import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMovieMovieId = os.getMovieMovieId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMovieMovieIdRecommendations = os.getMovieMovieIdRecommendations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMovieMovieIdSimilar = os.getMovieMovieIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMovieMovieIdRatings = os.getMovieMovieIdRatings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMovieMovieIdRatingscombined = os.getMovieMovieIdRatingscombined.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
