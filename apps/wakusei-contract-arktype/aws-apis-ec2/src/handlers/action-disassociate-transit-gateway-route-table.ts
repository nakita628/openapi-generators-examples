import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateTransitGatewayRouteTable =
  os.getActionDisassociateTransitGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateTransitGatewayRouteTable =
  os.postActionDisassociateTransitGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
