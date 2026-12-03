import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTradingCardDeck = os.getTradingCardDeck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTradingCardDeckSearch = os.getTradingCardDeckSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTradingCardDeckSearch = os.postTradingCardDeckSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
