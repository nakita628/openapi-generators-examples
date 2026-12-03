import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpnTunnelCertificate = os.getActionModifyVpnTunnelCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyVpnTunnelCertificate = os.postActionModifyVpnTunnelCertificate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
