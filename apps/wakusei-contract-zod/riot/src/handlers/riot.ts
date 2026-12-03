import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRiotAccountV1AccountsByPuuidPuuid = os.getRiotAccountV1AccountsByPuuidPuuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRiotAccountV1AccountsByRiotIdGameNameTagLine =
  os.getRiotAccountV1AccountsByRiotIdGameNameTagLine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRiotAccountV1AccountsMe = os.getRiotAccountV1AccountsMe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRiotAccountV1ActiveShardsByGameGameByPuuidPuuid =
  os.getRiotAccountV1ActiveShardsByGameGameByPuuidPuuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRiotAccountV1RegionByGameGameByPuuidPuuid =
  os.getRiotAccountV1RegionByGameGameByPuuidPuuid.handler(async ({ input }) => { throw new Error('Not implemented') })
