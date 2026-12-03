import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetTransitGatewayRouteTableAssociations =
  os.getActionGetTransitGatewayRouteTableAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetTransitGatewayRouteTableAssociations =
  os.postActionGetTransitGatewayRouteTableAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
