import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEpisodes = os.postEpisodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesId = os.getEpisodesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesIdRecommendations = os.getEpisodesIdRecommendations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
