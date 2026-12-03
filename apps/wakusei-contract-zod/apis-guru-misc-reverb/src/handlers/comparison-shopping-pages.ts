import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getComparisonShoppingPages = os.getComparisonShoppingPages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getComparisonShoppingPagesFind = os.getComparisonShoppingPagesFind.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getComparisonShoppingPagesId = os.getComparisonShoppingPagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getComparisonShoppingPagesIdListings = os.getComparisonShoppingPagesIdListings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getComparisonShoppingPagesIdReviews = os.getComparisonShoppingPagesIdReviews.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
