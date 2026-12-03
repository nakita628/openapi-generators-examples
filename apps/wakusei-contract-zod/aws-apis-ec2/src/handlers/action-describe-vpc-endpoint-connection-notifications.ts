import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpcEndpointConnectionNotifications =
  os.getActionDescribeVpcEndpointConnectionNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVpcEndpointConnectionNotifications =
  os.postActionDescribeVpcEndpointConnectionNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
