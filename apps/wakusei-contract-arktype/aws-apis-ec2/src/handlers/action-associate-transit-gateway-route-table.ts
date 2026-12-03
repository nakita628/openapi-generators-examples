import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateTransitGatewayRouteTable =
  os.getActionAssociateTransitGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAssociateTransitGatewayRouteTable =
  os.postActionAssociateTransitGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
