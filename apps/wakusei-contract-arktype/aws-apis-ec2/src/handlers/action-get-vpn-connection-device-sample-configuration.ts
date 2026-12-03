import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetVpnConnectionDeviceSampleConfiguration =
  os.getActionGetVpnConnectionDeviceSampleConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetVpnConnectionDeviceSampleConfiguration =
  os.postActionGetVpnConnectionDeviceSampleConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
