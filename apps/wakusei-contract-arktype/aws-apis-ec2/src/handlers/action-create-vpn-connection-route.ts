import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVpnConnectionRoute = os.getActionCreateVpnConnectionRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateVpnConnectionRoute = os.postActionCreateVpnConnectionRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
