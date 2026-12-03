import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateTransitGatewayRouteTable =
  os.getActionCreateTransitGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateTransitGatewayRouteTable =
  os.postActionCreateTransitGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
