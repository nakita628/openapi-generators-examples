import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteLocalGatewayRoute = os.getActionDeleteLocalGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteLocalGatewayRoute = os.postActionDeleteLocalGatewayRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
