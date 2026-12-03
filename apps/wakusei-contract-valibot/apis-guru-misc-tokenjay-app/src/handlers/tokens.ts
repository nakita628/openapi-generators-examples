import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTokensCheckTokenIdTokenName = os.getTokensCheckTokenIdTokenName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTokensListBlocked = os.getTokensListBlocked.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensListGenuine = os.getTokensListGenuine.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensPricesAll = os.getTokensPricesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTokensPricesTokenId = os.getTokensPricesTokenId.handler(async ({ input }) => { throw new Error('Not implemented') })
