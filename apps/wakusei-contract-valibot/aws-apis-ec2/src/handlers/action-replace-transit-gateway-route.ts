import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReplaceTransitGatewayRoute = os.getActionReplaceTransitGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionReplaceTransitGatewayRoute = os.postActionReplaceTransitGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
