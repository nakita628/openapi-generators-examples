import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShowsItemIdSimilar = os.getShowsItemIdSimilar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShowsSeriesIdEpisodes = os.getShowsSeriesIdEpisodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShowsSeriesIdSeasons = os.getShowsSeriesIdSeasons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShowsNextUp = os.getShowsNextUp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShowsUpcoming = os.getShowsUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
