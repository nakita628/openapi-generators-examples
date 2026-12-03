import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetVpnConnectionDeviceTypes = os.getActionGetVpnConnectionDeviceTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionGetVpnConnectionDeviceTypes =
  os.postActionGetVpnConnectionDeviceTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
