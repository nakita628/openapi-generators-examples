import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevicesDeviceId = os.getDevicesDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesDeviceIdFinalizeClaim = os.putDevicesDeviceIdFinalizeClaim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesDeviceIdMethods = os.getDevicesDeviceIdMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDevicesDeviceIdMethods = os.postDevicesDeviceIdMethods.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDevicesDeviceIdInitiateClaim = os.putDevicesDeviceIdInitiateClaim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesDeviceIdEventsFromTimeStampToTimeStamp =
  os.getDevicesDeviceIdEventsFromTimeStampToTimeStamp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevices = os.getDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesDeviceIdUnclaim = os.putDevicesDeviceIdUnclaim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDevicesDeviceIdState = os.putDevicesDeviceIdState.handler(async ({ input }) => { throw new Error('Not implemented') })
