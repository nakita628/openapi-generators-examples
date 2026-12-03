import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateLocalGatewayRouteTableVpcAssociation =
  os.getActionCreateLocalGatewayRouteTableVpcAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateLocalGatewayRouteTableVpcAssociation =
  os.postActionCreateLocalGatewayRouteTableVpcAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
