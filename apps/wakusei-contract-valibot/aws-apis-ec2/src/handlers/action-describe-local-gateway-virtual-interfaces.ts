import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLocalGatewayVirtualInterfaces =
  os.getActionDescribeLocalGatewayVirtualInterfaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLocalGatewayVirtualInterfaces =
  os.postActionDescribeLocalGatewayVirtualInterfaces.handler(async ({ input }) => { throw new Error('Not implemented') })
