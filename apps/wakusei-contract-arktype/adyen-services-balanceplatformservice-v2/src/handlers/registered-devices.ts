import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegisteredDevices = os.getRegisteredDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegisteredDevices = os.postRegisteredDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRegisteredDevicesDeviceIdAssociations =
  os.postRegisteredDevicesDeviceIdAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRegisteredDevicesDeviceIdAssociations =
  os.patchRegisteredDevicesDeviceIdAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRegisteredDevicesId = os.deleteRegisteredDevicesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRegisteredDevicesId = os.patchRegisteredDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
