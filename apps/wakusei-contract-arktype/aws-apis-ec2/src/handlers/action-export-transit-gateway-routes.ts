import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionExportTransitGatewayRoutes = os.getActionExportTransitGatewayRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionExportTransitGatewayRoutes = os.postActionExportTransitGatewayRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
