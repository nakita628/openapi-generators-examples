import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postC2cV4Callback = os.postC2cV4Callback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getC2cV4Connectors = os.getC2cV4Connectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postC2cV4Connectors = os.postC2cV4Connectors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getC2cV4ConnectorsExtDevicesExternalDeviceId =
  os.getC2cV4ConnectorsExtDevicesExternalDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getC2cV4ConnectorsConnectorId = os.getC2cV4ConnectorsConnectorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putC2cV4ConnectorsConnectorId = os.putC2cV4ConnectorsConnectorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteC2cV4ConnectorsConnectorId = os.deleteC2cV4ConnectorsConnectorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getC2cV4ConnectorsConnectorIdExtDevices =
  os.getC2cV4ConnectorsConnectorIdExtDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postC2cV4ConnectorsConnectorIdExtDevices =
  os.postC2cV4ConnectorsConnectorIdExtDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteC2cV4ConnectorsConnectorIdExtDevicesBatch =
  os.deleteC2cV4ConnectorsConnectorIdExtDevicesBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceId =
  os.deleteC2cV4ConnectorsConnectorIdExtDevicesExternalDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getC2cV4Drivers = os.getC2cV4Drivers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postC2cV4DriversDriverIdVerify = os.postC2cV4DriversDriverIdVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getC2cV4Health = os.getC2cV4Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getC2cV4Version = os.getC2cV4Version.handler(async ({ input }) => { throw new Error('Not implemented') })
