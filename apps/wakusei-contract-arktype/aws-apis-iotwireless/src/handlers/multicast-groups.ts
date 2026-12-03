import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putMulticastGroupsIdWirelessDevice = os.putMulticastGroupsIdWirelessDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMulticastGroupsIdSession = os.getMulticastGroupsIdSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putMulticastGroupsIdSession = os.putMulticastGroupsIdSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteMulticastGroupsIdSession = os.deleteMulticastGroupsIdSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMulticastGroups = os.getMulticastGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMulticastGroups = os.postMulticastGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMulticastGroupsId = os.getMulticastGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMulticastGroupsId = os.deleteMulticastGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMulticastGroupsId = os.patchMulticastGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMulticastGroupsIdWirelessDevicesWirelessDeviceId =
  os.deleteMulticastGroupsIdWirelessDevicesWirelessDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMulticastGroupsIdData = os.postMulticastGroupsIdData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMulticastGroupsIdBulk = os.postMulticastGroupsIdBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMulticastGroupsIdBulk = os.patchMulticastGroupsIdBulk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
