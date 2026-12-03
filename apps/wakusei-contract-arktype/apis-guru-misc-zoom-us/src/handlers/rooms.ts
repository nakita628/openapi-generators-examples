import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRooms = os.getRooms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRooms = os.postRooms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsAccountProfile = os.getRoomsAccountProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoomsAccountProfile = os.patchRoomsAccountProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsAccountSettings = os.getRoomsAccountSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoomsAccountSettings = os.patchRoomsAccountSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRoomsDigitalSignage = os.getRoomsDigitalSignage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoomsEvents = os.patchRoomsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsLocations = os.getRoomsLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRoomsLocations = os.postRoomsLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsLocationsStructure = os.getRoomsLocationsStructure.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRoomsLocationsStructure = os.patchRoomsLocationsStructure.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRoomsLocationsLocationId = os.getRoomsLocationsLocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRoomsLocationsLocationId = os.patchRoomsLocationsLocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRoomsLocationsLocationIdLocation = os.putRoomsLocationsLocationIdLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRoomsLocationsLocationIdSettings = os.getRoomsLocationsLocationIdSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchRoomsLocationsLocationIdSettings =
  os.patchRoomsLocationsLocationIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoomsIdEvents = os.patchRoomsIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsRoomId = os.getRoomsRoomId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRoomsRoomId = os.deleteRoomsRoomId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoomsRoomId = os.patchRoomsRoomId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsRoomIdDevices = os.getRoomsRoomIdDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRoomsRoomIdDevicesDeviceIdAppVersion =
  os.putRoomsRoomIdDevicesDeviceIdAppVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRoomsRoomIdLocation = os.putRoomsRoomIdLocation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoomsRoomIdSettings = os.getRoomsRoomIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRoomsRoomIdSettings = os.patchRoomsRoomIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
