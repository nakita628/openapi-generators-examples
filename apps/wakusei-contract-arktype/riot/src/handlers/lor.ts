import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLorDeckV1DecksMe = os.getLorDeckV1DecksMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLorDeckV1DecksMe = os.postLorDeckV1DecksMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLorInventoryV1CardsMe = os.getLorInventoryV1CardsMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLorMatchV1MatchesByPuuidPuuidIds = os.getLorMatchV1MatchesByPuuidPuuidIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLorMatchV1MatchesMatchId = os.getLorMatchV1MatchesMatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLorRankedV1Leaderboards = os.getLorRankedV1Leaderboards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLorStatusV1PlatformData = os.getLorStatusV1PlatformData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
