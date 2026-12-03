import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTftLeagueV1ByPuuidPuuid = os.getTftLeagueV1ByPuuidPuuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTftLeagueV1Challenger = os.getTftLeagueV1Challenger.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTftLeagueV1EntriesTierDivision = os.getTftLeagueV1EntriesTierDivision.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTftLeagueV1Grandmaster = os.getTftLeagueV1Grandmaster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTftLeagueV1Master = os.getTftLeagueV1Master.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTftLeagueV1RatedLaddersQueueTop = os.getTftLeagueV1RatedLaddersQueueTop.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTftMatchV1MatchesByPuuidPuuidIds = os.getTftMatchV1MatchesByPuuidPuuidIds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTftMatchV1MatchesMatchId = os.getTftMatchV1MatchesMatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTftStatusV1PlatformData = os.getTftStatusV1PlatformData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTftSummonerV1SummonersByPuuidEncryptedPUUID =
  os.getTftSummonerV1SummonersByPuuidEncryptedPUUID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTftSummonerV1SummonersMe = os.getTftSummonerV1SummonersMe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
