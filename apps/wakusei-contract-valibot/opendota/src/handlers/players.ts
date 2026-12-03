import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlayersAccountId = os.getPlayersAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayersAccountIdWl = os.getPlayersAccountIdWl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayersAccountIdRecentMatches = os.getPlayersAccountIdRecentMatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdMatches = os.getPlayersAccountIdMatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdHeroes = os.getPlayersAccountIdHeroes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdPeers = os.getPlayersAccountIdPeers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayersAccountIdPros = os.getPlayersAccountIdPros.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlayersAccountIdTotals = os.getPlayersAccountIdTotals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdCounts = os.getPlayersAccountIdCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdHistogramsField = os.getPlayersAccountIdHistogramsField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdWardmap = os.getPlayersAccountIdWardmap.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdWordcloud = os.getPlayersAccountIdWordcloud.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdRatings = os.getPlayersAccountIdRatings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPlayersAccountIdRankings = os.getPlayersAccountIdRankings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPlayersAccountIdRefresh = os.postPlayersAccountIdRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
