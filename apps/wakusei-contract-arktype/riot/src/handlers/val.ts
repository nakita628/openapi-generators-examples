import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getValMatchConsoleV1MatchesMatchId = os.getValMatchConsoleV1MatchesMatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getValMatchConsoleV1MatchlistsByPuuidPuuid =
  os.getValMatchConsoleV1MatchlistsByPuuidPuuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getValMatchConsoleV1RecentMatchesByQueueQueue =
  os.getValMatchConsoleV1RecentMatchesByQueueQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getValConsoleRankedV1LeaderboardsByActActId =
  os.getValConsoleRankedV1LeaderboardsByActActId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getValContentV1Contents = os.getValContentV1Contents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getValMatchV1MatchesMatchId = os.getValMatchV1MatchesMatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getValMatchV1MatchlistsByPuuidPuuid = os.getValMatchV1MatchlistsByPuuidPuuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getValMatchV1RecentMatchesByQueueQueue =
  os.getValMatchV1RecentMatchesByQueueQueue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getValRankedV1LeaderboardsByActActId = os.getValRankedV1LeaderboardsByActActId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getValStatusV1PlatformData = os.getValStatusV1PlatformData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
