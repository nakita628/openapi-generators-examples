import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayPeeringAttachments =
  os.getActionDescribeTransitGatewayPeeringAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayPeeringAttachments =
  os.postActionDescribeTransitGatewayPeeringAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
