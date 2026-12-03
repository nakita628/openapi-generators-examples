import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putFuotaTasksIdMulticastGroup = os.putFuotaTasksIdMulticastGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putFuotaTasksIdWirelessDevice = os.putFuotaTasksIdWirelessDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFuotaTasks = os.getFuotaTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFuotaTasks = os.postFuotaTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuotaTasksId = os.getFuotaTasksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFuotaTasksId = os.putFuotaTasksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFuotaTasksId = os.deleteFuotaTasksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFuotaTasksId = os.patchFuotaTasksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFuotaTasksIdMulticastGroupsMulticastGroupId =
  os.deleteFuotaTasksIdMulticastGroupsMulticastGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFuotaTasksIdWirelessDevicesWirelessDeviceId =
  os.deleteFuotaTasksIdWirelessDevicesWirelessDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFuotaTasksIdMulticastGroups = os.getFuotaTasksIdMulticastGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
