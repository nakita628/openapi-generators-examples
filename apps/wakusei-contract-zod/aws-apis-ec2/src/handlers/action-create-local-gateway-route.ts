import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateLocalGatewayRoute = os.getActionCreateLocalGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateLocalGatewayRoute = os.postActionCreateLocalGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
