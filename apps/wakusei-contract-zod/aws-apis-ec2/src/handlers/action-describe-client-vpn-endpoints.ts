import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClientVpnEndpoints = os.getActionDescribeClientVpnEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeClientVpnEndpoints = os.postActionDescribeClientVpnEndpoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
