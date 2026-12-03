import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDiscoverMovies = os.getDiscoverMovies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoverMoviesGenreGenreId = os.getDiscoverMoviesGenreGenreId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverMoviesLanguageLanguage = os.getDiscoverMoviesLanguageLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverMoviesStudioStudioId = os.getDiscoverMoviesStudioStudioId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverMoviesUpcoming = os.getDiscoverMoviesUpcoming.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverTv = os.getDiscoverTv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoverTvLanguageLanguage = os.getDiscoverTvLanguageLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverTvGenreGenreId = os.getDiscoverTvGenreGenreId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverTvNetworkNetworkId = os.getDiscoverTvNetworkNetworkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverTvUpcoming = os.getDiscoverTvUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoverTrending = os.getDiscoverTrending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoverKeywordKeywordIdMovies = os.getDiscoverKeywordKeywordIdMovies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverGenresliderMovie = os.getDiscoverGenresliderMovie.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDiscoverGenresliderTv = os.getDiscoverGenresliderTv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDiscoverWatchlist = os.getDiscoverWatchlist.handler(async ({ input }) => { throw new Error('Not implemented') })
