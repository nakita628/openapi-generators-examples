import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClientVpnConnections =
  os.getActionDescribeClientVpnConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeClientVpnConnections =
  os.postActionDescribeClientVpnConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
