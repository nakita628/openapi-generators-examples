import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMerchantsMerchantAccountConnectedDevices =
  os.getMerchantsMerchantAccountConnectedDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMerchantsMerchantAccountDevicesDeviceIdAsync =
  os.postMerchantsMerchantAccountDevicesDeviceIdAsync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMerchantsMerchantAccountDevicesDeviceIdStatus =
  os.getMerchantsMerchantAccountDevicesDeviceIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMerchantsMerchantAccountDevicesDeviceIdSync =
  os.postMerchantsMerchantAccountDevicesDeviceIdSync.handler(async ({ input }) => { throw new Error('Not implemented') })
