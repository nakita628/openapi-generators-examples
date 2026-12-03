import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayVpcAttachments =
  os.getActionDescribeTransitGatewayVpcAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayVpcAttachments =
  os.postActionDescribeTransitGatewayVpcAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
