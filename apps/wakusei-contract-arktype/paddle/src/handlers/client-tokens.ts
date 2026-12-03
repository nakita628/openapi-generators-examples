import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClientTokens = os.getClientTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClientTokens = os.postClientTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClientTokensClientTokenId = os.getClientTokensClientTokenId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchClientTokensClientTokenId = os.patchClientTokensClientTokenId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
