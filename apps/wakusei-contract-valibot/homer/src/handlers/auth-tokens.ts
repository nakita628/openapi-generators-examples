import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthTokens = os.getAuthTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthTokens = os.postAuthTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthTokensTokenId = os.getAuthTokensTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAuthTokensTokenId = os.putAuthTokensTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuthTokensTokenId = os.deleteAuthTokensTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
