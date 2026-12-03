import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteTransitGatewayRoute = os.getActionDeleteTransitGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteTransitGatewayRoute = os.postActionDeleteTransitGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
