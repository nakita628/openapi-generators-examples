import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreatives = os.getCreatives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreatives = os.postCreatives.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreativesAccountIdBuyerCreativeId = os.getCreativesAccountIdBuyerCreativeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreativesAccountIdBuyerCreativeIdAddDealDealId =
  os.postCreativesAccountIdBuyerCreativeIdAddDealDealId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreativesAccountIdBuyerCreativeIdListDeals =
  os.getCreativesAccountIdBuyerCreativeIdListDeals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreativesAccountIdBuyerCreativeIdRemoveDealDealId =
  os.postCreativesAccountIdBuyerCreativeIdRemoveDealDealId.handler(async ({ input }) => { throw new Error('Not implemented') })
