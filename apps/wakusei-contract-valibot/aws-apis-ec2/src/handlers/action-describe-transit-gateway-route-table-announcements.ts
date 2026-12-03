import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayRouteTableAnnouncements =
  os.getActionDescribeTransitGatewayRouteTableAnnouncements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayRouteTableAnnouncements =
  os.postActionDescribeTransitGatewayRouteTableAnnouncements.handler(async ({ input }) => { throw new Error('Not implemented') })
