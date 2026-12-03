import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAmzAmazonLookupBuyRecommendations = os.getAmzAmazonLookupBuyRecommendations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAmzAmazonLookupProduct = os.getAmzAmazonLookupProduct.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAmzAmazonSearchByKeyword = os.getAmzAmazonSearchByKeyword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAmzSortOptions = os.getAmzSortOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
