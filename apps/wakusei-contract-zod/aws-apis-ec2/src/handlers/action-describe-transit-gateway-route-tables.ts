import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayRouteTables =
  os.getActionDescribeTransitGatewayRouteTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayRouteTables =
  os.postActionDescribeTransitGatewayRouteTables.handler(async ({ input }) => { throw new Error('Not implemented') })
