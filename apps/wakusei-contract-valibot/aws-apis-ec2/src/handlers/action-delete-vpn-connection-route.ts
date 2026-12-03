import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVpnConnectionRoute = os.getActionDeleteVpnConnectionRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteVpnConnectionRoute = os.postActionDeleteVpnConnectionRoute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
