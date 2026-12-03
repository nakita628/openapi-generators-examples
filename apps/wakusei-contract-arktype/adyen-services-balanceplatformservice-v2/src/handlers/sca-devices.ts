import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postScaDevices = os.postScaDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScaDevicesDeviceId = os.deleteScaDevicesDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchScaDevicesDeviceId = os.patchScaDevicesDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScaDevicesDeviceIdScaAssociations =
  os.postScaDevicesDeviceIdScaAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
