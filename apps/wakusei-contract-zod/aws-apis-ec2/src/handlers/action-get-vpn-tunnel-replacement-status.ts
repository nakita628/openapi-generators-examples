import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetVpnTunnelReplacementStatus =
  os.getActionGetVpnTunnelReplacementStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetVpnTunnelReplacementStatus =
  os.postActionGetVpnTunnelReplacementStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
