import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAuthorizeClientVpnIngress = os.getActionAuthorizeClientVpnIngress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAuthorizeClientVpnIngress = os.postActionAuthorizeClientVpnIngress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
