import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTradingCard = os.getTradingCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTradingCardSearch = os.getTradingCardSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTradingCardSearch = os.postTradingCardSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
