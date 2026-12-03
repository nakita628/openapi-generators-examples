import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteClientVpnEndpoint = os.getActionDeleteClientVpnEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteClientVpnEndpoint = os.postActionDeleteClientVpnEndpoint.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
