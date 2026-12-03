import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV3Events = os.getV3Events.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3Secrets = os.getV3Secrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV3SecretsIdOrName = os.getV3SecretsIdOrName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV3UserTokens = os.postV3UserTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV3UserTokensTokenId = os.deleteV3UserTokensTokenId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
