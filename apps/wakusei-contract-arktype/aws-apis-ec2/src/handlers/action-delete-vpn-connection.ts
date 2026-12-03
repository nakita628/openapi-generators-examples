import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteVpnConnection = os.getActionDeleteVpnConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteVpnConnection = os.postActionDeleteVpnConnection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
