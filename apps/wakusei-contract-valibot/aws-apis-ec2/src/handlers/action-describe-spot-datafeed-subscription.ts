import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSpotDatafeedSubscription =
  os.getActionDescribeSpotDatafeedSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeSpotDatafeedSubscription =
  os.postActionDescribeSpotDatafeedSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
