import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeLocalGatewayRouteTableVpcAssociations =
  os.getActionDescribeLocalGatewayRouteTableVpcAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeLocalGatewayRouteTableVpcAssociations =
  os.postActionDescribeLocalGatewayRouteTableVpcAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
