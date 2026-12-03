import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateLocalGatewayRouteTable =
  os.getActionCreateLocalGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateLocalGatewayRouteTable =
  os.postActionCreateLocalGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
