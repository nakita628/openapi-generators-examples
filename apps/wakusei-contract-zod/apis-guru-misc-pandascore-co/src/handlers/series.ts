import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSeries = os.getSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeriesPast = os.getSeriesPast.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeriesRunning = os.getSeriesRunning.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeriesUpcoming = os.getSeriesUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeriesSerieIdOrSlug = os.getSeriesSerieIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeriesSerieIdOrSlugMatches = os.getSeriesSerieIdOrSlugMatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSeriesSerieIdOrSlugMatchesPast = os.getSeriesSerieIdOrSlugMatchesPast.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSeriesSerieIdOrSlugMatchesRunning = os.getSeriesSerieIdOrSlugMatchesRunning.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSeriesSerieIdOrSlugMatchesUpcoming =
  os.getSeriesSerieIdOrSlugMatchesUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSeriesSerieIdOrSlugPlayers = os.getSeriesSerieIdOrSlugPlayers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSeriesSerieIdOrSlugTournaments = os.getSeriesSerieIdOrSlugTournaments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
