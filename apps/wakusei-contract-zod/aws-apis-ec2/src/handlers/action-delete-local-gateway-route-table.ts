import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLocalGatewayRouteTable =
  os.getActionDeleteLocalGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteLocalGatewayRouteTable =
  os.postActionDeleteLocalGatewayRouteTable.handler(async ({ input }) => { throw new Error('Not implemented') })
