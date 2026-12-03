import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEpisodes = os.getEpisodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesId = os.getEpisodesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesIdNextSibling = os.getEpisodesIdNextSibling.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEpisodesIdPreviousSibling = os.getEpisodesIdPreviousSibling.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
