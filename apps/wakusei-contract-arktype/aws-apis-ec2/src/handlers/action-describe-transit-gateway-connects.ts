import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTransitGatewayConnects =
  os.getActionDescribeTransitGatewayConnects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTransitGatewayConnects =
  os.postActionDescribeTransitGatewayConnects.handler(async ({ input }) => { throw new Error('Not implemented') })
