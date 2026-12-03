import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayPolicyTables =
  os.getActionDescribeTransitGatewayPolicyTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayPolicyTables =
  os.postActionDescribeTransitGatewayPolicyTables.handler(async ({ input }) => { throw new Error('Not implemented') })
