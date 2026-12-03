import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getM2mTokens = os.getM2mTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postM2mTokens = os.postM2mTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postM2mTokensM2mTokenIdRevoke = os.postM2mTokensM2mTokenIdRevoke.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postM2mTokensVerify = os.postM2mTokensVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
