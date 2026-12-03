import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayConnectPeers =
  os.getActionDescribeTransitGatewayConnectPeers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayConnectPeers =
  os.postActionDescribeTransitGatewayConnectPeers.handler(async ({ input }) => { throw new Error('Not implemented') })
