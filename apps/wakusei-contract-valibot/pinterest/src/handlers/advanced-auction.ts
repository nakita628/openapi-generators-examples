import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAdvancedAuctionItemsGet = os.postAdvancedAuctionItemsGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAdvancedAuctionItemsSubmit = os.postAdvancedAuctionItemsSubmit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
