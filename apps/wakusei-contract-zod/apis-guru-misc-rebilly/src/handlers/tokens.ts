import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTokens = os.getTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTokens = os.postTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensToken = os.getTokensToken.handler(async ({ input }) => { throw new Error('Not implemented') })
