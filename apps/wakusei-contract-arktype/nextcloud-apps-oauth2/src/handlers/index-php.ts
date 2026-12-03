import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIndexPhpAppsOauth2Authorize = os.getIndexPhpAppsOauth2Authorize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIndexPhpAppsOauth2ApiV1Token = os.postIndexPhpAppsOauth2ApiV1Token.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
