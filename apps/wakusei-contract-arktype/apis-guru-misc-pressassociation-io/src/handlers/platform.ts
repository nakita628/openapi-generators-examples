import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPlatform = os.getPlatform.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlatformPlatformId = os.getPlatformPlatformId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPlatformPlatformIdRegion = os.getPlatformPlatformIdRegion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
