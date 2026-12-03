import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWatchEpisodes = os.getWatchEpisodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWatchEpisodesPopular = os.getWatchEpisodesPopular.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWatchPromos = os.getWatchPromos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWatchPromosPopular = os.getWatchPromosPopular.handler(async ({ input }) => { throw new Error('Not implemented') })
