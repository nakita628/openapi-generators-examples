import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevicesSerialCameraAnalyticsLive = os.getDevicesSerialCameraAnalyticsLive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesSerialCameraAnalyticsOverview =
  os.getDevicesSerialCameraAnalyticsOverview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesSerialCameraAnalyticsRecent =
  os.getDevicesSerialCameraAnalyticsRecent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesSerialCameraAnalyticsZones = os.getDevicesSerialCameraAnalyticsZones.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesSerialCameraAnalyticsZonesZoneIdHistory =
  os.getDevicesSerialCameraAnalyticsZonesZoneIdHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesSerialCameraQualityAndRetentionSettings =
  os.getDevicesSerialCameraQualityAndRetentionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesSerialCameraQualityAndRetentionSettings =
  os.putDevicesSerialCameraQualityAndRetentionSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesSerialCameraVideoSettings = os.getDevicesSerialCameraVideoSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDevicesSerialCameraVideoSettings = os.putDevicesSerialCameraVideoSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesSerialCellularGatewaySettings =
  os.getDevicesSerialCellularGatewaySettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesSerialCellularGatewaySettings =
  os.putDevicesSerialCellularGatewaySettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesSerialCellularGatewaySettingsPortForwardingRules =
  os.getDevicesSerialCellularGatewaySettingsPortForwardingRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesSerialCellularGatewaySettingsPortForwardingRules =
  os.putDevicesSerialCellularGatewaySettingsPortForwardingRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevicesSerialClients = os.getDevicesSerialClients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDevicesSerialSwitchPortsCycle = os.postDevicesSerialSwitchPortsCycle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesSerialSwitchPortStatuses = os.getDevicesSerialSwitchPortStatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDevicesSerialSwitchPortStatusesPackets =
  os.getDevicesSerialSwitchPortStatusesPackets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDevicesSerialWirelessBluetoothSettings =
  os.putDevicesSerialWirelessBluetoothSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
