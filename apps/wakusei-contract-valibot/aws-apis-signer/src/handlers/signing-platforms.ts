import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSigningPlatformsPlatformId = os.getSigningPlatformsPlatformId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSigningPlatforms = os.getSigningPlatforms.handler(async ({ input }) => { throw new Error('Not implemented') })
