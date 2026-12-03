import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpnConnections = os.getActionDescribeVpnConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeVpnConnections = os.postActionDescribeVpnConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
