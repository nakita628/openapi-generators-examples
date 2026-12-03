import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVpnConnection = os.getActionCreateVpnConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateVpnConnection = os.postActionCreateVpnConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
