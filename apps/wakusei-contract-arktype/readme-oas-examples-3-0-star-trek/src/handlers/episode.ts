import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEpisode = os.getEpisode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodeSearch = os.getEpisodeSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEpisodeSearch = os.postEpisodeSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
