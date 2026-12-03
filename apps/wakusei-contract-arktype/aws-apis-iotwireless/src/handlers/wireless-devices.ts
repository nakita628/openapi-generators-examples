import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putWirelessDevicesIdThing = os.putWirelessDevicesIdThing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWirelessDevicesIdThing = os.deleteWirelessDevicesIdThing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWirelessDevices = os.getWirelessDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWirelessDevices = os.postWirelessDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWirelessDevicesIdDataMessageId = os.deleteWirelessDevicesIdDataMessageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWirelessDevicesId = os.deleteWirelessDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWirelessDevicesId = os.patchWirelessDevicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchWirelessDevicesIdentifierDeregister =
  os.patchWirelessDevicesIdentifierDeregister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWirelessDevicesIdentifierIdentifierType =
  os.getWirelessDevicesIdentifierIdentifierType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWirelessDevicesIdStatistics = os.getWirelessDevicesIdStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWirelessDevicesIdData = os.getWirelessDevicesIdData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWirelessDevicesIdData = os.postWirelessDevicesIdData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWirelessDevicesIdTest = os.postWirelessDevicesIdTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
