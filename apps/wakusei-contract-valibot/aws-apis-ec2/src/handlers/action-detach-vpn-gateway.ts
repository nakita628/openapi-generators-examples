import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDetachVpnGateway = os.getActionDetachVpnGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDetachVpnGateway = os.postActionDetachVpnGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
