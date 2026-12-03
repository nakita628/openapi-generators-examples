import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1CustomerAppsCountChromeAppRequests =
  os.getV1CustomerAppsCountChromeAppRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomerReportsCountChromeBrowsersNeedingAttention =
  os.getV1CustomerReportsCountChromeBrowsersNeedingAttention.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDate =
  os.getV1CustomerReportsCountChromeDevicesReachingAutoExpirationDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1CustomerReportsCountChromeDevicesThatNeedAttention =
  os.getV1CustomerReportsCountChromeDevicesThatNeedAttention.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomerReportsCountChromeHardwareFleetDevices =
  os.getV1CustomerReportsCountChromeHardwareFleetDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomerReportsCountChromeVersions =
  os.getV1CustomerReportsCountChromeVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomerReportsCountInstalledApps =
  os.getV1CustomerReportsCountInstalledApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomerReportsFindInstalledAppDevices =
  os.getV1CustomerReportsFindInstalledAppDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentTelemetryDevices = os.getV1ParentTelemetryDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentTelemetryEvents = os.getV1ParentTelemetryEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentTelemetryUsers = os.getV1ParentTelemetryUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
