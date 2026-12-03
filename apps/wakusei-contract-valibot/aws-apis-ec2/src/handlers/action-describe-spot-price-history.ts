import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSpotPriceHistory = os.getActionDescribeSpotPriceHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSpotPriceHistory = os.postActionDescribeSpotPriceHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
