import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSpotFleetRequests = os.getActionDescribeSpotFleetRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeSpotFleetRequests = os.postActionDescribeSpotFleetRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
