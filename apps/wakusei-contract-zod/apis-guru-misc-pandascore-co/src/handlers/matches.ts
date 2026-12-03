import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMatches = os.getMatches.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMatchesPast = os.getMatchesPast.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMatchesRunning = os.getMatchesRunning.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMatchesUpcoming = os.getMatchesUpcoming.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMatchesMatchIdOrSlug = os.getMatchesMatchIdOrSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMatchesMatchIdOrSlugOpponents = os.getMatchesMatchIdOrSlugOpponents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
