import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSignInTokens = os.postSignInTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSignInTokensSignInTokenIdRevoke = os.postSignInTokensSignInTokenIdRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
