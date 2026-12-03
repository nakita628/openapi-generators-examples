import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMoviesAnticipated = os.getMoviesAnticipated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesBoxoffice = os.getMoviesBoxoffice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesCollectedPeriod = os.getMoviesCollectedPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesPlayedPeriod = os.getMoviesPlayedPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesPopular = os.getMoviesPopular.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesRecommendedPeriod = os.getMoviesRecommendedPeriod.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMoviesTrending = os.getMoviesTrending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesUpdatesIdStartDate = os.getMoviesUpdatesIdStartDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMoviesUpdatesStartDate = os.getMoviesUpdatesStartDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMoviesWatchedPeriod = os.getMoviesWatchedPeriod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesId = os.getMoviesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdAliases = os.getMoviesIdAliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdCommentsSort = os.getMoviesIdCommentsSort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdListsTypeSort = os.getMoviesIdListsTypeSort.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdPeople = os.getMoviesIdPeople.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdRatings = os.getMoviesIdRatings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdRelated = os.getMoviesIdRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdReleasesCountry = os.getMoviesIdReleasesCountry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMoviesIdStats = os.getMoviesIdStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdStudios = os.getMoviesIdStudios.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMoviesIdTranslationsLanguage = os.getMoviesIdTranslationsLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMoviesIdWatching = os.getMoviesIdWatching.handler(async ({ input }) => { throw new Error('Not implemented') })
