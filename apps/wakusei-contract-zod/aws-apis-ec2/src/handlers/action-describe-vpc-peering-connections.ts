import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVpcPeeringConnections =
  os.getActionDescribeVpcPeeringConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVpcPeeringConnections =
  os.postActionDescribeVpcPeeringConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
