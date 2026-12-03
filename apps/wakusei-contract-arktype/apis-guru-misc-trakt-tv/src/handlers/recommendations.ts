import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecommendationsMovies = os.getRecommendationsMovies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRecommendationsMoviesId = os.deleteRecommendationsMoviesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRecommendationsShows = os.getRecommendationsShows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRecommendationsShowsId = os.deleteRecommendationsShowsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
