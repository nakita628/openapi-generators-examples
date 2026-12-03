import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postShippingQuote = os.postShippingQuote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShippingQuoteShippingQuoteId = os.getShippingQuoteShippingQuoteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
