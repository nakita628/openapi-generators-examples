import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayAttachments =
  os.getActionDescribeTransitGatewayAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayAttachments =
  os.postActionDescribeTransitGatewayAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
