import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpnGateways = os.getActionDescribeVpnGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeVpnGateways = os.postActionDescribeVpnGateways.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
