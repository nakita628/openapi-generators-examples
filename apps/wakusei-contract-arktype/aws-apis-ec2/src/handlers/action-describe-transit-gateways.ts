import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGateways = os.getActionDescribeTransitGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeTransitGateways = os.postActionDescribeTransitGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
