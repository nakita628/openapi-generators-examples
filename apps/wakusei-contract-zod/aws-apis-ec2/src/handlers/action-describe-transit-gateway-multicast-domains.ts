import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayMulticastDomains =
  os.getActionDescribeTransitGatewayMulticastDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayMulticastDomains =
  os.postActionDescribeTransitGatewayMulticastDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
