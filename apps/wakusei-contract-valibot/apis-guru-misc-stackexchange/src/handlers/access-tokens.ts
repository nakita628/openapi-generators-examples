import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccessTokensAccessTokens = os.getAccessTokensAccessTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAccessTokensAccessTokensInvalidate =
  os.getAccessTokensAccessTokensInvalidate.handler(async ({ input }) => { throw new Error('Not implemented') })
