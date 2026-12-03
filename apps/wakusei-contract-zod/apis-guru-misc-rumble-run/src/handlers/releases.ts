import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReleasesAgentVersion = os.getReleasesAgentVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReleasesPlatformVersion = os.getReleasesPlatformVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReleasesScannerVersion = os.getReleasesScannerVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
