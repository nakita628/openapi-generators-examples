import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpnConnection = os.getActionModifyVpnConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyVpnConnection = os.postActionModifyVpnConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
