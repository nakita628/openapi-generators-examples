import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postHardwareActionsDeviceIdCollectNow =
  os.postHardwareActionsDeviceIdCollectNow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHardwareActionsDeviceIdRediscover =
  os.postHardwareActionsDeviceIdRediscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHardwareActionsDeviceIdReinitialize =
  os.postHardwareActionsDeviceIdReinitialize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHardwareActionsDeviceIdRemove = os.postHardwareActionsDeviceIdRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postHardwareActionsDeviceIdResetErrorCount =
  os.postHardwareActionsDeviceIdResetErrorCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareApplications = os.getHardwareApplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareApplicationsApplicationId = os.getHardwareApplicationsApplicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHardwareDeviceMonitorsDeviceId = os.getHardwareDeviceMonitorsDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHardwareDevices = os.getHardwareDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareDevicesSummary = os.getHardwareDevicesSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHardwareDevicesDeviceId = os.getHardwareDevicesDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHardwareDevicesDeviceIdAgent = os.getHardwareDevicesDeviceIdAgent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHardwareDevicesDeviceIdAgentDevices =
  os.getHardwareDevicesDeviceIdAgentDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareDevicesDeviceIdParameterHistory =
  os.getHardwareDevicesDeviceIdParameterHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareEnergyUsageDeviceId = os.getHardwareEnergyUsageDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHardwareGroups = os.getHardwareGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareGroupsGroupId = os.getHardwareGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putHardwareGroupsGroupId = os.putHardwareGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareHeatingMarginDevices = os.getHardwareHeatingMarginDevices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getHardwareHistory = os.getHardwareHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareSearchDevices = os.getHardwareSearchDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareServices = os.getHardwareServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHardwareServicesServiceId = os.getHardwareServicesServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
