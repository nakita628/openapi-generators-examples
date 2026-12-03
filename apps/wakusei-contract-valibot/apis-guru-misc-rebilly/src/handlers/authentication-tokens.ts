import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthenticationTokens = os.getAuthenticationTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthenticationTokens = os.postAuthenticationTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthenticationTokensToken = os.getAuthenticationTokensToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuthenticationTokensToken = os.deleteAuthenticationTokensToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuthenticationTokensTokenExchange =
  os.postAuthenticationTokensTokenExchange.handler(async ({ input }) => { throw new Error('Not implemented') })
