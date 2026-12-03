import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisableTransitGatewayRouteTablePropagation =
  os.getActionDisableTransitGatewayRouteTablePropagation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisableTransitGatewayRouteTablePropagation =
  os.postActionDisableTransitGatewayRouteTablePropagation.handler(async ({ input }) => { throw new Error('Not implemented') })
