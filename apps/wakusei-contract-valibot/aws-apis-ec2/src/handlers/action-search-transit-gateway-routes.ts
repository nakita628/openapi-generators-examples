import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSearchTransitGatewayRoutes = os.getActionSearchTransitGatewayRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionSearchTransitGatewayRoutes = os.postActionSearchTransitGatewayRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
