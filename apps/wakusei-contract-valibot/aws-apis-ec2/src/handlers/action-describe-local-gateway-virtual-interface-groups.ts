import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLocalGatewayVirtualInterfaceGroups =
  os.getActionDescribeLocalGatewayVirtualInterfaceGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLocalGatewayVirtualInterfaceGroups =
  os.postActionDescribeLocalGatewayVirtualInterfaceGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
