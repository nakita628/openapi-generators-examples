import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRevokeClientVpnIngress = os.getActionRevokeClientVpnIngress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRevokeClientVpnIngress = os.postActionRevokeClientVpnIngress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
