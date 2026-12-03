import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVpnGateway = os.getActionCreateVpnGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateVpnGateway = os.postActionCreateVpnGateway.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
