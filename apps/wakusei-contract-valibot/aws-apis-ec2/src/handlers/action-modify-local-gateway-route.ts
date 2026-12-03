import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyLocalGatewayRoute = os.getActionModifyLocalGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyLocalGatewayRoute = os.postActionModifyLocalGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
