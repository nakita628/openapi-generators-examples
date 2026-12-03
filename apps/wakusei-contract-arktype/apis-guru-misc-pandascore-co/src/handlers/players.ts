import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlayers = os.getPlayers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayersPlayerIdOrSlug = os.getPlayersPlayerIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayersPlayerIdOrSlugMatches = os.getPlayersPlayerIdOrSlugMatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
