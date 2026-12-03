import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAttachVpnGateway = os.getActionAttachVpnGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAttachVpnGateway = os.postActionAttachVpnGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
