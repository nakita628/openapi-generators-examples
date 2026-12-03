import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateClientVpnEndpoint = os.getActionCreateClientVpnEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateClientVpnEndpoint = os.postActionCreateClientVpnEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
