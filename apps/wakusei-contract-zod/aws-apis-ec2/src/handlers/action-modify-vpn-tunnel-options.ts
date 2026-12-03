import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpnTunnelOptions = os.getActionModifyVpnTunnelOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyVpnTunnelOptions = os.postActionModifyVpnTunnelOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
