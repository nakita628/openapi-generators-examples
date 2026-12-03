import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTerminateClientVpnConnections =
  os.getActionTerminateClientVpnConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTerminateClientVpnConnections =
  os.postActionTerminateClientVpnConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
