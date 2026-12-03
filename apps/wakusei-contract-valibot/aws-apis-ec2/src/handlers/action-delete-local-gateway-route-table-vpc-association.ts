import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLocalGatewayRouteTableVpcAssociation =
  os.getActionDeleteLocalGatewayRouteTableVpcAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteLocalGatewayRouteTableVpcAssociation =
  os.postActionDeleteLocalGatewayRouteTableVpcAssociation.handler(async ({ input }) => { throw new Error('Not implemented') })
