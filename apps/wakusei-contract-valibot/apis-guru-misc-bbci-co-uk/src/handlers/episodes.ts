import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEpisodesPid = os.getEpisodesPid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesPidNext = os.getEpisodesPidNext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesPidPostrolls = os.getEpisodesPidPostrolls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesPidPrerolls = os.getEpisodesPidPrerolls.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesPidRecommendations = os.getEpisodesPidRecommendations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
