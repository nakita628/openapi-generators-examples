import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTradingCardSet = os.getTradingCardSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTradingCardSetSearch = os.getTradingCardSetSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTradingCardSetSearch = os.postTradingCardSetSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
