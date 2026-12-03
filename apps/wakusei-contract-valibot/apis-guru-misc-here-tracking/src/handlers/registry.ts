import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegistryV2DevicesDeviceOrExternalId =
  os.getRegistryV2DevicesDeviceOrExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRegistryV2DevicesDeviceOrExternalId =
  os.putRegistryV2DevicesDeviceOrExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRegistryV2DevicesDeviceOrExternalId =
  os.deleteRegistryV2DevicesDeviceOrExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistryV2Health = os.getRegistryV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistryV2Licenses = os.getRegistryV2Licenses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistryV2Version = os.getRegistryV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistryV2AppIdDevices = os.getRegistryV2AppIdDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRegistryV2AppIdDevices = os.postRegistryV2AppIdDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRegistryV2AppIdLicenseCount = os.getRegistryV2AppIdLicenseCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRegistryV2AppIdOneDevice = os.postRegistryV2AppIdOneDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRegistryV2JobIdResults = os.getRegistryV2JobIdResults.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRegistryV2JobIdStatus = os.getRegistryV2JobIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegistryV2TrackingId = os.getRegistryV2TrackingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRegistryV2TrackingId = os.deleteRegistryV2TrackingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRegistryV4ResourcesResourceTypeFind =
  os.postRegistryV4ResourcesResourceTypeFind.handler(async ({ input }) => { throw new Error('Not implemented') })
