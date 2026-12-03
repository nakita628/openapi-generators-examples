import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV5Domains = os.getV5Domains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV5DomainsDomain = os.getV5DomainsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV5UserTokens = os.getV5UserTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV5UserTokensTokenId = os.getV5UserTokensTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
