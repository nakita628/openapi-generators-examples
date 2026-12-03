import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeNatGateways = os.getActionDescribeNatGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeNatGateways = os.postActionDescribeNatGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
