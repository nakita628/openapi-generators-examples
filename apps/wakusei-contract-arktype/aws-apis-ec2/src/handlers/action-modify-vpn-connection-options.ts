import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyVpnConnectionOptions = os.getActionModifyVpnConnectionOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyVpnConnectionOptions = os.postActionModifyVpnConnectionOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
