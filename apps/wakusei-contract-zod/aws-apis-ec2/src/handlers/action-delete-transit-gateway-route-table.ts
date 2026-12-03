import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGatewayRouteTable =
  os.getActionDeleteTransitGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteTransitGatewayRouteTable =
  os.postActionDeleteTransitGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
