import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLinkTokenCreate = os.postLinkTokenCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLinkTokenGet = os.postLinkTokenGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLinkOauthCorrelationIdExchange = os.postLinkOauthCorrelationIdExchange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
