import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSearchLocalGatewayRoutes = os.getActionSearchLocalGatewayRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSearchLocalGatewayRoutes = os.postActionSearchLocalGatewayRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
